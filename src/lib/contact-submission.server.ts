import crypto from "node:crypto";
import { Buffer } from "node:buffer";
import { getRequestHeader, getRequestIP } from "@tanstack/react-start/server";
import { z } from "zod";
import { sendEnquiryEmails } from "./contact-email.server";
import type { EnquiryAttachment, EnquirySource, StoredEnquiry } from "./contact-types";
import { readPrivate, storeAttachment, writePrivate } from "./private-store.server";

const ENQUIRIES_KEY = "admin-data/enquiries.json";
const CONTACT_META_KEY = "admin-data/contact-meta.json";
const CONTACT_ERRORS_KEY = "admin-data/contact-mail-errors.json";
const MAX_ATTACHMENT_BYTES = 3 * 1024 * 1024;
const MAX_BRIEF_LENGTH = 4000;
const MAX_NAME_LENGTH = 120;
const MAX_LINE_LENGTH = 160;
const MAX_UA_LENGTH = 512;
const MAX_FILE_NAME_LENGTH = 180;
const RECAPTCHA_MIN_SCORE = Number(process.env.RECAPTCHA_MIN_SCORE ?? "0.5");
const ATTACHMENT_SIGNATURES: Record<string, string> = {
  pdf: "25504446",
  png: "89504e47",
  jpg: "ffd8ff",
  jpeg: "ffd8ff",
  webp: "52494646",
  doc: "d0cf11e0",
  docx: "504b0304",
};
// eslint-disable-next-line no-control-regex
const CONTROL_CHARS_REGEX = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

type ContactMeta = {
  submissions: Array<{
    formNonce: string;
    fingerprintHash: string;
    ipHash: string;
    createdAt: string;
  }>;
};

type MailErrorLog = {
  id: string;
  createdAt: string;
  code?: string;
  message: string;
};

export const enquirySchema = z.object({
  source: z.enum(["contact-page", "homepage"]),
  name: z.string().min(1).max(MAX_NAME_LENGTH),
  brand: z.string().max(MAX_LINE_LENGTH).optional().default(""),
  country: z.string().max(MAX_LINE_LENGTH).optional().default(""),
  email: z.string().email().max(MAX_LINE_LENGTH),
  whatsapp: z.string().max(MAX_LINE_LENGTH).optional().default(""),
  projectType: z.string().max(MAX_LINE_LENGTH).optional().default(""),
  website: z.string().max(MAX_LINE_LENGTH).optional().default(""),
  application: z.string().max(MAX_LINE_LENGTH).optional().default(""),
  quantity: z.string().max(MAX_LINE_LENGTH).optional().default(""),
  timeline: z.string().max(MAX_LINE_LENGTH).optional().default(""),
  projectBrief: z.string().min(1).max(MAX_BRIEF_LENGTH),
  honeypot: z.string().max(0).optional().default(""),
  recaptchaToken: z.string().optional().default(""),
  startedAt: z.number().int().positive(),
  formNonce: z.string().min(12).max(120),
  fileName: z.string().max(MAX_FILE_NAME_LENGTH).optional(),
  fileType: z.string().max(120).optional(),
  fileBase64: z
    .string()
    .max(Math.ceil((MAX_ATTACHMENT_BYTES * 4) / 3) + 512)
    .optional(),
});

export type EnquirySubmissionInput = z.infer<typeof enquirySchema>;

function sha256(value: string) {
  return crypto.createHash("sha256").update(value).digest("hex");
}

function sanitizeLine(value: string, maxLength: number) {
  return value.replace(CONTROL_CHARS_REGEX, "").replace(/\s+/g, " ").trim().slice(0, maxLength);
}

function sanitizeParagraph(value: string, maxLength: number) {
  return value
    .replace(/\r\n/g, "\n")
    .replace(CONTROL_CHARS_REGEX, "")
    .split("\n")
    .map((line) => sanitizeLine(line, 240))
    .filter(Boolean)
    .join("\n")
    .slice(0, maxLength)
    .trim();
}

function sanitizeFileName(value: string) {
  return sanitizeLine(value, MAX_FILE_NAME_LENGTH).replace(/[^a-zA-Z0-9._ -]/g, "-");
}

function validateBusinessEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function verifyRecaptcha(token: string, action: string, remoteIp: string) {
  const secret = process.env.RECAPTCHA_SECRET_KEY ?? "";
  if (!secret) {
    console.warn("RECAPTCHA_SECRET_KEY is not configured; using protected fallback checks.");
    return { success: true, score: undefined };
  }

  if (!token || token.startsWith("recaptcha-")) {
    throw new Error("Security verification is temporarily unavailable. Please try again.");
  }

  const body = new URLSearchParams({
    secret,
    response: token,
  });

  if (remoteIp) {
    body.set("remoteip", remoteIp);
  }

  const response = await fetch("https://www.google.com/recaptcha/api/siteverify", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body,
  });

  if (!response.ok) {
    throw new Error(`reCAPTCHA verification failed with status ${response.status}.`);
  }

  const result = (await response.json()) as {
    success: boolean;
    score?: number;
    action?: string;
    "error-codes"?: string[];
  };

  if (!result.success) {
    throw new Error(`reCAPTCHA rejected submission: ${(result["error-codes"] ?? []).join(", ")}`);
  }

  if (result.action && result.action !== action) {
    throw new Error("reCAPTCHA action mismatch.");
  }

  if ((result.score ?? 0) < RECAPTCHA_MIN_SCORE) {
    throw new Error("reCAPTCHA score below threshold.");
  }

  return { success: true, score: result.score ?? 0 };
}

function isDuplicateSubmission(meta: ContactMeta, fingerprintHash: string, formNonce: string) {
  const now = Date.now();
  return meta.submissions.some((entry) => {
    const ageMs = now - new Date(entry.createdAt).getTime();
    if (ageMs > 30 * 60 * 1000) return false;
    return entry.formNonce === formNonce || entry.fingerprintHash === fingerprintHash;
  });
}

function isRateLimited(meta: ContactMeta, ipHash: string) {
  const now = Date.now();
  const window10Min = meta.submissions.filter((entry) => {
    return entry.ipHash === ipHash && now - new Date(entry.createdAt).getTime() <= 10 * 60 * 1000;
  }).length;
  const window60Min = meta.submissions.filter((entry) => {
    return entry.ipHash === ipHash && now - new Date(entry.createdAt).getTime() <= 60 * 60 * 1000;
  }).length;

  return window10Min >= 3 || window60Min >= 8;
}

function pruneMeta(meta: ContactMeta): ContactMeta {
  const cutoff = Date.now() - 24 * 60 * 60 * 1000;
  return {
    submissions: meta.submissions.filter((entry) => new Date(entry.createdAt).getTime() >= cutoff),
  };
}

function buildMessage(
  source: EnquirySource,
  projectType: string,
  brand: string,
  country: string,
  brief: string,
  extra: [string, string][],
) {
  const parts = [
    `Source: ${source}`,
    projectType ? `Project Type: ${projectType}` : "",
    brand ? `Brand: ${brand}` : "",
    country ? `Country: ${country}` : "",
    ...extra.map(([label, value]) => (value ? `${label}: ${value}` : "")),
    "",
    brief,
  ].filter(Boolean);

  return parts.join("\n");
}

function parseAttachment(data: EnquirySubmissionInput) {
  if (!data.fileBase64) return null;
  const matches = data.fileBase64.match(/^data:([^;]+);base64,(.+)$/);
  if (!matches) {
    throw new Error("Attachment data is invalid.");
  }

  const fileType = sanitizeLine(data.fileType || matches[1], 120);
  const fileName = sanitizeFileName(data.fileName || "design-upload");
  const buffer = Buffer.from(matches[2], "base64");

  // Check the file's own signature, not just the name or browser-reported type.
  const extension = fileName.toLowerCase().split(".").pop() ?? "";
  const signature = ATTACHMENT_SIGNATURES[extension];
  if (!signature || !buffer.subarray(0, 4).toString("hex").startsWith(signature)) {
    throw new Error("Please upload a PDF, PNG, JPG, WebP or Word file.");
  }

  if (buffer.byteLength > MAX_ATTACHMENT_BYTES) {
    throw new Error("Attachment exceeds the 3 MB limit.");
  }

  return {
    fileName,
    fileType,
    buffer,
  };
}

async function logMailError(message: string, code?: string) {
  const errors = await readPrivate<MailErrorLog[]>(CONTACT_ERRORS_KEY, []);
  const entry: MailErrorLog = {
    id: `mailerr_${Date.now()}`,
    createdAt: new Date().toISOString(),
    code,
    message: sanitizeParagraph(message, 1200),
  };
  await writePrivate(CONTACT_ERRORS_KEY, [entry, ...errors].slice(0, 100));
}

export async function handleContactSubmission(data: EnquirySubmissionInput) {
  const ipAddress = sanitizeLine(getRequestIP({ xForwardedFor: true }) || "", 64);
  const userAgent = sanitizeLine(getRequestHeader("user-agent") || "", MAX_UA_LENGTH);
  const browser = sanitizeLine(userAgent.split(" ").slice(0, 3).join(" "), 160);

  if (data.honeypot) {
    return { success: true, blocked: true };
  }

  if (Date.now() - data.startedAt < 1500) {
    return { success: false, error: "Submission was sent too quickly." };
  }

  const name = sanitizeLine(data.name, MAX_NAME_LENGTH);
  const brand = sanitizeLine(data.brand ?? "", MAX_LINE_LENGTH);
  const country = sanitizeLine(data.country ?? "", MAX_LINE_LENGTH);
  const email = sanitizeLine(data.email.toLowerCase(), MAX_LINE_LENGTH);
  const whatsapp = sanitizeLine(data.whatsapp ?? "", MAX_LINE_LENGTH);
  const projectType = sanitizeLine(data.projectType ?? "", MAX_LINE_LENGTH);
  const website = sanitizeLine(data.website ?? "", MAX_LINE_LENGTH);
  const application = sanitizeLine(data.application ?? "", MAX_LINE_LENGTH);
  const quantity = sanitizeLine(data.quantity ?? "", MAX_LINE_LENGTH);
  const timeline = sanitizeLine(data.timeline ?? "", MAX_LINE_LENGTH);
  const projectBrief = sanitizeParagraph(data.projectBrief, MAX_BRIEF_LENGTH);

  if (!validateBusinessEmail(email)) {
    return { success: false, error: "Please enter a valid email address." };
  }

  const fingerprintHash = sha256(
    [name, brand, country, email, whatsapp, projectType, application, projectBrief].join("|"),
  );
  const ipHash = sha256(ipAddress || "unknown");

  let recaptcha: { success: boolean; score?: number };
  try {
    recaptcha = await verifyRecaptcha(data.recaptchaToken, "enquiry_submit", ipAddress);
  } catch (error) {
    console.error("submitEnquiry recaptcha error:", error);
    return { success: false, error: "Security verification failed. Please try again." };
  }

  const currentMeta = pruneMeta(
    await readPrivate<ContactMeta>(CONTACT_META_KEY, { submissions: [] }).catch(() => ({
      submissions: [],
    })),
  );
  if (isRateLimited(currentMeta, ipHash)) {
    return { success: false, error: "Too many submissions. Please try again later." };
  }

  if (isDuplicateSubmission(currentMeta, fingerprintHash, data.formNonce)) {
    return { success: true, duplicate: true };
  }

  const attachment = parseAttachment(data);
  const enquiry: StoredEnquiry = {
    id: `enq_${Date.now()}`,
    source: data.source,
    status: "new",
    createdAt: new Date().toISOString(),
    name,
    brand,
    country,
    email,
    whatsapp,
    phone: whatsapp,
    projectType,
    website,
    application,
    quantity,
    timeline,
    projectBrief,
    message: buildMessage(data.source, projectType, brand, country, projectBrief, [
      ["Website", website],
      ["Application", application],
      ["Estimated quantity", quantity],
      ["Timeline", timeline],
    ]),
    file: attachment
      ? {
          fileName: attachment.fileName,
          fileType: attachment.fileType,
          fileSizeBytes: attachment.buffer.byteLength,
          fileUrl: "",
        }
      : undefined,
    ipAddress,
    browser,
    userAgent,
    recaptchaScore: recaptcha.score,
    dedupeHash: fingerprintHash,
  };

  // 1. Store the artwork, then the enquiry, both encrypted.
  let artworkStored = !attachment;
  if (attachment && enquiry.file) {
    try {
      enquiry.file.fileUrl = await storeAttachment(attachment.buffer);
      artworkStored = true;
    } catch {
      console.error("submitEnquiry: artwork could not be stored.");
    }
  }

  let stored = false;
  try {
    const enquiries = await readPrivate<StoredEnquiry[]>(ENQUIRIES_KEY, []);
    await writePrivate(ENQUIRIES_KEY, [enquiry, ...enquiries]);
    stored = true;
    await writePrivate(
      CONTACT_META_KEY,
      pruneMeta({
        submissions: [
          { formNonce: data.formNonce, fingerprintHash, ipHash, createdAt: enquiry.createdAt },
          ...currentMeta.submissions,
        ],
      }),
    );
  } catch {
    console.error("submitEnquiry: enquiry storage failed. Check DATA_ENCRYPTION_KEY and storage.");
  }

  // 2. Send email notifications via Resend / SMTP
  let emailed = false;
  let delivery: Awaited<ReturnType<typeof sendEnquiryEmails>> = { confirmationSent: false };
  try {
    delivery = await sendEnquiryEmails(enquiry, attachment);
    emailed = true;
    enquiry.adminEmailSentAt = new Date().toISOString();
    if (delivery.confirmationSent) enquiry.clientEmailSentAt = new Date().toISOString();

    // Update stored enquiry with email sent timestamps
    try {
      const enquiries = await readPrivate<StoredEnquiry[]>(ENQUIRIES_KEY, []);
      await writePrivate(
        ENQUIRIES_KEY,
        enquiries.map((e) => (e.id === enquiry.id ? enquiry : e)),
      );
    } catch {
      // non-critical
    }
  } catch (emailError) {
    const code =
      emailError && typeof emailError === "object"
        ? String((emailError as { code?: string }).code ?? "")
        : "";
    console.error("submitEnquiry: email delivery failed.", code);
    try {
      await logMailError(emailError instanceof Error ? emailError.message : "Unknown error", code);
    } catch {
      console.error("submitEnquiry error log unavailable.");
    }
  }

  // Never tell a client we received something that was neither saved nor emailed.
  if (!emailed && !(stored && artworkStored)) {
    return {
      success: false,
      error: "We could not send your enquiry. Please email us at zardosiatelier@gmail.com.",
    };
  }

  return { success: true, enquiryId: enquiry.id, confirmationSent: delivery.confirmationSent };
}

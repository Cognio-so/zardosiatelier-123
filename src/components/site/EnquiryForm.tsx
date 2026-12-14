import { useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { submitEnquiry } from "@/lib/contact-form.server";
import { useRecaptchaV3 } from "@/hooks/useRecaptchaV3";
import { trackEvent } from "@/lib/analytics";
import { expertise, INQUIRY_TYPES } from "@/lib/site-content";

const CONFIRMATION =
  "Thank you for connecting with Zardosi Atelier. We have received your project inquiry. Our team will review your requirements and contact you to discuss the next steps.";

function fileToDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ""));
    reader.onerror = () => reject(reader.error ?? new Error("Unable to read file."));
    reader.readAsDataURL(file);
  });
}

function createNonce() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

const label = "mb-1.5 block text-[11px] font-bold uppercase tracking-[0.18em] text-ink-soft";
const control = "w-full border border-ink/25 bg-white px-3 py-2.5 text-[16px] focus:border-gold";

function Field({
  name,
  text,
  type = "text",
  required,
  autoComplete,
  className,
}: {
  name: string;
  text: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={`enquiry-${name}`} className={label}>
        {text}
        {required ? " *" : ""}
      </label>
      <input
        id={`enquiry-${name}`}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        maxLength={160}
        className={control}
      />
    </div>
  );
}

export function EnquiryForm({ defaultType }: { defaultType?: string }) {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const submittedOnce = useRef(false);
  const { enabled: recaptchaEnabled, ready, error: recaptchaError, execute } = useRecaptchaV3();
  const startedAt = useMemo(() => Date.now(), []);
  const formNonce = useMemo(() => createNonce(), []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting || submittedOnce.current) return;

    const currentForm = event.currentTarget;
    setError(null);
    if (!currentForm.reportValidity()) return;

    const form = new FormData(currentForm);
    const value = (name: string) => String(form.get(name) ?? "").trim();

    submittedOnce.current = true;
    setSubmitting(true);

    try {
      const file = form.get("file") as File | null;
      let fileBase64: string | undefined;
      let fileName: string | undefined;
      let fileType: string | undefined;

      if (file && file.size > 0) {
        if (file.size > 3 * 1024 * 1024) {
          throw new Error("Please upload a file smaller than 3 MB.");
        }
        fileBase64 = await fileToDataUrl(file);
        fileName = file.name;
        fileType = file.type || "application/octet-stream";
      }

      const recaptchaToken = ready ? await execute("enquiry_submit") : "recaptcha-not-ready";
      const result = await submitEnquiry({
        data: {
          source: "contact-page",
          name: value("name"),
          brand: value("brand"),
          country: value("country"),
          email: value("email"),
          whatsapp: value("whatsapp"),
          website: value("website"),
          projectType: value("inquiryType"),
          application: value("application"),
          quantity: value("quantity"),
          timeline: value("timeline"),
          projectBrief: value("brief"),
          honeypot: value("company_fax"),
          recaptchaToken,
          startedAt,
          formNonce,
          fileBase64,
          fileName,
          fileType,
        },
      });

      if (!result.success) {
        throw new Error(result.error || "Failed to send inquiry. Please try again.");
      }

      trackEvent("generate_lead", { inquiry_type: value("inquiryType") });
      setSubmitted(true);
    } catch (submissionError) {
      submittedOnce.current = false;
      console.error("Enquiry form submission failed:", submissionError);
      setError(
        submissionError instanceof Error ? submissionError.message : "Failed to send inquiry.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div role="status" className="border border-gold bg-linen p-8">
        <p className="leading-relaxed">{CONFIRMATION}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Field name="name" text="Name" required autoComplete="name" />
      <Field name="brand" text="Brand" autoComplete="organization" />
      <Field name="email" text="Business email" type="email" required autoComplete="email" />
      <Field name="country" text="Country" required autoComplete="country-name" />
      <Field name="website" text="Website (optional)" autoComplete="url" />
      <Field name="whatsapp" text="WhatsApp (optional)" type="tel" autoComplete="tel" />
      <div>
        <label htmlFor="enquiry-inquiryType" className={label}>
          Inquiry type *
        </label>
        <select
          id="enquiry-inquiryType"
          name="inquiryType"
          required
          defaultValue={defaultType ?? ""}
          className={control}
        >
          <option value="" disabled>
            Select
          </option>
          {INQUIRY_TYPES.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="enquiry-application" className={label}>
          Application
        </label>
        <select id="enquiry-application" name="application" defaultValue="" className={control}>
          <option value="">Select</option>
          {expertise.map((item) => (
            <option key={item.slug}>{item.name}</option>
          ))}
        </select>
      </div>
      <Field name="quantity" text="Estimated quantity" />
      <Field name="timeline" text="Timeline" />
      <div className="sm:col-span-2">
        <label htmlFor="enquiry-file" className={label}>
          Artwork (optional, up to 3 MB)
        </label>
        <input
          id="enquiry-file"
          name="file"
          type="file"
          accept=".pdf,.png,.jpg,.jpeg,.webp,.doc,.docx"
          className={control}
        />
      </div>
      <div className="sm:col-span-2 lg:col-span-4">
        <label htmlFor="enquiry-brief" className={label}>
          Project brief *
        </label>
        <textarea
          id="enquiry-brief"
          name="brief"
          rows={2}
          required
          maxLength={4000}
          className={control}
        />
      </div>
      {/* Spam trap: hidden from people, often filled in by bots. */}
      <div className="hidden" aria-hidden="true">
        <input name="company_fax" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <p className="!text-[13px] leading-6 text-ink-soft sm:col-span-2 lg:col-span-2 lg:self-center">
        We use the details you send only to respond to your enquiry. See our{" "}
        <Link to="/privacy" className="underline">
          Privacy Policy
        </Link>
        .
      </p>
      {error && (
        <p role="alert" className="text-red-700 sm:col-span-2 lg:col-span-4">
          {error}
        </p>
      )}
      {recaptchaEnabled && !ready && !error && (
        <p className="!text-[13px] sm:col-span-2 lg:col-span-4">
          {recaptchaError ?? "Loading security check..."}
        </p>
      )}
      <button
        type="submit"
        disabled={submitting}
        className="border border-ink bg-ink px-8 py-4 text-[11px] font-bold uppercase tracking-[0.22em] text-ivory hover:bg-gold hover:text-ink disabled:opacity-60 sm:col-span-2 lg:col-span-2"
      >
        {submitting ? "Sending..." : "Start Your Project"}
      </button>
    </form>
  );
}

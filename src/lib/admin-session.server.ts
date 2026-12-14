// Server-side admin authentication. The session is a signed, HttpOnly cookie.
import crypto from "node:crypto";
import {
  deleteCookie,
  getCookie,
  getRequestIP,
  setCookie,
} from "@tanstack/react-start/server";

const COOKIE = "za_admin";
const SESSION_SECONDS = 24 * 60 * 60;
const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILURES = 5;
// Hashes of the values that used to be written in this repository.
const PUBLISHED_PASSWORD_HASH = "a523c2bf0963b6d776481af5f991b7e989e5297bccd015675699596729c5be07";
const PREVIOUS_USERNAME_HASH = "a523c2bf0963b6d776481af5f991b7e989e5297bccd015675699596729c5be07";

// Per server instance: slows guessing, but is not a substitute for a firewall rule.
const failures = new Map<string, number[]>();

const sha256 = (value: string) => crypto.createHash("sha256").update(value).digest();
const same = (a: string, b: string) => crypto.timingSafeEqual(sha256(a), sha256(b));

function adminPassword() {
  const password = process.env.ADMIN_PASSWORD ?? "";
  if (!password) throw new Error("Admin login is not configured.");
  if (process.env.VERCEL && sha256(password).toString("hex") === PUBLISHED_PASSWORD_HASH) {
    throw new Error("The admin password must be changed before this login can be used.");
  }
  return password;
}

const sign = (expires: number) =>
  crypto
    .createHmac("sha256", sha256(`${adminPassword()}|${process.env.DATA_ENCRYPTION_KEY ?? ""}`))
    .update(String(expires))
    .digest("base64url");

export function checkCredentials(username: string, password: string) {
  const client = getRequestIP({ xForwardedFor: true }) || "unknown";
  const recent = (failures.get(client) ?? []).filter((at) => Date.now() - at < WINDOW_MS);
  if (recent.length >= MAX_FAILURES) {
    throw new Error("Too many attempts. Please try again in 15 minutes.");
  }

  const expected = process.env.ADMIN_USERNAME;
  const userOk = expected
    ? same(username, expected)
    : sha256(username).toString("hex") === PREVIOUS_USERNAME_HASH;
  const passwordOk = same(password, adminPassword());
  if (userOk && passwordOk) {
    failures.delete(client);
    return true;
  }
  failures.set(client, [...recent, Date.now()]);
  return false;
}

export function startSession() {
  const expires = Date.now() + SESSION_SECONDS * 1000;
  setCookie(COOKIE, `${expires}.${sign(expires)}`, {
    httpOnly: true,
    sameSite: "strict",
    secure: Boolean(process.env.VERCEL),
    path: "/",
    maxAge: SESSION_SECONDS,
  });
}

export function endSession() {
  deleteCookie(COOKIE, { path: "/" });
}

export function isAdmin() {
  const [expiresText, signature] = (getCookie(COOKIE) ?? "").split(".");
  const expires = Number(expiresText);
  if (!signature || !(expires > Date.now())) return false;
  try {
    return same(signature, sign(expires));
  } catch {
    return false;
  }
}

export function requireAdmin() {
  if (!isAdmin()) throw new Error("Unauthorized");
}

// AES-256-GCM sealing for private data. Kept free of app imports so that
// scripts/secure-legacy-data.mjs can use exactly the same format.
import crypto from "node:crypto";

const MAGIC = Buffer.from("ZA1");

function deriveKey(secret: string) {
  if (secret.length < 32) {
    throw new Error("DATA_ENCRYPTION_KEY is missing or shorter than 32 characters.");
  }
  return crypto.createHash("sha256").update(secret).digest();
}

export function isSealed(data: Buffer) {
  return data.subarray(0, MAGIC.length).equals(MAGIC);
}

export function seal(data: Buffer, secret: string): Buffer {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", deriveKey(secret), iv);
  const body = Buffer.concat([cipher.update(data), cipher.final()]);
  return Buffer.concat([MAGIC, iv, cipher.getAuthTag(), body]);
}

export function unseal(box: Buffer, secret: string): Buffer {
  if (!isSealed(box)) throw new Error("Not an encrypted record.");
  const iv = box.subarray(3, 15);
  const decipher = crypto.createDecipheriv("aes-256-gcm", deriveKey(secret), iv);
  decipher.setAuthTag(box.subarray(15, 31));
  return Buffer.concat([decipher.update(box.subarray(31)), decipher.final()]);
}

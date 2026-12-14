// Encrypted storage for enquiries, artwork and admin records.
// The existing Blob store serves files at public links, so everything private is
// encrypted before upload. Read errors are thrown, never replaced by an empty
// list, so a temporary fault cannot overwrite saved enquiries.
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { isSealed, seal, unseal } from "./data-crypto";
import { deleteBlob, hasBlobToken, listBlobs, putBlob } from "./vercel-blob-rest";

const LOCAL_PREFIX = "local:";

const secret = () => process.env.DATA_ENCRYPTION_KEY ?? "";

function remoteToken() {
  const token = process.env.BLOB_READ_WRITE_TOKEN ?? "";
  // Same store exclusion the site already applied.
  return hasBlobToken(token) && !token.includes("qV36Vnv5PUQwivTc") ? token : "";
}

function localPath(name: string) {
  if (process.env.VERCEL) throw new Error("No durable private storage is configured.");
  const file = path.join(process.cwd(), "data", name);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  return file;
}

const sealedKey = (key: string) => key.replace(/\.json$/, ".enc");
const localName = (key: string) => key.replace(/[^a-z0-9_.-]/gi, "_");
// Name used by the earlier unencrypted local files.
const legacyLocalName = (key: string) => key.replace(/[^a-z0-9_-]/gi, "_") + ".json";

async function download(url: string) {
  const response = await fetch(`${url}?t=${Date.now()}`);
  if (!response.ok) throw new Error(`Private storage read failed (${response.status}).`);
  return Buffer.from(await response.arrayBuffer());
}

async function findRemote(token: string, pathname: string) {
  const { blobs } = await listBlobs(token, { prefix: pathname });
  return blobs.find((blob) => blob.pathname === pathname);
}

export async function readPrivate<T>(key: string, fallback: T): Promise<T> {
  const token = remoteToken();
  if (token) {
    const sealed = await findRemote(token, sealedKey(key));
    if (sealed) return JSON.parse(unseal(await download(sealed.url), secret()).toString("utf8"));
    const legacy = await findRemote(token, key);
    return legacy ? JSON.parse((await download(legacy.url)).toString("utf8")) : fallback;
  }
  if (process.env.VERCEL) throw new Error("No durable private storage is configured.");
  const sealed = localPath(localName(sealedKey(key)));
  if (fs.existsSync(sealed)) {
    return JSON.parse(unseal(fs.readFileSync(sealed), secret()).toString("utf8"));
  }
  const legacy = localPath(legacyLocalName(key));
  return fs.existsSync(legacy) ? JSON.parse(fs.readFileSync(legacy, "utf8")) : fallback;
}

export async function writePrivate<T>(key: string, data: T): Promise<void> {
  const box = seal(Buffer.from(JSON.stringify(data)), secret());
  const token = remoteToken();
  if (token) {
    await putBlob(token, sealedKey(key), box, {
      allowOverwrite: true,
      contentType: "application/octet-stream",
    });
    return;
  }
  fs.writeFileSync(localPath(localName(sealedKey(key))), box);
}

export async function storeAttachment(buffer: Buffer): Promise<string> {
  const box = seal(buffer, secret());
  const id = `${crypto.randomUUID()}.enc`;
  const token = remoteToken();
  if (token) {
    const day = new Date().toISOString().slice(0, 10);
    const uploaded = await putBlob(token, `enquiries/${day}/${id}`, box, {
      contentType: "application/octet-stream",
    });
    return uploaded.url;
  }
  fs.writeFileSync(localPath(`attachments/${id}`), box);
  return LOCAL_PREFIX + id;
}

export async function readAttachment(location: string): Promise<Buffer> {
  const data = location.startsWith(LOCAL_PREFIX)
    ? fs.readFileSync(localPath(`attachments/${path.basename(location.slice(LOCAL_PREFIX.length))}`))
    : await download(location);
  // Uploads made before encryption are returned as they are.
  return isSealed(data) ? unseal(data, secret()) : data;
}

export async function removeAttachment(location: string): Promise<void> {
  if (location.startsWith(LOCAL_PREFIX)) {
    const name = path.basename(location.slice(LOCAL_PREFIX.length));
    fs.rmSync(localPath(`attachments/${name}`), { force: true });
    return;
  }
  const token = remoteToken();
  if (token) await deleteBlob(token, location);
}

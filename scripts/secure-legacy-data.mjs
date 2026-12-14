// Encrypts enquiry data and artwork that were saved publicly by earlier versions.
//
//   node --env-file=.env.local scripts/secure-legacy-data.mjs
//       Report only. Writes the public URL list to data/legacy-public-urls.txt.
//   ... --backup            Save an encrypted copy of every public file to data/.
//   ... --apply             Encrypt and PERMANENTLY delete the public originals.
//                           Refused unless a complete, readable backup exists.
//   ... --restore=<folder>  Put the originals back (this makes them public again).
//
// Deploy the new code and set the same DATA_ENCRYPTION_KEY there first.
// The console shows counts only, never customer data.
import fs from "node:fs";
import path from "node:path";
import { isSealed, seal, unseal } from "../src/lib/data-crypto.ts";
import { deleteBlob, hasBlobToken, listBlobs, putBlob } from "../src/lib/vercel-blob-rest.ts";

const apply = process.argv.includes("--apply");
const backup = process.argv.includes("--backup");
const restore = process.argv.find((arg) => arg.startsWith("--restore="))?.slice(10);
const token = process.env.BLOB_READ_WRITE_TOKEN ?? "";
const secret = process.env.DATA_ENCRYPTION_KEY ?? "";
if (!hasBlobToken(token)) throw new Error("BLOB_READ_WRITE_TOKEN is not set.");
if ((apply || backup || restore) && secret.length < 32) throw new Error("DATA_ENCRYPTION_KEY is missing or too short.");

const ENQUIRIES = "admin-data/enquiries.json";
const RECORDS = [
  ENQUIRIES,
  "admin-data/contact-meta.json",
  "admin-data/contact-mail-errors.json",
  "admin-data/login-history.json",
  "admin-data/admin-users.json",
];

function merge(older, newer) {
  if (!Array.isArray(older)) {
    return { ...older, ...newer, submissions: merge(older.submissions, newer.submissions) };
  }
  const seen = new Set(newer.map((entry) => entry.id ?? entry.formNonce));
  return [...newer, ...older.filter((entry) => !seen.has(entry.id ?? entry.formNonce))];
}

async function listAll(prefix) {
  const found = [];
  let cursor;
  do {
    const page = await listBlobs(token, { prefix, cursor, limit: 1000 });
    found.push(...page.blobs);
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  return found;
}

async function download(url) {
  const response = await fetch(`${url}?t=${Date.now()}`);
  if (!response.ok) throw new Error(`Download failed (${response.status}).`);
  return Buffer.from(await response.arrayBuffer());
}

async function upload(pathname, box) {
  const saved = await putBlob(token, pathname, box, {
    allowOverwrite: true,
    contentType: "application/octet-stream",
  });
  const check = await download(saved.url);
  if (!check.equals(box)) throw new Error("Stored copy does not match. Nothing was deleted.");
  return saved.url;
}

const sameAsFile = (file, content) =>
  fs.existsSync(file) && unseal(fs.readFileSync(file), secret).equals(content);

if (restore) {
  const manifest = JSON.parse(fs.readFileSync(path.join(restore, "manifest.json"), "utf8"));
  for (const item of manifest) {
    const content = unseal(fs.readFileSync(path.join(restore, item.file)), secret);
    await putBlob(token, item.pathname, content, {
      allowOverwrite: true,
      contentType: item.pathname.endsWith(".json") ? "application/json" : undefined,
    });
  }
  console.log(`Restored ${manifest.length} files. They are public again.`);
  process.exit(0);
}

const data = await listAll("admin-data/");
const byName = new Map(data.map((blob) => [blob.pathname, blob]));
const records = RECORDS.filter((key) => byName.has(key));
const artwork = (await listAll("enquiries/")).filter((blob) => !blob.pathname.endsWith(".enc"));
const originals = [...records.map((key) => byName.get(key)), ...artwork];
const count = async (blob) =>
  blob ? JSON.parse((await download(blob.url)).toString("utf8")).length : 0;
const sealedEnquiries = byName.has("admin-data/enquiries.enc");
console.log(`Public enquiry records: ${await count(byName.get(ENQUIRIES))}.`);
console.log(`Public record files: ${records.length}. Public artwork files: ${artwork.length}.`);
console.log(`Encrypted enquiry file present: ${sealedEnquiries ? "yes" : "no"}.`);
const folders = {};
for (const blob of await listAll("")) {
  const top = blob.pathname.includes("/") ? blob.pathname.split("/")[0] : "(top level)";
  folders[top] = (folders[top] ?? 0) + 1;
}
console.log("All files in this store by folder:", JSON.stringify(folders));
fs.mkdirSync("data", { recursive: true });
fs.writeFileSync("data/legacy-public-urls.txt", originals.map((b) => b.url).join("\n"));
console.log(`${originals.length} public URLs listed in data/legacy-public-urls.txt (not committed).`);

if (backup) {
  const folder = path.join("data", `backup-${new Date().toISOString().replace(/[:.]/g, "-")}`);
  fs.mkdirSync(folder, { recursive: true });
  const manifest = [];
  for (const [index, blob] of originals.entries()) {
    const content = await download(blob.url);
    const file = `${index}.bak`;
    fs.writeFileSync(path.join(folder, file), seal(content, secret));
    if (!sameAsFile(path.join(folder, file), content)) throw new Error("Backup check failed.");
    manifest.push({ pathname: blob.pathname, file });
  }
  fs.writeFileSync(path.join(folder, "manifest.json"), JSON.stringify(manifest, null, 2));
  console.log(`Backup of ${manifest.length} files verified in ${folder}`);
}
if (!apply) process.exit(0);

// Refuse to delete anything that is not in one complete, current backup.
const backups = fs.readdirSync("data").filter((name) => name.startsWith("backup-"));
let covered = false;
for (const name of backups.sort().reverse()) {
  const folder = path.join("data", name);
  const list = path.join(folder, "manifest.json");
  if (!fs.existsSync(list)) continue;
  const saved = new Map(JSON.parse(fs.readFileSync(list, "utf8")).map((i) => [i.pathname, i.file]));
  covered = true;
  for (const blob of originals) {
    const file = saved.get(blob.pathname);
    if (!file || !sameAsFile(path.join(folder, file), await download(blob.url))) {
      covered = false;
      break;
    }
  }
  if (covered) break;
}
if (!covered) throw new Error("No complete, current backup. Run with --backup first.");

const moved = new Map();
for (const blob of artwork) {
  const content = await download(blob.url);
  const box = isSealed(content) ? content : seal(content, secret);
  moved.set(blob.url, await upload(`${blob.pathname}.enc`, box));
}

for (const key of RECORDS) {
  const sealedName = key.replace(/\.json$/, ".enc");
  const current = byName.get(sealedName);
  const legacy = byName.get(key);
  const read = async (blob, sealed) => {
    if (!blob) return null;
    const content = await download(blob.url);
    return JSON.parse((sealed ? unseal(content, secret) : content).toString("utf8"));
  };
  // Merge both files: the old site may have kept writing after an encrypted file
  // was created. Where an id appears in both, the encrypted entry wins.
  const older = await read(legacy, false);
  const newer = await read(current, true);
  let value = older && newer ? merge(older, newer) : (newer ?? older);
  if (!value) continue;
  if (key === ENQUIRIES) {
    value = value.map((entry) =>
      moved.has(entry.file?.fileUrl)
        ? { ...entry, file: { ...entry.file, fileUrl: moved.get(entry.file.fileUrl) } }
        : entry,
    );
  }
  if (key === ENQUIRIES) {
    const dangling = value.filter((entry) =>
      entry.file?.fileUrl?.includes("/enquiries/") && !entry.file.fileUrl.endsWith(".enc"),
    );
    const unknown = dangling.filter((entry) => !moved.has(entry.file.fileUrl));
    if (unknown.length) console.log(`${unknown.length} enquiries point to artwork already missing.`);
  }
  await upload(sealedName, seal(Buffer.from(JSON.stringify(value)), secret));
}

for (const blob of originals) {
  await deleteBlob(token, blob.url);
}

const left =
  (await listAll("admin-data/")).filter((blob) => RECORDS.includes(blob.pathname)).length +
  (await listAll("enquiries/")).filter((blob) => !blob.pathname.endsWith(".enc")).length;
console.log(left ? `${left} public files could not be deleted.` : "Done. No public copies remain.");
process.exit(left ? 1 : 0);

# Migration, secret removal and preview testing plan (14 December 2026)

**Do not push this file while the repository is public.** It is deliberately uncommitted.
Nothing in this plan has been executed except the read-only report.

## 1. Read-only report on the storage in `.env.local`
| Item | Count |
|---|---|
| Enquiry records in the public file | 13 (dated 18 September to 27 October 2026) |
| Public artwork files | 9 |
| Public record files | 5 |
| Public URLs to migrate | 14 |
| Encrypted enquiry file | none yet |
| Portfolio files (public on purpose, not touched) | 112 |

URL list: `data/legacy-public-urls.txt` (ignored by Git; treat as confidential).
Patterns: `admin-data/{enquiries,contact-meta,contact-mail-errors,login-history,admin-users}.json`
and `enquiries/<date>/<id>-<original file name>`.

The leaked token matches this one, so anyone who finds it can list, read, change or delete these files.

## 2. What `--apply` does, permanently
- Uploads encrypted copies, verifies them, then **deletes the 14 public originals**.
- Old artwork links, including any saved in emails or bookmarks, stop working.
- Copies someone already downloaded cannot be recalled; a deleted file may stay cached briefly.
- Old production code cannot read the encrypted records. Run only after the new code is live.
- **The current code skips this store.** Until that is resolved, the admin panel will not show these records.

## 3. Backup and rollback (none taken yet; needs `DATA_ENCRYPTION_KEY`)
1. `node --env-file=.env.local scripts/secure-legacy-data.mjs --backup`
   saves an encrypted, verified copy under `data/backup-<time>/`. Read-only on storage.
2. Copy that folder to a second place, and keep the key in a password manager, separately.
3. `--apply` refuses to run without a complete, current backup.
4. Undo: `--restore=data/backup-<time>`. This makes the files public again and returns the record
   files to their state at backup time.
5. Code rollback: Vercel can redeploy commit `9b5133d`. That brings back the unprotected admin
   functions, and it cannot read encrypted records without a restore.

Local Git checkpoints: `pre-security-hardening` and `security-hardened`.

## 4. Git secret-removal plan (needs approval)
Found: `.env.vercel` added in `894946d`, deleted in `4a7ff1c`. It is on GitHub in a public repository
(no forks on 14 December). The old default admin password is also in the source history.

1. **Now:** rotate the Blob token in Vercel (Storage, the store, token settings), then update
   `BLOB_READ_WRITE_TOKEN` in Vercel and `.env.local`, and redeploy. Treat it as already copied.
2. **Now:** set a new `ADMIN_PASSWORD`. Changing it in Vercel needs a redeploy.
3. **Now:** make the repository private. Check that Vercel still deploys afterwards.
4. Review the store for files that should not be there.
5. Optional rewrite, once everyone has pushed their work:
   - `git clone --mirror <repo> zardosi-mirror.git`
   - `git -C zardosi-mirror.git bundle create ../before-rewrite.bundle --all` (keep private)
   - `git -C zardosi-mirror.git filter-repo --invert-paths --path .env.vercel`
   - Force-push all branches and tags; every collaborator clones again.
   - Ask GitHub Support to purge cached views of the old commits.

Rotation is what closes the exposure. Rewriting only tidies the history.

## 5. Vercel variables
Today only **Production** has variables. **Preview has none.**

| Variable | Production | Preview |
|---|---|---|
| `DATA_ENCRYPTION_KEY` | **Add** | Add, different value |
| `ADMIN_PASSWORD` | **Replace** | Add, different value |
| `ADMIN_USERNAME` | Optional | Optional |
| `BLOB_READ_WRITE_TOKEN` | **Rotate** | Add, from a **separate** store |
| `SMTP_HOST/PORT/SECURE/USER/PASS`, `RESEND_API_KEY` | Present except `SMTP_PASS` | Add |
| `RESEND_FROM_EMAIL` | **Missing** (needed for Resend) | Add |
| `BUSINESS_INBOX`, `NOTIFICATION_EMAIL`, `REPLY_INBOX` | Present | Use a test mailbox |
| `MAIL_FROM_EMAIL`, `MAIL_FROM_NAME`, `WEBSITE_URL` | Present | Add |
| `CMS_READ_TOKEN` | **Missing**; live `/sitemap.xml` returns 503 | Add |
| `CMS_ORIGIN`, `CMS_PREVIEW_READ_TOKEN`, `REVALIDATE_HMAC_SECRET`, `PREVIEW_HANDOFF_SECRET` | Missing; needed for CMS preview and refresh | If testing CMS |
| `RECAPTCHA_SECRET_KEY`, `VITE_RECAPTCHA_SITE_KEY` | Missing (recommended) | Optional |
| `VITE_GA_MEASUREMENT_ID` | Optional | Leave unset |

`SMTP_PASS` did not appear in the Production list, so SMTP cannot sign in there. Confirm which
email route (Resend or SMTP) is intended.

**Setting values without exposing them:** Vercel dashboard, Project, Settings, Environment
Variables. Paste from a password manager, mark as **Sensitive**, pick one environment at a time.
On the command line, `vercel env add NAME preview` prompts for the value; do not put values in
the command itself, in files that Git tracks, or in chat. Redeploy after any change.

## 6. Preview test checklist
Setup
- [ ] Token and password rotated, repository private
- [ ] Separate Preview Blob store created; its ID is not the one the code skips
- [ ] Preview variables added; test mailbox as recipient
- [ ] Vercel deployment protection on
- [ ] Push `redesign/brief-2026-12` (this creates a preview, not production)

Email
- [ ] Enquiry reaches the business test inbox, with the attachment
- [ ] Sender receives the confirmation; check spam, SPF, DKIM

Storage and encryption
- [ ] Store shows `admin-data/enquiries.enc` and `enquiries/<date>/<id>.enc`
- [ ] Opening either link shows unreadable bytes
- [ ] PDF, image and Word uploads up to 3 MB succeed; a renamed `.exe` is rejected
- [ ] Two enquiries a few seconds apart both appear

Admin
- [ ] Wrong password refused; correct login works on desktop and phone
- [ ] Logged out, `/admin/enquiries` goes to login
- [ ] Read, resolve, download artwork, delete, export CSV
- [ ] Settings, homepage, SEO, users, portfolio upload/edit/delete

Site
- [ ] 28 pages, navigation, mobile menu, `/industries` and `/process` redirects
- [ ] `/blog` and `/sitemap.xml` load

## 7. Enquiry email (reviewed 14 December)
**Decision:** `asset@thealgohype.com` belongs to the organisation and stays as a blind copy.
It is set by `ENQUIRY_BCC` (add it in Vercel) and applies to both routes. Sender unchanged.

Traced with sending intercepted, using local settings (nothing was sent):
| Path | Business email | Blind copy | Artwork | Customer confirmation |
|---|---|---|---|---|
| Resend | `zardosiatelier@gmail.com` | `asset@thealgohype.com` | Yes | Customer only, no artwork or brief |
| SMTP fallback | `zardosiatelier@gmail.com` | `asset@thealgohype.com` | Yes | Customer only, no artwork or brief |

Production values are encrypted in Vercel and were not read. Check `BUSINESS_INBOX` and
`NOTIFICATION_EMAIL` there; `BUSINESS_INBOX` wins. No code restricts them to an approved list.

**Sender:** `spatially.pro` was written into the code in `ff8d222` (10 November) with a comment that
it was the verified domain in the Resend account. That account (local key) has `spatially.pro` and
`science-divine.org` verified. `zardosiatelier.com` has no Resend DNS records. Changing the sender
now would make Resend reject the mail. To switch: add `zardosiatelier.com` in Resend, add its DNS
records, wait for "verified", test on preview, then set `RESEND_FROM_EMAIL`.

**Privacy points**
- Both mailboxes and the Resend account hold enquiries and artwork. Limit who can sign in, use
  two-step verification, and check the members of the Resend account.
- The privacy policy draft names email delivery but not the technology partner receiving copies.
- Attachments are limited to 3 MB and checked by file signature. They are not virus-scanned;
  any ZIP renamed `.docx` passes, and `.doc` files can carry macros.
- The confirmation goes to whatever address is typed in and repeats the typed name, so it can be
  abused to send unwanted mail. Enable reCAPTCHA (not set in Production).
- `zardosiatelier.com` and `spatially.pro` have no DMARC record.

## 8. Remaining developer tasks
- After the owner confirms the store: remove the store-ID skip, or point the app at the right store.
- After `zardosiatelier.com` is verified in Resend: update the sender.
- If wanted: restrict recipients to approved addresses.
- Add a `CMS_READ_TOKEN`-independent fallback so `/sitemap.xml` does not return 503.
- Run the preview checklist and fix what it finds.
- Lighthouse, accessibility and cross-browser testing.

# Security hardening report, 14 December 2026

Nothing was deployed and the production domain was not touched.
Rollback: checkpoints are tagged `pre-security-hardening` and `security-hardened`. See `launch-plan.md`.

## Do first (owner)
1. Rotate the Blob storage token. The current one is in Git history (`.env.vercel`, commit 894946d).
2. Set a new `ADMIN_PASSWORD`. Also replace any password that appeared in that file or in the old code.
3. Confirm which Blob store production uses. The code skips one store ID; the local token belongs to it.
   If production does too, enquiries are not being saved, only emailed.

## Environment variables to configure (Vercel)
| Variable | Status |
|---|---|
| `DATA_ENCRYPTION_KEY` | New, required. 32+ random characters. Keep a safe copy: without it saved enquiries cannot be read. |
| `ADMIN_PASSWORD` | Required, new value. The old default is refused on Vercel. |
| `ADMIN_USERNAME` | Optional. Without it the previous username works. |
| `BLOB_READ_WRITE_TOKEN` | Rotate. |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` or `RESEND_API_KEY`, `RESEND_FROM_EMAIL` | Needed for enquiry email. |
| `BUSINESS_INBOX`, `NOTIFICATION_EMAIL`, `REPLY_INBOX`, `MAIL_FROM_EMAIL`, `MAIL_FROM_NAME`, `WEBSITE_URL` | Check values. |
| `RECAPTCHA_SECRET_KEY`, `VITE_RECAPTCHA_SITE_KEY` | Recommended; spam protection is weaker without them. |
| `VITE_GA_MEASUREMENT_ID` | Optional, analytics. |

## Completed and tested locally
Tests used fake storage, synthetic data and no real email.

| Test | Result |
|---|---|
| Enquiry form submits and confirms | Pass |
| Enquiry and artwork stored encrypted; no name, email, brief, file text or file name readable | Pass |
| 16 private functions refuse logged-out requests | Pass |
| Admin pages redirect logged-out visitors | Pass |
| Wrong password and forged cookie rejected; lockout after repeated failures | Pass |
| Login works; cookie is HttpOnly and SameSite=Strict; no password kept in the browser | Pass |
| Read, resolve and delete enquiry; delete also removes artwork | Pass |
| Artwork download returns the original file | Pass |
| Settings, homepage, SEO, admin users, portfolio upload/edit/delete | Pass |
| Without a key or email, the client is told the enquiry was not sent; nothing stored in plain text | Pass |
| Migration of old public data (report, apply, run again) | Pass |
| 28 public pages, desktop and mobile; 144 internal links | Pass |
| Type check | Pass |

## Needs owner approval
- Deploying.
- Running `node --env-file=.env.local scripts/secure-legacy-data.mjs --apply`.
  Until then, **existing** enquiries and artwork remain at public links. It permanently deletes the public originals.
  Run it without `--apply` first to see the counts.
- Removing secrets from Git history (rewrites the shared repository).

## Not tested
Real email delivery, the real Blob store, and a Vercel deployment. Test these on a preview deployment.

## Limits
- Login lockout is counted per server instance. Add a Vercel Firewall rate limit for stronger protection.
- There is one shared admin login. The "Admin Users" list does not control access.
- Artwork is also emailed to the business inbox as an attachment, so protect that mailbox.

## Screenshots (synthetic data)
![Login](security-screenshots/1-login.jpg)
![Dashboard](security-screenshots/2-dashboard.jpg)
![Enquiries](security-screenshots/3-enquiries.jpg)
![Enquiry detail](security-screenshots/4-enquiry-detail.jpg)

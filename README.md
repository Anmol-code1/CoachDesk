# CoachDesk

Coaching-centre management for students, batches, attendance, fees, tests and manual UPI subscription billing.

## Local setup

1. Use Node.js 22 or newer and install dependencies with `npm install`.
2. Use a Supabase project on the Free plan. For the current setup, a separate `coachdesk-dev` project is already provisioned; the existing project was left untouched. Do not enter payment details or upgrade; stop if the provider requires a card.
3. Configure `.env.local` securely by running `.\scripts\configure-local-env.ps1` from PowerShell in this directory. Enter only the Project URL and browser publishable/legacy anon key when prompted. The script masks the key, rejects secret/service-role keys, and writes the ignored local file. Never paste keys into chat or source control.
4. Configure a fresh Supabase project. In SQL Editor, run `schema.sql`, `rls-policies.sql`, `003-core.sql`, `004-manual.sql`, `005-extras.sql`, `006-production-hardening.sql`, then `007-operations-and-history.sql`. These migrations are already applied to the current `coachdesk-dev` project.
   - Migration 007 is additive and adds scoped logo storage policies, entity history, teacher revocation and automatic-invoice logic.
   - Do not run `004-manual.sql` against a database with live gateway payment records. Back up and review existing production data before any migration.
5. Configure Supabase Auth email confirmation and redirect URLs for `/reset`.
6. Sign up the owner account with a strong unique password, confirm the email, then grant platform-admin access to that account's exact UUID in SQL Editor:
   `insert into private.platform_admins(user_id) values ('YOUR_AUTH_USER_UUID');`
   Do not share the owner password or confirmation link.
7. In `/admin`, verify the supplied QR recipient and save the manual UPI configuration. Payments remain INR 299 for 30 days, approved only after checking the bank credit. No automatic debit, Razorpay or wallet is used.
8. For a fresh project, run `supabase/schedule-monthly-invoices.sql` after enabling `pg_cron`. The current development project's named job is already active. The job skips expired/suspended centres and archived students/batches; the unique invoice key prevents duplicates.
9. Restart the dev server after writing `.env.local`, then start locally with `npm run dev`.

## Features

- Student and batch creation, editing, archival, filters, search and paginated lists.
- CSV/XLSX student import with row validation, batch matching, 500-row/5-MB limits and downloadable sample templates. The sample row must be replaced or removed.
- Centre logo upload to a public-read logo bucket with centre-admin-only writes; logo appears on fee PDF receipts.
- Student and batch change history (recorded after migration 007 is applied).
- Attendance, tests, invoices, discounts, partial payments, CSV export and fee receipts.
- Dashboard charts use actual recorded payment rows.
- Manual UPI QR + UTR submission and owner approval; approved subscription payments have downloadable PDF receipts.
- Teacher assignment and centre-scoped access revocation.
- 14-day trial, INR 299 / 30-day manual subscription; no payment gateway, automatic debit or advance wallet.

Table search, filtering and pagination operate on rows loaded by the app. Change history currently loads the latest 1,000 rows; centres exceeding that history size will not see older entries in the UI.

## Validation and tests

```powershell
npm run typecheck
npm run lint
npm test
npm run build
```

Database catalog/permission tests are in `supabase/tests/security.test.sql`. The suite was run through the Supabase SQL Editor on the current development project; all 13 catalog/privilege assertions passed. `npm run test:security` still requires the Supabase CLI, Docker and local database migrations, which are unavailable here.

## Backup and recovery

- Install PostgreSQL client tools (`pg_dump`, `pg_restore`).
- Set `COACHDESK_DATABASE_URL` only in the current PowerShell session, then run `scripts/backup.ps1`. It creates a custom-format dump and SHA-256 file; keep both encrypted and access-restricted.
- Restore only to a verified empty staging/recovery database with `scripts/restore-to-empty.ps1`. The script requires a non-production target label and checksum, and never drops existing objects.
- Configure and periodically test a recovery schedule under the operator's control. No backup has been run from this workspace.

## Deployment and known constraints

See `DEPLOYMENT_GUIDE.md` for Supabase Free limits and a private GitHub/Render Free demo setup prepared for later. Render deployment has not been performed and requires explicit approval. The local publishable key, Auth owner account, UPI recipient verification and backup testing remain operator tasks. Legal/privacy pages are drafts; do not load real student data until the operator completes the required policy and security review.

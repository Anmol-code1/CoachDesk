# Deployment Guide

## Requirements
- Node.js 22+
- Supabase Free project and PostgreSQL client tools for manual backups
- HTTPS hosting compatible with Next.js
- This guide is configured for INR 0. Do not add a payment method, enable a paid add-on, change plans, or accept an upgrade prompt. Stop if a provider requires a card.

## Environment and secrets
1. Create/sign into Supabase using its official site and create a project in a Free organization. Choose a region near you and save the database password in a password manager; do not send it in chat.
2. In the project's API settings, copy the Project URL and the browser publishable key (or legacy `anon` key). Do not use the `secret` or `service_role` key.
3. From PowerShell in the `coachdesk` folder, run `.\scripts\configure-local-env.ps1`. It prompts for the Project URL and masks the browser key, checks the legacy JWT role if used, and creates the ignored `.env.local` with the local site URL. Restart `npm run dev` afterwards.
4. In Supabase Auth URL configuration, set the local site URL to `http://localhost:3000` and add `http://localhost:3000/**` as a redirect URL. Keep email confirmation enabled; the built-in email sender has low rate limits and is for development/testing.

Only the browser publishable/anon key belongs in `NEXT_PUBLIC_*`. Never put a Supabase secret/service-role key or database password in `NEXT_PUBLIC_*`, source control, or client code. `.env.local` is ignored by Git. Backup scripts read the database URL from the current PowerShell process environment; do not save it in the repository.

### Supabase Free limitations and commercial-use caution

The current Free plan includes two active projects, 500 MB database per project, 1 GB file storage, 5 GB egress, 5 GB cached egress and 50,000 monthly active users. Supabase can pause Free projects after a week of low activity; Free has no automatic database backups available for download and no production availability SLA. Built-in Auth email delivery is rate-limited. Quotas and plan terms can change; confirm them in the [pricing page](https://supabase.com/pricing), [billing docs](https://supabase.com/docs/guides/platform/billing-on-supabase) and [production checklist](https://supabase.com/docs/guides/deployment/going-into-prod) before use. Do not enable paid add-ons or upgrades.

Supabase's [current Terms](https://supabase.com/terms) describe use for business/professional purposes but also limit use of the Services to internal business purposes and restrict making the Services available to third parties. Do not assume this Free account is permitted for a customer-facing commercial CoachDesk SaaS; review the current Terms and obtain Supabase clarification/legal advice before commercial production. This project remains a development/demo setup.

## Database setup

For a fresh Supabase project, run SQL Editor files in this order:
1. `supabase/schema.sql`
2. `supabase/rls-policies.sql`
3. `supabase/003-core.sql`
4. `supabase/004-manual.sql`
5. `supabase/005-extras.sql`
6. `supabase/006-production-hardening.sql`
7. `supabase/007-operations-and-history.sql`

Migration 007 is additive. It configures a public-read logo bucket (writes/deletes remain centre-admin scoped), change-history triggers, teacher revocation, and an idempotent monthly invoice function. Review migration history and take a verified backup before applying changes to any existing project. Do not run `004-manual.sql` on existing data containing gateway-payment records.

After migration 007, enable the Supabase `pg_cron` extension and run `supabase/schedule-monthly-invoices.sql` in SQL Editor. It replaces only the named CoachDesk schedule and runs at 00:00 UTC on the first day of each month. The job skips expired/suspended centres, archived students and archived batches; the existing unique invoice constraint prevents duplicates. Supabase Cron uses free Postgres scheduling, but it cannot run while a Free project is paused. Verify the cron job and first run in an active database; after any pause, unpause the project and run the monthly function to catch up if needed.

### Current development-project status

The separate Free `coachdesk-dev` project has all seven SQL migrations applied. RLS is enabled on all application tables; pgTAP is enabled, and all 13 database security catalog/privilege assertions passed in the SQL Editor. The named invoice cron job is active. The original Supabase project was not changed. The local browser key, owner Auth account, verified billing recipient, scheduled invoice run, and credentialed backup/restore still need operator setup or verification.

## Authentication and owner access

Keep email confirmation enabled and configure the local `/reset` redirect URL. Create a separate owner account with a strong unique password, confirm it, then grant platform-admin access to that account's exact Auth UUID:

```sql
insert into private.platform_admins(user_id) values ('YOUR_AUTH_USER_UUID');
```

The app's `/admin` page is not a substitute for database authorization; owner operations are guarded by SQL RPC checks. No admin credential is hardcoded in the project.

## UPI and subscription

The supplied `public/QR.jpeg` is present and the admin form has default UPI/payee values, but no verified billing configuration has been saved to the development database. Confirm the QR's recipient and payee in a UPI app before saving them in `/admin`. Keep the existing manual flow: ₹299 for 30 days, UTR submission and actual bank-credit verification before approval. There is no Razorpay, wallet or automatic debit. Logos are intentionally public-read; do not upload private images to the logo bucket.

## Validation and release

```powershell
npm ci
npm run typecheck
npm run lint
npm test
npm run build
```

Run `npm run test:security` with Supabase CLI, Docker, the local database and migrations available. Alternatively, a database owner can run `supabase/tests/security.test.sql` from the Supabase SQL Editor after enabling pgTAP and applying all migrations; share only the pass/fail output, not credentials. The suite has been run against `coachdesk-dev`; 13 catalog/privilege assertions passed. These checks do not replace two-tenant integration testing. `next.config.ts` adds baseline content-type, framing, referrer and permissions headers.

For feature testing, use disposable test accounts and dummy centre/student/fee records only. Exercise signup/confirmation, login/reset, student/batch CRUD, CSV/XLSX import, logo upload, attendance/tests, invoice/payment records, both PDF receipts, history, dashboard charts, teacher revocation with a second test user, and admin payment review using a fake UTR that is never approved. Do not enter real student data or send a real payment for a demo test.

## GitHub and Render Free demo (prepared, not deployed)

The root `render.yaml` defines a **Free Node web service** for the full Next.js application; a static-site export is not used. To prepare a later demo:

1. Keep the GitHub repository **private**. From the project folder, review `git status` and confirm `.env.local`, database URLs, dumps and credentials are not staged. Do not publish the QR/admin project publicly without approval.
2. Commit/push the reviewed project to GitHub only after authorization. Do not include any `.env.local` or service-role key.
3. In Render, connect the private repository and select the `render.yaml` Blueprint. Choose only the Free plan; enter the Supabase Project URL, publishable/anon key and the final demo URL in Render's environment settings. Do not add a payment method. If Render requests one, stop.
4. Keep deployment private/unshared until explicit approval. Render service URLs are public once deployed; avoid real student or payment data.

Render's official [Free service documentation](https://render.com/docs/free) says Free instances are for prototypes, **not production**. Free web services have 512 MB RAM, sleep after 15 minutes idle, use ephemeral filesystems, and share 750 free instance-hours, 5 GB bandwidth and 500 build minutes per workspace/month. At limits, services/builds can be suspended if no payment method is present; overages may be billed if one is present. Never use Render's 30-day Free Postgres for important data; this application uses Supabase instead. Follow Render's [Next.js web-service guide](https://render.com/docs/deploy-nextjs-app) and recheck current limits before any demo.

## Backup and recovery

- Install PostgreSQL client tools (`pg_dump` and `pg_restore`).
- Set `COACHDESK_DATABASE_URL` in the current PowerShell session and run `scripts/backup.ps1`. It produces a custom-format database dump and SHA-256 checksum.
- Store backups and checksums in an encrypted, access-restricted location with a retention schedule.
- Restore only into an empty non-production staging/recovery database using `scripts/restore-to-empty.ps1`; it checks the checksum, runs in a single transaction, and does not drop existing objects.
- Supabase Free does not provide automatic downloadable backups. A local `pg_dump` copy is zero-cost but is not off-site protection; keep the local device secured and arrange a separately approved free destination only if its terms and limits fit. Schedule backups with Windows Task Scheduler only after securely provisioning credentials.
- Test restoration before launch. This workspace has not accessed credentials, run a backup, or verified a restore.

## External launch checklist

- Add the environment variables and Auth redirect URLs in Supabase and hosting.
- Apply/review migrations and confirm RLS using separate tenant accounts.
- Enable and verify `pg_cron`.
- Verify real UPI recipient/QR; approve no payment without bank confirmation.
- Finalize operator identity, contact, privacy, retention and refund/legal notices.
- Configure and verify backup recovery, monitoring, domain and production deployment.

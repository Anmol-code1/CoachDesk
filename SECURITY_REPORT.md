# Security Report

## Local hardening completed
- `npm audit` reports zero known dependency vulnerabilities; Next.js remains on the compatible 15.5 line and PostCSS is pinned through an override to the patched 8.5.34 release.
- No service-role key, database password or admin password is stored in the repository. When Supabase environment variables are absent, the client fallback points only to loopback.
- `scripts/configure-local-env.ps1` masks browser-key input, accepts only the new publishable key or a legacy JWT with `anon` role, and rejects Supabase secret/service-role keys. `.env.local` is ignored.
- Tenant writes and financial actions continue to require authenticated centre membership and existing RLS/RPC checks.
- Migration 007 keeps change history read-only to authenticated centre members; its trigger writes are server-side.
- Teacher removal/listing are authenticated RPCs scoped to the current centre; removal changes membership only and leaves the Auth account intact.
- The private monthly invoice job is not executable by `anon` or `authenticated`; the existing unique centre/student/month constraint prevents duplicate invoices.
- Logo objects are public-read by design; insert/update/delete policies require a writable centre-admin membership, images are limited to PNG/JPEG and 250 KB, and browser validation checks file signatures.
- UPI remains manual: UTR submissions are not treated as verified payment and approval still requires owner verification of actual bank credit.
- Next.js sends baseline `nosniff`, frame-denial, referrer and permissions headers.

## Automated coverage added
- Vitest validates CSV quoting, import mapping, invalid dates/amounts, ambiguous batches, row limit, sample-row protection and generated XLSX parsing.
- `supabase/tests/security.test.sql` checks RLS/grants, logo bucket policy, protected RPC grants and invoice uniqueness.
- Final local checks passed: typecheck, lint, 7 Vitest tests, production build, and `npm audit` (zero known vulnerabilities).

## Supabase Free development database verification
- Applied the reviewed migrations to the fresh `coachdesk-dev` project; the pre-existing Supabase project was not modified.
- Verified RLS is enabled on every application table, including private billing/admin tables.
- Enabled pgTAP and ran `supabase/tests/security.test.sql` in the SQL Editor. The final assertion returned `ok 13`, and a separate read-only query returned `true` for each of the 13 RLS/grant/RPC/storage/duplicate-invoice checks.
- Installed the `coachdesk-monthly-invoices` cron schedule and confirmed it is active; a scheduled run and runtime duplicate behavior remain unverified.
- `npm run test:security` remains unavailable locally because Supabase CLI, Docker and PostgreSQL client tools are absent.
- Before launch, test cross-tenant behavior, storage path manipulation, direct writes, teacher revocation, expired/suspended plans, concurrent approvals and invoice generation using disposable accounts.
- The owner Auth record is confirmed and mapped as a platform admin. The Supabase dashboard records a recent sign-in, but the automated localhost app tab has no session; its `/admin` API request returned 401, as required for an unauthenticated request. Authenticated application testing remains pending a local app session.
- Verify the supplied QR's recipient and payee before accepting money.
- Configure and perform a credentialed backup/restore test; do not restore over a non-empty or production database.

## Operational cautions
- `004-manual.sql` drops legacy gateway tables; it was applied only to the fresh development project. Do not apply it to a database with live payment data without an approved migration/backup plan.
- Migration 007 fails rather than silently making an incompatible pre-existing `centre-logos` bucket public.
- Public logo URLs should contain only public branding, never private documents.
- Search/filter/pagination operate on loaded rows; history is capped at the latest 1,000 records in the current client.
- Supabase Free can pause low-activity projects and does not provide automatic downloadable backups. Render Free is for demos/prototypes, not production.
- Supabase's current Terms include an internal-business-use limitation; commercial customer-facing SaaS use needs terms/legal clarification before launch.
- Legal pages remain drafts. No public deployment or production database change was performed.

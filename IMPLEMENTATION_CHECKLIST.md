# Implementation Checklist

## Completed locally
- [x] CSV and XLSX student import, field/batch validation, 500-row and 5-MB limits, and guarded sample templates
- [x] Centre logo upload using a size/type-limited public bucket with centre-admin write policies
- [x] Centre logo and contact branding on fee receipt PDFs
- [x] Search, filters and pagination for student, batch, payment and change-history tables
- [x] Student and batch history table, RLS policy, and change-capture triggers
- [x] Idempotent current-month invoice batch function plus `pg_cron` schedule script
- [x] Approved subscription payment PDF receipts
- [x] Dashboard collection charts based on actual payment rows
- [x] Authenticated teacher listing and centre-scoped access revocation
- [x] Responsive navigation, forms, charts and data tables
- [x] Next.js security headers and patched PostCSS dependency override
- [x] PostgreSQL backup and non-destructive empty-target recovery scripts
- [x] Masked local Supabase config helper that rejects secret/service-role keys
- [x] Render Free demo Blueprint prepared without deployment or embedded credentials
- [x] CSV/XLSX unit tests and database security test SQL authored
- [x] Required reports and deployment documentation updated

## Supabase Free development project
- [x] Created a separate Free `coachdesk-dev` project; the pre-existing project was left untouched.
- [x] Applied `schema.sql`, `rls-policies.sql`, and migrations `003` through `007` in order to the fresh project.
- [x] Confirmed RLS is enabled on all 16 application tables, including the private billing/admin tables.
- [x] Installed pgTAP and ran the database security suite; all 13 catalog/privilege assertions returned true.
- [x] Scheduled `coachdesk-monthly-invoices` for 00:00 UTC on the first day of each month; the job is active.

## Requires operator access or later live verification
- [x] Configure `.env.local` with the project URL and browser-safe publishable key; restart the dev server. The local `.env.local` file is ignored and its value is not recorded here.
- [x] Create the owner Auth record and add its UUID to `private.platform_admins`.
- [x] Confirm the owner Auth account. Supabase now shows a confirmed account and recent sign-in.
- [ ] Establish the owner session in the local CoachDesk app. The automated localhost tab remains unauthenticated; its `/admin` API request correctly returns 401.
- [ ] Confirm the UPI ID and payee shown with the supplied QR before saving billing settings; test only with a dummy UTR and never approve an unpaid record.
- [ ] Use disposable accounts and dummy records to test authenticated flows, UTR approval/rejection, subscription activation and tenant isolation.
- [ ] Verify first scheduled invoice execution and duplicate prevention with disposable test data.
- [ ] Configure and test credentialed backups/restores and production monitoring.
- [ ] Finalize legal/operator details and production hosting/domain
- [ ] Obtain explicit approval before public deployment

## Validation outcome
- [x] Typecheck, lint, unit tests (7), dependency audit (0 vulnerabilities), production build, and PowerShell syntax checks passed.
- [x] Database migrations, RLS status, active cron schedule, and 13 database security assertions verified through the Supabase SQL Editor.
- [x] Local Supabase configuration is present; `http://localhost:3000/` and `/admin` both returned HTTP 200.
- [ ] Authenticated feature/E2E flows remain blocked until a local app session is established. Credentialed backup/restore also remains pending PostgreSQL client tools.

Search/filter/pagination currently operate on rows loaded by the app; history loads at most the latest 1,000 records. Supabase Free can pause low-activity projects and has no automatic downloadable backups. Render Free is prepared for a later demo only, not production.

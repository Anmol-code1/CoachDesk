# Test Report

## Final local validation
- `npm run typecheck` — passed.
- `npm run lint` — passed.
- `npm test` — passed: 1 test file, 7 tests.
- `npm audit` — passed: zero known vulnerabilities.
- `npm run build` — passed on Next.js 15.5.29; optimized production build generated all routes.
- PowerShell parser — passed for `scripts/backup.ps1`, `scripts/restore-to-empty.ps1` and `scripts/configure-local-env.ps1`.

## Supabase Free development database
- Applied `schema.sql`, `rls-policies.sql`, and migrations `003-core.sql` through `007-operations-and-history.sql` in order to the fresh `coachdesk-dev` project; each migration succeeded.
- Confirmed RLS is enabled on all 16 application tables and the named monthly invoice cron job is active at `0 0 1 * *` (00:00 UTC on day 1).
- Enabled pgTAP and ran `supabase/tests/security.test.sql` through the SQL Editor. Its final assertion returned `ok 13`; a separate read-only query verified all 13 security catalog/privilege conditions as `true`.
- `npm run test:security` still cannot run locally because the Supabase CLI is unavailable; Docker and PostgreSQL client tools are also absent.
- The owner Auth record is confirmed and mapped as a platform admin; the Supabase dashboard records a recent sign-in. The automated localhost app tab is still unauthenticated, so authenticated feature tests remain pending.
- No disposable Auth users/tenants, centre/student records, real UPI verification, scheduled invoice execution, concurrent payment test, or credentialed backup/restore have been performed yet.

## Local Supabase connection
- `.env.local` is present locally with the development project URL and browser-safe publishable key; its contents are not included in this report.
- `http://localhost:3000/` and `/admin` both returned HTTP 200 after the server restart.
- An anonymous REST request reached the configured database and was denied access to `centres` with PostgreSQL `42501`, as expected without an authenticated user.
- The unauthenticated `/admin` page showed its owner-only gate and returned 401 for its protected API request.

## Not run
- Browser/E2E tests and browser PDF rendering.
- Live Supabase/Auth/UPI verification or production deployment.

## Coverage and limits
- The Vitest suite exercises CSV/XLSX parsing, validation, row limits and sample-template protections.
- Database security assertions are authored in `supabase/tests/security.test.sql`, but require a local migrated Supabase database.
- Table search, filtering and pagination run over rows loaded by the app; change history currently loads the latest 1,000 records.
- No production database, real payment, backup destination or deployment was accessed. The existing Supabase project was left untouched.
- Authenticated application workflows remain untested until the owner establishes a session in the local app.

# CoachDesk Audit Report

## Audit status
This report describes the source snapshot and local validation performed on 2026-12-08. No live Supabase project, real credentials, or end-to-end deployment were available.

## Working in source
- Next.js App Router client application
- Supabase authentication and tenant membership lookup
- Trial and active-centre write gating
- Centre, student, batch, attendance, test and fee MVP screens
- Integer-paise fee storage in SQL
- Transactional invoice generation and fee collection RPCs
- Manual UPI payment submission and atomic Super Admin review RPC
- 14-day trial and 30-day manual subscription renewal
- PDF fee receipt rendering
- CSV student export and wa.me reminders
- Password reset route and legal draft pages
- Super Admin centre/payment actions
- Support ticket tables and RPC workflows

## Broken or incomplete
- Live Supabase integration not verified.
- CSV Excel import not implemented.
- Logo upload/storage policies not implemented.
- Full pagination and server-side search not implemented.
- Batch/student transfer history and archive history are incomplete.
- Automatic monthly invoice scheduling is not configured.
- Subscription receipt PDF is not implemented.
- Revenue chart and dashboard monthly chart are not implemented.
- Marketing landing page is still authentication-focused.
- No automated database or browser test suite is included.
- Admin manual trial/subscription pricing actions are limited.
- Support tickets require migration 006.

## Security issues found and addressed
- Build now has corrected async RPC typing.
- Super Admin actions remain server-side RPC protected.
- UTR values are normalized and duplicate submissions are rejected at migration level.
- Tenant write RPCs derive centre membership from auth.uid().
- Migration 006 adds support ticket RLS and tenant isolation.
- Legacy SQL should be reviewed before applying to an existing database.

## Security issues requiring live verification
- Supabase email confirmation and redirect allowlists
- RLS direct-table cross-tenant attempts
- Storage bucket policies
- Auth rate limiting and leaked secret scanning
- Super Admin account provisioning
- Concurrent payment approval
- Suspended and expired write restrictions

## Database issues
- Apply migrations only once and in README order.
- Migration 006 must be validated against a real PostgreSQL/Supabase instance.
- Existing 004 migration removes legacy gateway tables and must not run against live paid records.
- Test marks remain numeric and nullable status handling needs trigger validation review.
- Composite foreign keys provide tenant isolation for core records.

## Checklist
- [x] Build and TypeScript validation
- [x] Manual UTR workflow in source
- [x] Support migration
- [ ] Live RLS testing
- [ ] Live integration testing
- [ ] External Supabase configuration
- [ ] Commercial deployment approval

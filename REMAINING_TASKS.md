# Remaining Tasks

Requested application features, local validation, the masked local-configuration helper, and a Render Free demo Blueprint are prepared. A separate Supabase Free `coachdesk-dev` project is now provisioned; the existing project was not changed. All reviewed migrations have been applied to the fresh development project, RLS is enabled on all application tables, the monthly invoice job is active, and all 13 database security assertions returned true. Remaining work:

1. Establish the confirmed owner account's session in the local CoachDesk app. Supabase confirms the Auth account, but the automated localhost tab remains unauthenticated and `/admin` correctly denies its API request. Enter the password only in the local app; never send it or a verification code in chat.
2. After local sign-in, use disposable accounts and dummy centre/student/fee records to test authenticated app flows, UTR approval/rejection, subscription activation and tenant isolation. Do not use real student/payment data.
3. Verify the UPI ID and payee shown with `public/QR.jpeg` before saving billing settings; test only with a dummy UTR and never approve an unpaid record.
4. Verify monthly invoice generation and duplicate prevention with disposable data. The scheduled job is active, but its first scheduled execution has not yet been verified.
5. Install PostgreSQL client tools, run a credentialed local backup, and test recovery only against an empty non-production database.
6. Finalize operator identity/contact and legal details before any commercial use; review Supabase Free terms and limits.
7. Obtain explicit owner approval before connecting GitHub to Render or any public demo deployment.

Known data-volume limit: search, filters and pagination run over rows loaded by the app, and history currently loads the latest 1,000 records. Supabase Free may pause low-activity projects and has no automatic downloadable backups; Render Free is only a demo option and must not be used for production.

No production data, real payment, backup or deployment was accessed or changed. The owner Auth record exists, but no disposable centre/student/payment test data or real customer data has been created.

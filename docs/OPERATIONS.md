# Shop operations and recovery

## Opening checklist
- Register and confirm the owner's real email, then explicitly grant that account the administrator role. New registrations never become administrators.
- Upload the actual payment QR under Store Settings. Do not use test or generic QR codes.
- Replace or approve sample catalogue prices/descriptions/images and set physical stock. Current sample stock is zero.
- Confirm shipping fees, allowed PIN codes, delivery estimates, return terms and policy text.
- Tax is off until explicitly configured. No GST registration or GSTIN is assumed. Current invoices download as text, not a GST-compliant PDF.
- Complete a real checkout/payment verification/refund acceptance test before opening. No real money movement is automated.
- Email/SMS marketing and order delivery are not configured; notification records are not proof of delivery.

## Backups
Lovable Cloud documents one daily database snapshot with roughly 14 days retention. The snapshot inventory was not inspected for this project. Open More → Database → Manage → Backups and check UTC timestamps. Daily snapshots cover schema/data, not storage files; arbitrary point-in-time recovery is unavailable.

Before an in-place restore, export the current database: More → Database → Manage → Settings → Export data → Database → Export → Start export. Export includes database and account password hashes, but excludes storage files, secrets, email provider settings and function code. Limits: database up to 15 GB, export up to 5 GB, one export per 24 hours; backend must be running. Download bucket files separately through More → Storage.

Restore loses all writes after the snapshot, reverts schema too, and makes the database unavailable for several minutes. It is permanent. Backups restore the same project only. For an isolated drill, restore an export to a separately owned database, reconfigure auth providers and keys, then verify sign-in, images, catalogue, order access and inventory. Do not test restores on production. After any restore, apply additive migrations for code/schema mismatches and re-test commerce flows.

## Code and environment recovery
Save code through Git sync in Project Settings → Git. The connection must be configured by the project owner; its status was not verified. Never commit .env or private keys. Lovable Cloud private service credentials cannot be downloaded for external hosting.

The browser uses VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY; server handlers use SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY plus the managed privileged client. External hosting needs its own securely managed backend and secrets, storage and sign-in configuration. This is TanStack Start SSR: deploying only static HTML is insufficient. Use a Worker-compatible TanStack build, bundle dependencies and preserve CSRF and bearer middleware. Do not assume Cloudflare Pages static fallback provides server functions. External deployment has not been tested.

App code/server handlers become live only on Publish; schema changes apply immediately. A code rollback alone does not roll back database changes. Preserve migrations and compatibility. Recover by pairing the intended code revision with its compatible schema, testing, then publishing. No deployment or restore was performed.

## Reservations and payments
Unpaid reservations expire after 24 hours. Cleanup currently runs during checkout; a periodic scheduler is not configured. Manual references remain pending until an administrator checks the actual received transaction. Cancellation restores reserved or consumed stock once through locked order transitions; it does not issue a refund. Returns/refunds are separately recorded and capped against verified payment under a payment lock.

## Remaining verification
Signed-in product save, address creation/removal and sign-out access protection were verified in the UI. Unit safety tests cover payment-dependent fulfilment, verified revenue and validation. Real checkout/payment/refund, courier integration, tax compliance, large catalogue/order history, sustained load and deployment recovery are not yet verified. Never infer high-traffic readiness from public page response tests.

## Scope limitations
This is a foundation milestone, not full Part 2 acceptance. Guest returns currently require sign-in; catalogue facet/stock-only filtering and variation attributes require further hardening at scale. Some administration uses generic editors/prompts. No email delivery, periodic cleanup, production load qualification or external hosting deployment has been performed. Permanent administrator identity and actual payment QR remain pending.

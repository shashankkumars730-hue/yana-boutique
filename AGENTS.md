<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Architecture
- All catalogue reads go through the async repository and commerce server functions; sample media is isolated from catalogue data. Why: pages never depend on a seed data source.
- Commerce handlers use validated server functions and authenticated RLS clients; privileged guest operations verify private token hashes. Why: browser input never grants order access or administrator privileges.
- Cart/wishlist browser storage is a cache only; payable totals are always recalculated server-side. Why: never trust browser totals.
- Categories are a tree rendered via the `/category/$` splat route. Why: unlimited nesting without code changes.
- Store settings are persisted in Lovable Cloud and merged with safe defaults; shop images are private with scoped temporary links. Why: workspace storage policy and partial settings must not break the storefront.
- Owner-supplied payment QR images use Lovable Assets with their pointer retained in source and their URL in persisted payment settings; checkout reads reactive settings. Why: preserve the exact image and show configuration changes without stale mutable defaults.

- Checkout, coupon usage, stock locking, product saves and refund caps execute transactionally in database functions. Why: concurrent requests must not oversell or exceed payment amounts.

- Administrator category selectors paginate all categories, including disabled rows. Why: editing must not lose category choices outside the first page.
- Administration renders only after a successful server-authorized read and scopes its query cache to the signed-in user. Why: loading and account changes must not expose administrator controls or another account's cached data.

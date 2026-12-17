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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Architecture
- Keep this single-page site at `src/routes/index.tsx` using TanStack Start and React; styling uses Tailwind v4 and semantic tokens in `src/styles.css` to maintain a lightweight, consistent presentation.
- Store all site assets in `public/`, including the original logo, favicon, and fonts, as requested for direct static serving.
- Serve `public/site.css` compiled from `src/styles.css` with `bun run styles`; regenerate after styling changes and before builds to avoid development-only stylesheet URLs in the preview.
- Disable prerendering for standard Node.js and Lovable deployments to avoid build-time local-server crawling; only `bun run build:hostinger` opts into homepage prerendering and exports static files to `dist` for shared hosting.

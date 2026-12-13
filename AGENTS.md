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

## Project rules
- The site is a single scrolling page in `src/routes/index.tsx` (mission, gallery, ways to get one); site name, contact address and section content are constants/arrays at the top of that file. Why: one place to swap in the owner's real details.
- Dark sections use the `ink`, `ink-foreground`, `ink-muted` and `ember` tokens from `src/styles.css`, headings use `font-display`. Why: keeps colour and type out of components.
- Photos are bundled files in `src/assets` imported by path, not Lovable CDN `.asset.json` pointers. Why: CDN asset URLs only resolve on Lovable hosting and 404 on GitHub Pages.
- `/` is prerendered (`pages` + `prerender` in `vite.config.ts`) and `.github/workflows/github-pages.yml` publishes the static build output (`.output/public` on GitHub, `dist/client` in Lovable) to GitHub Pages; keep the site free of server functions and server routes. Why: GitHub Pages serves static files only.

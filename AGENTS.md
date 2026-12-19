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

- One-off jobs that copy external files into Cloudflare R2 live in `scripts/r2-migration/` with their own `package.json`, and run only from GitHub Actions workflows in `.github/workflows/`. Why: keeps the upload library out of the app bundle and the R2 secret out of the app.
- Each migration reads a committed list in `scripts/r2-migration/manifests/<name>.json` (exact keys, a list of addresses, or a folder of a GitHub repository pinned to a commit) instead of scraping the live site at run time. Why: the live site's hashed file names change on every deploy.
- `migrate-images.mjs` is the only upload script and `.github/workflows/migrate-images.yml` runs every list as its own parallel job; add a new batch as a manifest plus a matrix row, not a new script. Why: one resumable code path for every batch.
- Song audio (a manifest with `"kind": "audio"`) uses the same script but its own workflow, `.github/workflows/migrate-songs.yml`, with a song-count and a size limit, into its own bucket. Why: audio is hundreds of GB and must never start as part of the image run.
- An image or song known only by its address is stored under `keyPrefix + first 20 hex of sha1(address) + extension` (`keyForUrl`). Why: the site can compute the R2 address without a lookup table.
- Library documents (a manifest with `"kind": "document"`) use the same script but their own workflow, `.github/workflows/migrate-documents.yml`, into their own bucket. Their key is `keyForUrl(prefix, address, "document")`: the extension comes from the address alone (end of the path, else the first query value ending in a document extension, else none), never from the downloaded file. Why: the site must be able to compute the key from the catalogue address.
- Addresses that open a viewer page (Google Drive, Google Docs) are rewritten only for the download, in `downloadAddress`; the key always comes from the catalogue address. Why: keys must not change when a download route does.
- The R2 secret access key is only ever read from the `R2_SECRET_ACCESS_KEY` GitHub secret; never write it into a file.
- `migrate-documents.yml` takes the list as its `list` input: `documents` (other hosts) or `github-documents` (the raw GitHub addresses of the site's repository catalogue, taken from the catalogue files, not from the repositories' trees). Why: only an address the site lists has a key the site can compute.
- `migrate-documents.yml` defaults to the whole list with a per-run GB limit (`max_gb`, shared evenly by the shards), so the library is copied in several short runs started by hand. Why: one long, heavy run got a GitHub account suspended.
- Library document links use `/api/public/document?source=...`; the public redirect accepts only catalogue source hosts, computes the same R2 key as the migration, and silently falls back to the original source. Why: Cloudflare stays primary without arbitrary redirects or user-facing fallback errors.
- Integrated PDF covers use `generate-pdf-thumbnails.mjs` and `generate-pdf-thumbnails.yml`, read PDFs from `fresh-documents`, and write `thumbs/<same 20-character source hash>.webp` to `thumbnails`; the committed manifest comes only from the live catalogue's integrated-document records. Why: transformation is separate from file copying, while the site can compute every cover key and retain its file-type icon when no cover exists.
- Dashboard uploads go from the browser straight to R2 with a short-lived presigned PUT made in `src/lib/uploads.server.ts` (aws4fetch, `R2_ACCESS_KEY_ID`/`R2_SECRET_ACCESS_KEY` project secrets); file bytes never pass through the app server. Why: large files would exceed the server's memory and time limits.
- An uploaded document's key is `docs/` + first 20 hex of `sha1("upload:" + row id)` + extension, and `uploaded_documents` rows are written only by server functions with the admin client after a `has_role` check. Why: same key shape as migrated files, and nobody can claim a file they did not send.
- Sign-in is Lovable Cloud (Google, Lovable); roles live in `user_roles` (`admin`, `uploader`), the first account becomes `admin`, and protected pages sit under `src/routes/_authenticated/`.

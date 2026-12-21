# Document migration roadmap

- [x] Confirm the document manifests, source hosts, and R2 key rules.
- [x] Add one shared document link resolver with Cloudflare-first delivery and silent source fallback.
- [x] Make `/index` open the library instead of showing a 404.
- [x] Test exact R2 keys, allowed sources, fallback behavior, and the preview flow.
- [x] Inspect the static GitHub Pages catalogue and add a catalogue-only Cloudflare link updater with silent source fallback.
- [x] Verify the updater against a temporary copy of the live catalogue; leave the static page layouts unchanged.
- [ ] Push the tested catalogue patch to `Fresh-Teacher/fresh-teacher.github.io`. Blocked: this project is connected to `keamahug-lab/fresh-teacher-hub`, not the live-site repository.

## PDF document covers

- [x] Extract the current integrated catalogue and identify PDFs without pre-baked covers.
- [ ] Add the committed class manifest, resumable renderer, and eight-runner workflow.
- [ ] Test exact keys, class filtering, real PDF rendering, and visual cover quality.
- [ ] Extend the live-site patch with Cloudflare covers and silent file-type icon fallback.
- [ ] Run P.7 first, then S.4 and S.6; remaining classes can follow in grouped batches.

## Upload dashboard

- [x] Accounts, roles (owner approves uploaders) and uploaded-document records.
- [x] Sign-in page, dashboard with direct-to-Cloudflare upload, owner's accounts page.
- [ ] Add the Cloudflare keys (`R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`) as project secrets. Waiting on the user.
- [ ] Allow PUT from the app's addresses in the `fresh-documents` bucket's CORS settings. Waiting on the user.
- [ ] Try one real upload after the two steps above.

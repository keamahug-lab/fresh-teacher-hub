# Document migration roadmap

- [x] Confirm the document manifests, source hosts, and R2 key rules.
- [x] Add one shared document link resolver with Cloudflare-first delivery and silent source fallback.
- [x] Make `/index` open the library instead of showing a 404.
- [x] Test exact R2 keys, allowed sources, fallback behavior, and the preview flow.
- [x] Inspect the static GitHub Pages catalogue and add a catalogue-only Cloudflare link updater with silent source fallback.
- [x] Verify the updater against a temporary copy of the live catalogue; leave the static page layouts unchanged.
- [ ] Push the tested ten-file catalogue patch to `Fresh-Teacher/fresh-teacher.github.io`. Blocked: this project is connected to `keamahug-lab/fresh-teacher-hub`, not the live-site repository.

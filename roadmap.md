# Document migration roadmap

- [x] Confirm the document manifests, source hosts, and R2 key rules.
- [ ] Add one shared document link resolver with Cloudflare-first delivery and silent source fallback.
- [ ] Make `/index` open the library instead of showing a 404.
- [ ] Test exact R2 keys, allowed sources, fallback behavior, and the preview flow.
- [ ] Inspect the static GitHub Pages catalogue and add a catalogue-only Cloudflare link updater with silent source fallback.
- [ ] Verify the updater against a temporary copy of the live catalogue; leave the static page layouts unchanged.

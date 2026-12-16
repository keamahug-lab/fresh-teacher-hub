# Live catalogue Cloudflare links

`fresh-teacher.github.io.patch` updates only document delivery in the existing
`Fresh-Teacher/fresh-teacher.github.io` catalogue. It leaves page layouts,
catalogue records, document names, and sharing links unchanged.

The catalogue computes the same deterministic R2 keys as the document upload
workflow. Viewers, generated PDF thumbnails, file-size checks, and downloads use
Cloudflare first. Missing or unavailable objects silently use the original
catalogue source. Google Drive viewer links use their original extensionless
migration key.

The patch was produced directly from the live repository's `main` branch on
2026-12-16. Its resulting files pass TypeScript checking and 164 focused
catalogue tests. The platform did not permit a separate patch-application check.

## Apply

From the root of a clean `Fresh-Teacher/fresh-teacher.github.io` checkout:

```sh
git apply --check /path/to/fresh-teacher.github.io.patch
git apply /path/to/fresh-teacher.github.io.patch
bun install --frozen-lockfile
bun run test -- src/test/cloudflare-documents.test.ts src/test/file-download.test.ts src/test/test-document-proxy.test.ts src/test/document-discovery.test.ts src/test/sharebility-integration.test.ts src/test/document-page-layout.test.tsx src/test/document-gallery-view.test.tsx src/test/pdf-thumbs.test.ts src/test/gallery-size-loading.test.tsx
```

Review and push the resulting ten-file change through the live repository's
normal GitHub workflow. This Lovable project cannot push to that separate
repository while it remains connected to `keamahug-lab/fresh-teacher-hub`.

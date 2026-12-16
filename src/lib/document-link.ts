const DOCUMENT_SOURCE_HOSTS = new Set([
  "api.tutorview.net",
  "docs.google.com",
  "drive.google.com",
  "drive.usercontent.google.com",
  "exoticnotes.com",
  "raw.githubusercontent.com",
  "sharebility.b-cdn.net",
  "sharebility.net",
  "teacher.ac",
  "www.asbatdigitallibrary.org",
  "www.mukalele.net",
]);

/**
 * Catalogue documents may fall back only to a host that supplied the migration manifests.
 * This also prevents the public redirect from becoming an arbitrary open redirect.
 */
export function isAllowedDocumentSource(source: string): boolean {
  try {
    const url = new URL(source);
    if (
      url.protocol !== "https:" ||
      url.username ||
      url.password ||
      url.port ||
      !DOCUMENT_SOURCE_HOSTS.has(url.hostname.toLowerCase())
    ) {
      return false;
    }

    // The GitHub manifest contains only Fresh-Teacher repository documents.
    return (
      url.hostname !== "raw.githubusercontent.com" || url.pathname.startsWith("/Fresh-Teacher/")
    );
  } catch {
    return false;
  }
}

/** A stable app link; the server chooses Cloudflare or the original source on each request. */
export function documentHref(source: string): string {
  return `/api/public/document?source=${encodeURIComponent(source)}`;
}

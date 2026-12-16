import { createHash } from "node:crypto";
import path from "node:path";

const DOCUMENT_EXTENSIONS = new Set([
  ".pdf",
  ".doc",
  ".docx",
  ".ppt",
  ".pptx",
  ".xls",
  ".xlsx",
  ".rtf",
  ".zip",
  ".rar",
]);

export const DOCUMENTS_PUBLIC_BASE_URL = "https://pub-4ab2914c29a241a28534647438d7d180.r2.dev";

/** Must stay identical to keyForUrl(..., "document") in the R2 migration script. */
export function documentKeyForUrl(source: string): string {
  let extension = "";

  try {
    const url = new URL(source);
    extension = path.extname(url.pathname).toLowerCase();
    if (!DOCUMENT_EXTENSIONS.has(extension)) {
      extension =
        [...url.searchParams.values()]
          .map((value) => path.extname(value).toLowerCase())
          .find((valueExtension) => DOCUMENT_EXTENSIONS.has(valueExtension)) ?? "";
    }
  } catch {
    // Validation rejects the source before a redirect; an invalid input simply has no extension.
  }

  const hash = createHash("sha1").update(source).digest("hex").slice(0, 20);
  return `docs/${hash}${extension}`;
}

export function cloudflareDocumentUrl(source: string): string {
  return `${DOCUMENTS_PUBLIC_BASE_URL}/${documentKeyForUrl(source)}`;
}

/**
 * Cloudflare is primary. A missing object or a transient storage error silently uses the
 * catalogue's original address, so a document already available elsewhere remains reachable.
 */
export async function resolveDocumentLocation(
  source: string,
  fetcher: typeof fetch = fetch,
): Promise<string> {
  const cloudflareUrl = cloudflareDocumentUrl(source);

  try {
    const response = await fetcher(cloudflareUrl, {
      method: "HEAD",
      redirect: "follow",
      signal: AbortSignal.timeout(8_000),
    });
    if (response.ok) return cloudflareUrl;
  } catch {
    // The original public catalogue address below is the intentional silent fallback.
  }

  return source;
}

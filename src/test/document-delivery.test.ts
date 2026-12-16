import { describe, expect, it, vi } from "vitest";

import { documentHref, isAllowedDocumentSource } from "@/lib/document-link";
import {
  cloudflareDocumentUrl,
  documentKeyForUrl,
  resolveDocumentLocation,
} from "@/lib/document-redirect";

const githubSource =
  "https://raw.githubusercontent.com/Fresh-Teacher/p7-science-past-papers/HEAD/BUKOMANSIMBI%20MOCK%20SCI.pdf";
const asbatSource =
  "https://www.asbatdigitallibrary.org/api/cloudflare/view?key=43ff3711-4b24-4380-a735-008d3d6bee5f-UCE-MATH-WAKISSHA-MOCK-2026.pdf";
const driveSource = "https://drive.google.com/file/d/1ABC/view?usp=sharing";

describe("Cloudflare document delivery", () => {
  it("uses the exact uploaded key for a GitHub PDF", () => {
    expect(documentKeyForUrl(githubSource)).toBe("docs/00006a9c480bbb306a77.pdf");
  });

  it("reads an ASBAT document extension from the key query value", () => {
    expect(documentKeyForUrl(asbatSource)).toBe("docs/00000f6b852248c19d29.pdf");
  });

  it("keeps a Google Drive key extensionless, matching the migration", () => {
    expect(documentKeyForUrl(driveSource)).toBe("docs/4fa517196bfdca2ba79d");
  });

  it("builds one stable app link with the original address encoded", () => {
    expect(documentHref(githubSource)).toBe(
      `/api/public/document?source=${encodeURIComponent(githubSource)}`,
    );
  });

  it("accepts catalogue sources but rejects unrelated hosts and repositories", () => {
    expect(isAllowedDocumentSource(githubSource)).toBe(true);
    expect(isAllowedDocumentSource(driveSource)).toBe(true);
    expect(isAllowedDocumentSource("https://example.com/file.pdf")).toBe(false);
    expect(isAllowedDocumentSource("https://raw.githubusercontent.com/Other/repo/file.pdf")).toBe(
      false,
    );
    expect(isAllowedDocumentSource("http://raw.githubusercontent.com/Fresh-Teacher/p7/a.pdf")).toBe(
      false,
    );
  });

  it("redirects to Cloudflare when the uploaded document exists", async () => {
    const fetcher = vi.fn(async () => new Response(null, { status: 200 }));

    await expect(
      resolveDocumentLocation(githubSource, fetcher as unknown as typeof fetch),
    ).resolves.toBe(cloudflareDocumentUrl(githubSource));
    expect(fetcher).toHaveBeenCalledWith(
      cloudflareDocumentUrl(githubSource),
      expect.objectContaining({ method: "HEAD" }),
    );
  });

  it("silently falls back when Cloudflare does not have the document", async () => {
    const fetcher = vi.fn(async () => new Response(null, { status: 404 }));

    await expect(
      resolveDocumentLocation(githubSource, fetcher as unknown as typeof fetch),
    ).resolves.toBe(githubSource);
  });

  it("silently falls back when the storage check cannot complete", async () => {
    const fetcher = vi.fn(async () => {
      throw new Error("storage unavailable");
    });

    await expect(
      resolveDocumentLocation(githubSource, fetcher as unknown as typeof fetch),
    ).resolves.toBe(githubSource);
  });
});

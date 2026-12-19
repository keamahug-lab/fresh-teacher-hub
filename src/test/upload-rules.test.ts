import { describe, expect, it } from "vitest";

import { MAX_UPLOAD_BYTES, uploadExtension, uploadRequestSchema } from "@/lib/upload-rules";
import { uploadStorageKey } from "@/lib/uploads.server";

const valid = {
  title: "P7 Science Mock 2026",
  classLevel: "Primary Seven",
  subject: "Science",
  description: "",
  fileName: "P7 Science Mock.PDF",
  sizeBytes: 1024,
};

describe("document upload rules", () => {
  it("accepts documents and ignores the case of the extension", () => {
    expect(uploadExtension("P7 Science Mock.PDF")).toBe(".pdf");
    expect(uploadExtension("notes.docx")).toBe(".docx");
    expect(uploadRequestSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects files that are not documents", () => {
    expect(uploadExtension("virus.exe")).toBeNull();
    expect(uploadExtension("page.html")).toBeNull();
    expect(uploadExtension("no-extension")).toBeNull();
    expect(uploadRequestSchema.safeParse({ ...valid, fileName: "movie.mp4" }).success).toBe(false);
  });

  it("rejects files larger than 100 MB", () => {
    expect(MAX_UPLOAD_BYTES).toBe(100 * 1024 * 1024);
    expect(uploadRequestSchema.safeParse({ ...valid, sizeBytes: MAX_UPLOAD_BYTES }).success).toBe(true);
    expect(uploadRequestSchema.safeParse({ ...valid, sizeBytes: MAX_UPLOAD_BYTES + 1 }).success).toBe(false);
  });

  it("rejects a class that is not in the library", () => {
    expect(uploadRequestSchema.safeParse({ ...valid, classLevel: "Primary Nine" }).success).toBe(false);
  });

  it("stores uploads under docs/ with a 20-character name like migrated documents", () => {
    const key = uploadStorageKey("3f0c1c1e-0000-4000-8000-000000000001", ".pdf");
    expect(key).toMatch(/^docs\/[0-9a-f]{20}\.pdf$/);
    expect(uploadStorageKey("3f0c1c1e-0000-4000-8000-000000000002", ".pdf")).not.toBe(key);
  });
});

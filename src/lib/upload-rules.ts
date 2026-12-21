import { z } from "zod";

/** Rules shared by the upload form and the server; the server is the one that enforces them. */
export const CLASS_LEVELS = [
  "Baby Class",
  "Middle Class",
  "Top Class",
  "Primary One",
  "Primary Two",
  "Primary Three",
  "Primary Four",
  "Primary Five",
  "Primary Six",
  "Primary Seven",
  "Senior One",
  "Senior Two",
  "Senior Three",
  "Senior Four",
  "Senior Five",
  "Senior Six",
  "General",
] as const;

export const UPLOAD_CONTENT_TYPES: Record<string, string> = {
  ".pdf": "application/pdf",
  ".doc": "application/msword",
  ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ".ppt": "application/vnd.ms-powerpoint",
  ".pptx": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  ".xls": "application/vnd.ms-excel",
  ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
};

export const UPLOAD_EXTENSIONS = Object.keys(UPLOAD_CONTENT_TYPES);
export const MAX_UPLOAD_BYTES = 100 * 1024 * 1024;

/** The lower-case extension of an accepted document, or null when the file type is not accepted. */
export function uploadExtension(fileName: string): string | null {
  const dot = fileName.lastIndexOf(".");
  if (dot <= 0) return null;
  const extension = fileName.slice(dot).toLowerCase();
  return extension in UPLOAD_CONTENT_TYPES ? extension : null;
}

export const uploadRequestSchema = z.object({
  title: z.string().trim().min(3).max(200),
  classLevel: z.enum(CLASS_LEVELS),
  subject: z.string().trim().min(2).max(100),
  description: z.string().trim().max(1000),
  fileName: z
    .string()
    .trim()
    .min(1)
    .max(255)
    .refine((name) => uploadExtension(name) !== null, "This file type is not accepted."),
  sizeBytes: z.number().int().positive().max(MAX_UPLOAD_BYTES),
});

export type UploadRequest = z.infer<typeof uploadRequestSchema>;

export function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

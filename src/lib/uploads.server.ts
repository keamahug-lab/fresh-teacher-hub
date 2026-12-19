import { createHash } from "node:crypto";
import { AwsClient } from "aws4fetch";

import { DOCUMENTS_PUBLIC_BASE_URL } from "./document-redirect";

const R2_ACCOUNT_ID = "e4ba93e271c09f884cdba8b98d7e1060";
const R2_BUCKET = "fresh-documents";
const UPLOAD_URL_SECONDS = 900;

/** Same shape as every migrated document: docs/ + first 20 hex of a SHA-1 + extension. */
export function uploadStorageKey(uploadId: string, extension: string): string {
  const hash = createHash("sha1").update(`upload:${uploadId}`).digest("hex").slice(0, 20);
  return `docs/${hash}${extension}`;
}

export function uploadPublicUrl(storageKey: string): string {
  return `${DOCUMENTS_PUBLIC_BASE_URL}/${storageKey}`;
}

function r2Client(): AwsClient | null {
  const accessKeyId = process.env["R2_ACCESS_KEY_ID"];
  const secretAccessKey = process.env["R2_SECRET_ACCESS_KEY"];
  if (!accessKeyId || !secretAccessKey) return null;
  return new AwsClient({ accessKeyId, secretAccessKey, service: "s3", region: "auto" });
}

function objectUrl(storageKey: string): URL {
  return new URL(`https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com/${R2_BUCKET}/${storageKey}`);
}

/** A short-lived address the browser PUTs the file to; null when storage is not connected. */
export async function presignUpload(storageKey: string): Promise<string | null> {
  const client = r2Client();
  if (!client) return null;
  const url = objectUrl(storageKey);
  url.searchParams.set("X-Amz-Expires", String(UPLOAD_URL_SECONDS));
  const signed = await client.sign(new Request(url, { method: "PUT" }), {
    aws: { signQuery: true },
  });
  return signed.url;
}

/** The stored file's size in bytes, or null when it is not in the bucket. */
export async function storedSize(storageKey: string): Promise<number | null> {
  const client = r2Client();
  if (!client) return null;
  const response = await client.fetch(objectUrl(storageKey), { method: "HEAD" });
  if (!response.ok) return null;
  const length = Number(response.headers.get("content-length"));
  return Number.isFinite(length) ? length : null;
}

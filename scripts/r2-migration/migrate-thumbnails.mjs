// Copies every thumbnail listed in thumbnails.json from its current host
// straight into the Cloudflare R2 bucket. Runs in GitHub Actions
// (.github/workflows/migrate-thumbnails.yml); nothing is saved to disk
// except the final report.
//
// Environment:
//   R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET_NAME  (required unless DRY_RUN)
//   R2_PUBLIC_BASE_URL  public address of the bucket, used in the report
//   SECTIONS            comma list of library,radio,tv (default: all)
//   DRY_RUN=true        only check that each source image can be fetched
//   OVERWRITE=true      re-upload files that are already in the bucket
//   CONCURRENCY         parallel transfers (default 8)

import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
const env = process.env;
const DRY_RUN = env.DRY_RUN === "true";
const OVERWRITE = env.OVERWRITE === "true";
const CONCURRENCY = Math.max(1, Number(env.CONCURRENCY) || 8);
const PUBLIC_BASE = (env.R2_PUBLIC_BASE_URL || "").replace(/\/+$/, "");
const SECTIONS = (env.SECTIONS || "library,radio,tv")
  .split(",")
  .map((s) => s.trim().toLowerCase())
  .filter(Boolean);
const MAX_BYTES = 15 * 1024 * 1024;
const ATTEMPTS = 3;
const TIMEOUT_MS = 30_000;

const TYPE_BY_EXT = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".avif": "image/avif",
};

class SourceError extends Error {}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Downloads one image into memory, retrying temporary failures. */
async function fetchImage(item) {
  let lastError;
  for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
    try {
      const res = await fetch(item.source, {
        redirect: "follow",
        signal: AbortSignal.timeout(TIMEOUT_MS),
        headers: {
          "User-Agent": "Mozilla/5.0 (compatible; FreshTeacherR2Migration/1.0)",
          Accept: "image/*,*/*;q=0.8",
        },
      });
      if (!res.ok) {
        lastError = new SourceError(`source answered HTTP ${res.status}`);
        // A missing or forbidden file will not appear on a retry.
        if (res.status < 500 && res.status !== 429 && res.status !== 408) throw lastError;
      } else {
        const body = Buffer.from(await res.arrayBuffer());
        if (body.length === 0) throw new SourceError("source returned an empty file");
        if (body.length > MAX_BYTES) throw new SourceError("file is larger than 15 MB");
        const ext = path.extname(item.key).toLowerCase();
        const header = (res.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
        let contentType = header;
        if (!header.startsWith("image/")) {
          // Some hosts label images as text/plain or octet-stream; a web page is not an image.
          if (header.includes("html") || !TYPE_BY_EXT[ext]) {
            throw new SourceError(`source is not an image (${header || "no content type"})`);
          }
          contentType = TYPE_BY_EXT[ext];
        }
        return { body, contentType };
      }
    } catch (error) {
      // Our own verdicts are final; network errors and timeouts are tried again.
      if (error instanceof SourceError) throw error;
      lastError = error;
    }
    if (attempt < ATTEMPTS) await sleep(1000 * attempt);
  }
  throw new SourceError(lastError?.message || "source could not be reached");
}

async function createBucketClient() {
  const missing = [
    "R2_ACCOUNT_ID",
    "R2_ACCESS_KEY_ID",
    "R2_SECRET_ACCESS_KEY",
    "R2_BUCKET_NAME",
  ].filter((name) => !env[name]);
  if (missing.length > 0) {
    throw new Error(
      `Missing settings: ${missing.join(", ")}. Add them as GitHub repository secrets.`,
    );
  }
  const { S3Client, PutObjectCommand, HeadObjectCommand } = await import("@aws-sdk/client-s3");
  const client = new S3Client({
    region: "auto",
    endpoint: `https://${env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
    credentials: { accessKeyId: env.R2_ACCESS_KEY_ID, secretAccessKey: env.R2_SECRET_ACCESS_KEY },
  });
  const Bucket = env.R2_BUCKET_NAME;
  return {
    async exists(Key) {
      try {
        await client.send(new HeadObjectCommand({ Bucket, Key }));
        return true;
      } catch (error) {
        if (error?.$metadata?.httpStatusCode === 404) return false;
        throw error;
      }
    },
    async put(Key, body, contentType) {
      await client.send(
        new PutObjectCommand({
          Bucket,
          Key,
          Body: body,
          ContentType: contentType,
          CacheControl: "public, max-age=31536000, immutable",
        }),
      );
    },
  };
}

async function main() {
  const all = JSON.parse(await readFile(path.join(here, "thumbnails.json"), "utf8"));
  const items = all.filter((item) => SECTIONS.includes(item.section));
  if (items.length === 0) throw new Error(`No thumbnails match SECTIONS="${SECTIONS.join(",")}".`);

  const bucket = DRY_RUN ? null : await createBucketClient();
  console.log(
    `${DRY_RUN ? "Dry run: checking" : "Copying"} ${items.length} thumbnails (${SECTIONS.join(", ")}), ${CONCURRENCY} at a time.`,
  );

  const results = [];
  let bucketFailures = 0;
  let bucketSuccesses = 0;
  let aborted = false;
  let next = 0;

  async function worker() {
    while (next < items.length && !aborted) {
      const item = items[next++];
      const result = { ...item, url: PUBLIC_BASE ? `${PUBLIC_BASE}/${item.key}` : item.key };
      try {
        if (bucket && !OVERWRITE && (await bucket.exists(item.key))) {
          result.status = "skipped";
          bucketSuccesses++;
        } else {
          const { body, contentType } = await fetchImage(item);
          result.bytes = body.length;
          result.contentType = contentType;
          if (bucket) {
            await bucket.put(item.key, body, contentType);
            bucketSuccesses++;
            result.status = "uploaded";
          } else {
            result.status = "ok";
          }
        }
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        if (error instanceof SourceError) {
          result.status = "source-failed";
        } else {
          result.status = "bucket-failed";
          bucketFailures++;
          // Wrong keys or bucket name fail every file: stop instead of repeating it 600 times.
          if (bucketSuccesses === 0 && bucketFailures >= 5) aborted = true;
        }
        result.error = message;
      }
      results.push(result);
      const size = result.bytes ? ` (${Math.round(result.bytes / 1024)} KB)` : "";
      const note = result.error ? ` - ${result.error}` : "";
      console.log(`[${result.status}] ${item.key}${size}${note}`);
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, worker));

  const count = (status) => results.filter((r) => r.status === status).length;
  const totalBytes = results.reduce((sum, r) => sum + (r.bytes || 0), 0);
  const summary = {
    total: items.length,
    uploaded: count("uploaded"),
    checked: count("ok"),
    alreadyInBucket: count("skipped"),
    sourceFailed: count("source-failed"),
    bucketFailed: count("bucket-failed"),
    megabytes: Number((totalBytes / 1024 / 1024).toFixed(1)),
  };
  results.sort((a, b) => a.key.localeCompare(b.key));
  await writeFile(
    path.join(here, "thumbnails-report.json"),
    JSON.stringify({ dryRun: DRY_RUN, summary, results }, null, 1),
  );

  console.log("\nSummary:", JSON.stringify(summary, null, 2));
  if (summary.sourceFailed > 0) {
    console.log(
      "Images whose current host no longer serves them were left out; see thumbnails-report.json.",
    );
  }
  if (aborted) {
    throw new Error(
      "Cloudflare R2 rejected the first uploads. Check the R2_SECRET_ACCESS_KEY secret, the access key ID, the account ID and the bucket name.",
    );
  }
  if (summary.bucketFailed > 0) {
    throw new Error(
      `${summary.bucketFailed} files could not be written to R2. Run the workflow again to retry them.`,
    );
  }
}

main().catch((error) => {
  console.error(`\nMigration failed: ${error instanceof Error ? error.message : error}`);
  process.exit(1);
});

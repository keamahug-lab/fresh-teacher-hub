// Copies the images named by one list in manifests/ into the Cloudflare R2
// bucket. Runs in GitHub Actions (.github/workflows/migrate-images.yml).
// Images are held in memory only; the one thing written is the report.
//
// A list (manifests/<name>.json) takes one of three shapes:
//   [{ key, source }]  or  { items: [{ key, source }] }   exact R2 key per address
//   { keyPrefix, urls: [...] }       key = keyPrefix + hash of the address + extension
//   { keyPrefix, folder, repo?, commit? }   every image in a folder, of this
//                                    repository or of a public GitHub repository
//
// Environment:
//   MANIFEST            list name, for example "music" (required)
//   SHARD               "2/3" handles the second third of the list (default: all)
//   R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET_NAME  (required unless DRY_RUN)
//   R2_PUBLIC_BASE_URL  public address of the bucket, used in the report
//   DRY_RUN=true        only check that each image can be read
//   OVERWRITE=true      upload again even when the file is already in the bucket
//   CONCURRENCY         parallel transfers (default 16)
//   FETCH_TIMEOUT_MS    per download (default 20000);  FETCH_ATTEMPTS (default 3)

import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdir, mkdtemp, readFile, readdir, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(here, "../..");
const setting = (name) => (process.env[name] || "").trim();

const MANIFEST = setting("MANIFEST");
const DRY_RUN = setting("DRY_RUN") === "true";
const OVERWRITE = setting("OVERWRITE") === "true";
const CONCURRENCY = Math.max(1, Number(setting("CONCURRENCY")) || 16);
const TIMEOUT_MS = Math.max(1000, Number(setting("FETCH_TIMEOUT_MS")) || 20_000);
const ATTEMPTS = Math.max(1, Number(setting("FETCH_ATTEMPTS")) || 3);
const PUBLIC_BASE = setting("R2_PUBLIC_BASE_URL").replace(/\/+$/, "");
const MAX_BYTES = 15 * 1024 * 1024;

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

/** The image type the first bytes prove, or "" when they prove nothing. */
function sniffType(body) {
  const ascii = (start, end) => body.subarray(start, end).toString("latin1");
  if (body.length < 12) return "";
  if (body[0] === 0xff && body[1] === 0xd8) return "image/jpeg";
  if (ascii(1, 4) === "PNG") return "image/png";
  if (ascii(0, 3) === "GIF") return "image/gif";
  if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return "image/webp";
  if (ascii(4, 8) === "ftyp" && /avif|avis/.test(ascii(8, 12))) return "image/avif";
  if (body[0] === 0 && body[1] === 0 && body[2] === 1 && body[3] === 0) return "image/x-icon";
  const head = ascii(0, 600).toLowerCase();
  if (head.includes("<svg")) return "image/svg+xml";
  return "";
}

/** Rejects web pages and empty files; returns the content type to store. */
function checkImage(body, key, header = "") {
  if (body.length === 0) throw new SourceError("source returned an empty file");
  if (body.length > MAX_BYTES) throw new SourceError("file is larger than 15 MB");
  const sniffed = sniffType(body);
  if (sniffed) return sniffed;
  const start = body.subarray(0, 300).toString("latin1").trimStart().toLowerCase();
  if (start.startsWith("<!doctype") || start.startsWith("<html") || header.includes("html")) {
    throw new SourceError("source is a web page, not an image");
  }
  if (header.startsWith("image/")) return header;
  const byExt = TYPE_BY_EXT[path.extname(key).toLowerCase()];
  if (!byExt) throw new SourceError(`source is not an image (${header || "no content type"})`);
  return byExt;
}

/** Reads one image into memory, retrying temporary failures. */
async function readImage(item) {
  if (item.file) {
    const body = await readFile(item.file).catch((error) => {
      throw new SourceError(error.message);
    });
    return { body, contentType: checkImage(body, item.key) };
  }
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
        const header = (res.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
        return { body, contentType: checkImage(body, item.key, header) };
      }
    } catch (error) {
      // Our own verdicts are final; network errors and timeouts are tried again.
      if (error instanceof SourceError && !/HTTP (5\d\d|429|408)/.test(error.message)) throw error;
      lastError = error;
    }
    if (attempt < ATTEMPTS) await sleep(1500 * attempt);
  }
  throw new SourceError(lastError?.message || "source could not be reached");
}

/** Says what R2 answered, since the upload library reports a bare "UnknownError" for 403. */
function describeBucketError(error) {
  const status = error?.$metadata?.httpStatusCode;
  const name = error?.name && error.name !== "Unknown" ? error.name : "";
  const hint =
    status === 403
      ? " (access denied: the R2_SECRET_ACCESS_KEY secret is wrong, or the token may not write to this bucket)"
      : status === 404
        ? " (bucket not found: check the bucket name and account ID)"
        : "";
  return `R2 answered ${status ? `HTTP ${status}` : "with no status"} ${name || error?.message || ""}${hint}`.trim();
}

async function createBucketClient() {
  const names = ["R2_ACCOUNT_ID", "R2_ACCESS_KEY_ID", "R2_SECRET_ACCESS_KEY", "R2_BUCKET_NAME"];
  const missing = names.filter((name) => !setting(name));
  if (missing.length > 0) {
    throw new Error(
      `Missing settings: ${missing.join(", ")}. Add them as GitHub repository secrets.`,
    );
  }
  const { S3Client, PutObjectCommand, ListObjectsV2Command } = await import("@aws-sdk/client-s3");
  const client = new S3Client({
    region: "auto",
    endpoint: `https://${setting("R2_ACCOUNT_ID")}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: setting("R2_ACCESS_KEY_ID"),
      secretAccessKey: setting("R2_SECRET_ACCESS_KEY"),
    },
  });
  const Bucket = setting("R2_BUCKET_NAME");
  return {
    /** Every key already stored under a prefix: one request per 1000 files. */
    async list(Prefix) {
      const keys = [];
      let ContinuationToken;
      do {
        const page = await client.send(
          new ListObjectsV2Command({ Bucket, Prefix, ContinuationToken }),
        );
        for (const object of page.Contents || []) keys.push(object.Key);
        ContinuationToken = page.IsTruncated ? page.NextContinuationToken : undefined;
      } while (ContinuationToken);
      return keys;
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

/** Unpacks one folder of a public GitHub repository, at a fixed commit, from GitHub's archive download. */
function fetchFolder(repo, commit, folder, into) {
  execFileSync(
    "bash",
    [
      "-o",
      "pipefail",
      "-c",
      'curl -fsSL --retry 3 "$ARCHIVE" | tar -xz -C "$INTO" --strip-components=1 --wildcards "*/$FOLDER/*"',
    ],
    {
      stdio: "inherit",
      env: {
        ...process.env,
        ARCHIVE: `https://codeload.github.com/${repo}/tar.gz/${commit}`,
        INTO: into,
        FOLDER: folder,
      },
    },
  );
}

async function listImages(dir) {
  const files = [];
  for (const entry of await readdir(dir, { withFileTypes: true, recursive: true })) {
    if (entry.isFile() && TYPE_BY_EXT[path.extname(entry.name).toLowerCase()]) {
      files.push(path.join(entry.parentPath, entry.name));
    }
  }
  return files;
}

/** The R2 key of an image known only by its address: stable, so the site can compute it too. */
export function keyForUrl(keyPrefix, url) {
  let ext = "";
  try {
    ext = path.extname(new URL(url).pathname).toLowerCase();
  } catch {
    // An address that does not parse keeps no extension and fails later as a source error.
  }
  const hash = createHash("sha1").update(url).digest("hex").slice(0, 20);
  return `${keyPrefix}${hash}${TYPE_BY_EXT[ext] ? ext : ""}`;
}

async function loadItems(manifest) {
  if (Array.isArray(manifest)) return manifest;
  if (manifest.items) return manifest.items;
  if (manifest.urls) {
    return manifest.urls.map((source) => ({ key: keyForUrl(manifest.keyPrefix, source), source }));
  }
  if (manifest.folder) {
    let root = projectRoot;
    if (manifest.repo) {
      root = await mkdtemp(path.join(tmpdir(), "r2-source-"));
      console.log(
        `Fetching ${manifest.folder} of ${manifest.repo} at ${manifest.commit.slice(0, 7)}...`,
      );
      fetchFolder(manifest.repo, manifest.commit, manifest.folder, root);
    }
    const dir = path.join(root, manifest.folder);
    const where = manifest.repo
      ? `${manifest.repo}@${manifest.commit.slice(0, 7)}`
      : "this repository";
    return (await listImages(dir)).map((file) => {
      const relative = path.relative(dir, file).split(path.sep).join("/");
      return {
        key: `${manifest.keyPrefix}${relative}`,
        source: `${where}:${manifest.folder}/${relative}`,
        file,
      };
    });
  }
  throw new Error(`manifests/${MANIFEST}.json has no items, urls or folder.`);
}

async function main() {
  if (!/^[a-z0-9-]+$/.test(MANIFEST))
    throw new Error('Set MANIFEST to a list name, for example "music".');
  const manifest = JSON.parse(
    await readFile(path.join(here, "manifests", `${MANIFEST}.json`), "utf8"),
  );
  let items = await loadItems(manifest);
  // Sorting by key mixes the source hosts, so no single host gets all requests at once.
  items.sort((a, b) => (a.key < b.key ? -1 : a.key > b.key ? 1 : 0));
  items = items.filter((item, index) => index === 0 || item.key !== items[index - 1].key);

  const [shard, shards] = (setting("SHARD") || "1/1").split("/").map(Number);
  if (!(shard >= 1 && shard <= shards)) throw new Error('SHARD must look like "2/3".');
  if (shards > 1) items = items.filter((_, index) => index % shards === shard - 1);
  const runName = shards > 1 ? `${MANIFEST}-${shard}-of-${shards}` : MANIFEST;
  if (items.length === 0) throw new Error(`The ${MANIFEST} list is empty.`);

  const bucket = DRY_RUN ? null : await createBucketClient();
  const stored = new Set();
  if (bucket && !OVERWRITE) {
    const prefixes = new Set(items.map((item) => item.key.slice(0, item.key.indexOf("/") + 1)));
    try {
      for (const prefix of prefixes) for (const key of await bucket.list(prefix)) stored.add(key);
    } catch (error) {
      throw new Error(`Could not read the bucket. ${describeBucketError(error)}`);
    }
  }
  const todo = items.filter((item) => !stored.has(item.key));
  console.log(
    `${runName}: ${items.length} images, ${items.length - todo.length} already in the bucket. ` +
      `${DRY_RUN ? "Dry run: checking" : "Copying"} ${todo.length}, ${CONCURRENCY} at a time.`,
  );

  const results = items
    .filter((item) => stored.has(item.key))
    .map(({ key, source }) => ({ key, source, status: "skipped" }));
  let bucketFailures = 0;
  let uploads = 0;
  let aborted = false;
  let next = 0;
  const started = Date.now();

  async function worker() {
    while (next < todo.length && !aborted) {
      const item = todo[next++];
      const result = { key: item.key, source: item.source };
      try {
        const { body, contentType } = await readImage(item);
        result.bytes = body.length;
        result.contentType = contentType;
        if (bucket) {
          try {
            await bucket.put(item.key, body, contentType);
          } catch (error) {
            // One more try: a single dropped connection should not fail the file.
            await sleep(1000);
            await bucket.put(item.key, body, contentType);
          }
          uploads++;
          result.status = "uploaded";
        } else {
          result.status = "ok";
        }
      } catch (error) {
        if (error instanceof SourceError) {
          result.status = "source-failed";
          result.error = error.message;
        } else {
          result.status = "bucket-failed";
          result.error = describeBucketError(error);
          bucketFailures++;
          // Wrong keys or bucket name fail every file: stop instead of repeating it thousands of times.
          if (uploads === 0 && bucketFailures >= 5) aborted = true;
        }
        console.log(`[${result.status}] ${item.key} <- ${item.source} - ${result.error}`);
      }
      results.push(result);
      const done = results.length - stored.size;
      if (done % 500 === 0) {
        const minutes = ((Date.now() - started) / 60000).toFixed(1);
        console.log(`... ${done} of ${todo.length} handled after ${minutes} min`);
      }
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, worker));

  const count = (status) => results.filter((r) => r.status === status).length;
  const totalBytes = results.reduce((sum, r) => sum + (r.bytes || 0), 0);
  const summary = {
    list: runName,
    total: items.length,
    uploaded: count("uploaded"),
    checked: count("ok"),
    alreadyInBucket: count("skipped"),
    sourceFailed: count("source-failed"),
    bucketFailed: count("bucket-failed"),
    megabytes: Number((totalBytes / 1024 / 1024).toFixed(1)),
    minutes: Number(((Date.now() - started) / 60000).toFixed(1)),
  };
  for (const result of results) if (PUBLIC_BASE) result.url = `${PUBLIC_BASE}/${result.key}`;
  results.sort((a, b) => (a.key < b.key ? -1 : 1));
  await mkdir(path.join(here, "reports"), { recursive: true });
  await writeFile(
    path.join(here, "reports", `${runName}.json`),
    JSON.stringify({ dryRun: DRY_RUN, summary, results }, null, 1),
  );

  console.log("\nSummary:", JSON.stringify(summary, null, 2));
  if (summary.sourceFailed > 0) {
    console.log("Images their current host no longer serves were left out; the report lists them.");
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

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(`\nMigration failed: ${error instanceof Error ? error.message : error}`);
    process.exit(1);
  });
}

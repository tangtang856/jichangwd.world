import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const ROOT = process.cwd();
const HOST = "jichangwd.world";
const BASE_URL = `https://${HOST}`;
const DEFAULT_KEY = "6f8c2a9d4e1b7053c8a4f9d2e6b1307a";
const KEY = process.env.INDEXNOW_KEY || DEFAULT_KEY;
const KEY_LOCATION = `${BASE_URL}/${KEY}.txt`;
const ENDPOINT = "https://api.indexnow.org/indexnow";
const LOG_PATH = path.join(ROOT, "logs", "indexnow.log");

function parseArgs(argv) {
  const args = {
    url: "",
    urls: [],
    changed: false,
    verifyKey: false,
    dryRun: false,
    maxRetries: 3,
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--url" && argv[i + 1]) {
      args.url = argv[++i];
    } else if (arg === "--urls" && argv[i + 1]) {
      args.urls = argv[++i]
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
    } else if (arg === "--changed") {
      args.changed = true;
    } else if (arg === "--verify-key") {
      args.verifyKey = true;
    } else if (arg === "--dry-run") {
      args.dryRun = true;
    } else if (arg === "--help" || arg === "-h") {
      printUsage();
      process.exit(0);
    }
  }
  return args;
}

function printUsage() {
  console.log(`IndexNow CLI for ${HOST}
Usage:
  npm run indexnow -- --verify-key
  npm run indexnow -- --url https://${HOST}/recommend/budget/
  npm run indexnow -- --urls https://${HOST}/,https://${HOST}/ranking/value/
  npm run indexnow -- --changed [--dry-run]

Note:
  - Does NOT blindly submit all URLs on every build.
  - HTTP 200/202 from IndexNow indicates receipt only, not guaranteed Bing indexing.`);
}

function appendLog(entry) {
  fs.mkdirSync(path.dirname(LOG_PATH), { recursive: true });
  fs.appendFileSync(LOG_PATH, `[${new Date().toISOString()}] ${entry}\n`, "utf8");
}

function verifyLocalKeyFile() {
  const localFile = path.join(ROOT, `${KEY}.txt`);
  if (!fs.existsSync(localFile)) {
    throw new Error(`Missing local IndexNow key file: ${localFile}`);
  }
  const content = fs.readFileSync(localFile, "utf8").trim();
  if (content !== KEY) {
    throw new Error(`Key file content mismatch: expected ${KEY}, got ${content}`);
  }
  return localFile;
}

async function verifyRemoteKeyFile() {
  const res = await fetch(KEY_LOCATION);
  const text = (await res.text()).trim();
  console.log(`Remote key check (${KEY_LOCATION}): HTTP ${res.status}, match=${text === KEY}`);
  return res.ok && text === KEY;
}

function filePathToCanonicalUrl(filePath) {
  const norm = filePath.replace(/\\/g, "/");
  if (!norm.endsWith(".html") || norm === "404.html") return null;
  if (norm === "index.html") return `${BASE_URL}/`;
  if (norm.endsWith("/index.html")) {
    return `${BASE_URL}/${norm.slice(0, -"index.html".length)}`;
  }
  return `${BASE_URL}/${norm}`;
}

function getChangedHtmlUrls() {
  let output = "";
  try {
    output = execSync("git status --porcelain -uall", { encoding: "utf8" });
  } catch {
    return [];
  }
  const urls = new Set();
  for (const line of output.split(/\r?\n/)) {
    if (!line.trim()) continue;
    const relPath = line.slice(3).trim().replace(/^"|"$/g, "");
    const u = filePathToCanonicalUrl(relPath);
    if (u) urls.add(u);
  }
  return [...urls];
}

function normalizeUrl(raw) {
  const parsed = new URL(raw);
  if (parsed.hostname !== HOST) {
    throw new Error(`Refusing non-production host URL: ${raw} (expected ${HOST})`);
  }
  return parsed.toString();
}

async function submitWithRetry(urlList, maxRetries) {
  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  let attempt = 0;
  while (attempt < maxRetries) {
    attempt++;
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify(payload),
      });
      const body = await res.text();
      const summary = `Attempt ${attempt}/${maxRetries}: HTTP ${res.status} for ${urlList.length} URL(s). Response: ${body || "(empty)"}`;
      console.log(summary);
      appendLog(summary);

      if (res.status === 200 || res.status === 202) {
        console.log("IndexNow accepted the submission. Note: acceptance does not guarantee immediate Bing indexing.");
        return;
      }
      if (res.status >= 400 && res.status < 500 && res.status !== 429) {
        throw new Error(`Non-retryable HTTP ${res.status}: ${body}`);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      appendLog(`Attempt ${attempt}/${maxRetries} error: ${msg}`);
      if (attempt >= maxRetries) throw err;
    }
    const waitMs = attempt * 1500;
    await new Promise((r) => setTimeout(r, waitMs));
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const localFile = verifyLocalKeyFile();
  console.log(`Local IndexNow key verified: ${localFile}`);

  if (args.verifyKey) {
    if (args.dryRun) {
      console.log(`[dry-run] Would GET ${KEY_LOCATION}`);
      return;
    }
    await verifyRemoteKeyFile();
    return;
  }

  let targetUrls = [];
  if (args.url) targetUrls.push(args.url);
  if (args.urls.length > 0) targetUrls.push(...args.urls);
  if (args.changed) targetUrls.push(...getChangedHtmlUrls());

  targetUrls = [...new Set(targetUrls)].map(normalizeUrl);

  if (targetUrls.length === 0) {
    console.log("No changed or specified URLs to submit. Exiting without submitting.");
    printUsage();
    return;
  }

  if (args.dryRun) {
    console.log(`[dry-run] Would submit ${targetUrls.length} URL(s) to ${ENDPOINT}:`);
    for (const u of targetUrls) console.log(`  - ${u}`);
    appendLog(`[dry-run] ${targetUrls.length} URL(s) prepared: ${targetUrls.join(", ")}`);
    return;
  }

  // Batch up to 10,000 URLs per IndexNow spec
  const BATCH_SIZE = 10000;
  for (let i = 0; i < targetUrls.length; i += BATCH_SIZE) {
    const batch = targetUrls.slice(i, i + BATCH_SIZE);
    await submitWithRetry(batch, args.maxRetries);
  }
}

main().catch((err) => {
  console.error("IndexNow failed:", err instanceof Error ? err.message : err);
  process.exit(1);
});

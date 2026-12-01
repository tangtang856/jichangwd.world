import fs from "node:fs";
import path from "node:path";

const TARGET_DIR = process.argv[2] ? path.resolve(process.argv[2]) : process.cwd();
const EXCLUDE_DIRS = new Set(["node_modules", ".git", "dist", "src", "scripts", "docs", "logs"]);

function collectHtmlFiles(dir: string, baseDir: string = dir): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (dir === baseDir && EXCLUDE_DIRS.has(entry.name)) continue;
      results.push(...collectHtmlFiles(path.join(dir, entry.name), baseDir));
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      results.push(path.join(dir, entry.name));
    }
  }
  return results;
}

function main() {
  const htmlFiles = collectHtmlFiles(TARGET_DIR);
  const errors: string[] = [];
  const inboundCount = new Map<string, number>();

  for (const file of htmlFiles) {
    inboundCount.set(path.normalize(file), 0);
  }

  for (const file of htmlFiles) {
    const relFile = path.relative(TARGET_DIR, file).replace(/\\/g, "/");
    const html = fs.readFileSync(file, "utf8");
    const fileDir = path.dirname(file);

    // Check href / src attributes (excluding canonical/og/twitter meta tags)
    const attrs = [
      ...html.matchAll(/<(?:a|link|script|img)\b[^>]*?\s(?:href|src)="([^"]+)"/gi),
    ];

    for (const m of attrs) {
      const fullTag = m[0];
      const rawVal = m[1].trim();

      // Skip canonical/external absolute URLs
      if (/rel="canonical"/i.test(fullTag)) continue;
      if (/^(https?:|mailto:|tel:|data:|javascript:|#)/i.test(rawVal)) continue;

      // Enforce strict relative path rule: NO leading "/"
      if (rawVal.startsWith("/")) {
        errors.push(`[Forbidden Root-Absolute Path] ${relFile} -> "${rawVal}"`);
        continue;
      }

      const [cleanPath] = rawVal.split("#");
      const [withoutQuery] = cleanPath.split("?");
      if (!withoutQuery) continue;

      const resolved = path.normalize(path.resolve(fileDir, withoutQuery));
      if (!fs.existsSync(resolved)) {
        errors.push(`[Broken Relative Link/Asset] ${relFile} -> "${rawVal}" (resolved: ${resolved})`);
        continue;
      }

      if (resolved.endsWith(".html") && inboundCount.has(resolved) && resolved !== path.normalize(file)) {
        inboundCount.set(resolved, (inboundCount.get(resolved) || 0) + 1);
      }
    }
  }

  // Check orphan pages (exclude index.html and 404.html)
  for (const [absPath, count] of inboundCount.entries()) {
    const relPath = path.relative(TARGET_DIR, absPath).replace(/\\/g, "/");
    if (relPath === "index.html" || relPath === "404.html") continue;
    if (count === 0) {
      errors.push(`[Orphan Page (0 inbound links)] ${relPath}`);
    }
  }

  console.log(`Link Check scanned ${htmlFiles.length} HTML files in ${TARGET_DIR}`);
  if (errors.length > 0) {
    console.error("Link Check FAILED:");
    for (const e of errors) console.error("  -", e);
    process.exit(1);
  }
  console.log("Link Check PASSED: zero broken links, zero root-absolute paths, zero orphan pages.");
}

main();

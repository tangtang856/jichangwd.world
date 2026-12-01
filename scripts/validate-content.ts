import fs from "node:fs";
import path from "node:path";
import { AIRPORTS } from "../src/data/airports.js";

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

function stripTags(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function main() {
  const htmlFiles = collectHtmlFiles(TARGET_DIR);
  const errors: string[] = [];
  const mainContentHashes = new Map<string, string[]>();

  // 1. Validate unified airport database honesty rules
  for (const ap of AIRPORTS) {
    if (ap.testStatus === "tested") {
      errors.push(`[Unverified Tested Flag] Airport ${ap.id} is marked "tested" without lab evidence.`);
    }
    if (!ap.unverifiedFields || ap.unverifiedFields.length === 0) {
      errors.push(`[Missing Unverified Disclosures] Airport ${ap.id}`);
    }
    if (!ap.sources || ap.sources.length === 0) {
      errors.push(`[Missing Sources] Airport ${ap.id}`);
    }
  }

  // 2. Validate rendered HTML pages
  for (const file of htmlFiles) {
    const relPath = path.relative(TARGET_DIR, file).replace(/\\/g, "/");
    const html = fs.readFileSync(file, "utf8");

    // Check unreplaced template variables
    if (/\{\{[\s\S]*?\}\}/.test(html)) {
      errors.push(`[Unreplaced Template Placeholder {{...}}] ${relPath}`);
    }
    if (/\b(?:TODO|FIXME|lorem ipsum)\b/i.test(html)) {
      errors.push(`[Draft Marker Found] ${relPath}`);
    }

    // Check main content isn't blank
    const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
    const mainText = stripTags(mainMatch ? mainMatch[1] : html);
    const minLen = relPath === "404.html" ? 40 : 180;
    if (mainText.length < minLen) {
      errors.push(`[Blank/Thin Page (${mainText.length} chars)] ${relPath}`);
    }

    // Check duplicate main content across pages
    if (relPath !== "404.html") {
      const list = mainContentHashes.get(mainText) || [];
      list.push(relPath);
      mainContentHashes.set(mainText, list);
    }

    // Ensure no accidental NaN or undefined in visible text
    if (/\b(?:NaN|undefined)\b/.test(mainText)) {
      errors.push(`[NaN/undefined in Rendered Text] ${relPath}`);
    }
  }

  for (const [, files] of mainContentHashes.entries()) {
    if (files.length > 1) {
      errors.push(`[Duplicate Page Content] ${files.join(", ")}`);
    }
  }

  console.log(`Content Validation checked ${AIRPORTS.length} airports and ${htmlFiles.length} HTML files.`);
  if (errors.length > 0) {
    console.error("Content Validation FAILED:");
    for (const e of errors) console.error("  -", e);
    process.exit(1);
  }
  console.log("Content Validation PASSED: zero unreplaced variables, zero thin/duplicate pages, data integrity intact.");
}

main();

import fs from "node:fs";
import path from "node:path";

const TARGET_DIR = process.argv[2] ? path.resolve(process.argv[2]) : process.cwd();
const DOMAIN = "https://jichangwd.world";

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

function extractMatch(html: string, regex: RegExp): string | null {
  const m = html.match(regex);
  return m ? m[1].trim() : null;
}

function main() {
  const htmlFiles = collectHtmlFiles(TARGET_DIR);
  const errors: string[] = [];
  const titleMap = new Map<string, string[]>();
  const descMap = new Map<string, string[]>();
  const indexableCanonicals = new Set<string>();

  for (const file of htmlFiles) {
    const relPath = path.relative(TARGET_DIR, file).replace(/\\/g, "/");
    const html = fs.readFileSync(file, "utf8");

    // 1. Title check
    const title = extractMatch(html, /<title>([\s\S]*?)<\/title>/i);
    if (!title) {
      errors.push(`[Missing Title] ${relPath}`);
    } else {
      const list = titleMap.get(title) || [];
      list.push(relPath);
      titleMap.set(title, list);
    }

    // 2. Meta Description check
    const desc = extractMatch(
      html,
      /<meta\s+name="description"\s+content="([\s\S]*?)"\s*\/?>/i
    );
    if (!desc || desc.length < 20) {
      errors.push(`[Missing/Short Description] ${relPath}`);
    } else {
      const list = descMap.get(desc) || [];
      list.push(relPath);
      descMap.set(desc, list);
    }

    // 3. Unique H1 check
    const h1Matches = [...html.matchAll(/<h1(?:\s[^>]*)?>([\s\S]*?)<\/h1>/gi)];
    if (h1Matches.length !== 1) {
      errors.push(`[H1 Count=${h1Matches.length}] ${relPath}`);
    }

    // 4. Canonical check
    const canonical = extractMatch(
      html,
      /<link\s+rel="canonical"\s+href="([\s\S]*?)"\s*\/?>/i
    );
    if (!canonical) {
      errors.push(`[Missing Canonical] ${relPath}`);
    } else {
      if (!canonical.startsWith(DOMAIN)) {
        errors.push(`[Invalid Canonical Domain] ${relPath}: ${canonical}`);
      }
      if (/localhost|127\.0\.0\.1|pages\.dev/i.test(canonical)) {
        errors.push(`[Forbidden Canonical Host] ${relPath}: ${canonical}`);
      }
    }

    // 5. Robots check
    const robots = extractMatch(html, /<meta\s+name="robots"\s+content="([\s\S]*?)"\s*\/?>/i);
    if (!robots) {
      errors.push(`[Missing Robots] ${relPath}`);
    } else if (relPath === "404.html") {
      if (!robots.includes("noindex")) {
        errors.push(`[404 Not Noindex] ${relPath}: ${robots}`);
      }
    } else {
      if (robots.includes("noindex")) {
        errors.push(`[Unexpected Noindex] ${relPath}: ${robots}`);
      } else if (canonical) {
        indexableCanonicals.add(canonical);
      }
    }

    // 6. OG & Twitter Card check
    if (!/<meta\s+property="og:title"/i.test(html) || !/<meta\s+name="twitter:card"/i.test(html)) {
      errors.push(`[Missing OG/Twitter Meta] ${relPath}`);
    }

    // 7. JSON-LD Schema validation
    const jsonLdBlocks = [
      ...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi),
    ];
    if (jsonLdBlocks.length === 0) {
      errors.push(`[Missing JSON-LD Schema] ${relPath}`);
    } else {
      for (const block of jsonLdBlocks) {
        try {
          const parsed = JSON.parse(block[1]);
          if (!parsed["@context"] || !parsed["@type"]) {
            errors.push(`[Invalid Schema Fields] ${relPath}`);
          }
        } catch (err) {
          errors.push(`[Malformed JSON-LD] ${relPath}: ${(err as Error).message}`);
        }
      }
    }
  }

  for (const [title, files] of titleMap.entries()) {
    if (files.length > 1) {
      errors.push(`[Duplicate Title] "${title}" in ${files.join(", ")}`);
    }
  }
  for (const [desc, files] of descMap.entries()) {
    if (files.length > 1) {
      errors.push(`[Duplicate Description] "${desc.slice(0, 40)}..." in ${files.join(", ")}`);
    }
  }

  // 8. Sitemap & robots.txt verification
  const robotsFile = path.join(TARGET_DIR, "robots.txt");
  if (!fs.existsSync(robotsFile)) {
    errors.push("[Missing robots.txt]");
  } else {
    const rTxt = fs.readFileSync(robotsFile, "utf8");
    if (!rTxt.includes(`Sitemap: ${DOMAIN}/sitemap-index.xml`)) {
      errors.push("[robots.txt Missing Sitemap Declaration]");
    }
  }

  const sitemapIndexPath = path.join(TARGET_DIR, "sitemap-index.xml");
  const sitemapPath = path.join(TARGET_DIR, "sitemap.xml");
  if (!fs.existsSync(sitemapIndexPath) || !fs.existsSync(sitemapPath)) {
    errors.push("[Missing sitemap-index.xml or sitemap.xml]");
  } else {
    const sXml = fs.readFileSync(sitemapPath, "utf8");
    const locs = [...sXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim());
    if (locs.includes(`${DOMAIN}/404.html`)) {
      errors.push("[Sitemap Includes 404]");
    }
    for (const c of indexableCanonicals) {
      if (!locs.includes(c)) {
        errors.push(`[Sitemap Missing URL] ${c}`);
      }
    }
    for (const l of locs) {
      if (!indexableCanonicals.has(l)) {
        errors.push(`[Sitemap Extra/Unknown URL] ${l}`);
      }
    }
  }

  console.log(`SEO Audit scanned ${htmlFiles.length} HTML files in ${TARGET_DIR}`);
  if (errors.length > 0) {
    console.error("SEO Audit FAILED with issues:");
    for (const e of errors) console.error("  -", e);
    process.exit(1);
  }
  console.log("SEO Audit PASSED: all titles, descriptions, H1s, canonicals, schemas, and sitemaps verified.");
}

main();

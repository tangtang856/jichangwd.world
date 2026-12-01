import fs from "node:fs";
import path from "node:path";
import { AIRPORTS, SITE_CONFIG } from "../src/data/airports.js";
import { buildAirportAndReviewPages } from "../src/pages/airports-and-reviews.js";
import { buildContentAndTrustPages } from "../src/pages/content-and-trust.js";
import { buildHomeAndTopicPages, type GeneratedPage } from "../src/pages/home-and-topics.js";

const ROOT = process.cwd();

function ensureDir(filePath: string) {
  const dir = path.dirname(filePath);
  fs.mkdirSync(dir, { recursive: true });
}

function main() {
  const allPages: GeneratedPage[] = [
    ...buildHomeAndTopicPages(),
    ...buildAirportAndReviewPages(),
    ...buildContentAndTrustPages(),
  ];

  // 1. Write pure static HTML files directly at repo root
  for (const page of allPages) {
    const absPath = path.join(ROOT, page.filePath);
    ensureDir(absPath);
    fs.writeFileSync(absPath, page.html, "utf8");
  }

  // 2. Write js/airports-data.js from unified src/data/airports.ts + search index
  const searchIndex = allPages
    .filter((p) => p.robots !== "noindex, nofollow")
    .map((p) => ({
      title: p.title.replace(/ - 机场维度$/, ""),
      desc: p.description,
      path: p.filePath,
      keywords: p.searchKeywords,
      featured: Boolean(p.featuredInSearch),
    }));

  const airportsJs = `// 自动同步自 src/data/airports.ts，请勿手工重复维护价格数据
window.JICHANG_AIRPORTS = ${JSON.stringify(AIRPORTS, null, 2)};
window.JICHANG_SEARCH_INDEX = ${JSON.stringify(searchIndex, null, 2)};
`;
  fs.writeFileSync(path.join(ROOT, "js", "airports-data.js"), airportsJs, "utf8");

  // 3. Write robots.txt
  const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${SITE_CONFIG.baseUrl}/sitemap-index.xml
`;
  fs.writeFileSync(path.join(ROOT, "robots.txt"), robotsTxt, "utf8");

  // 4. Write sitemap.xml & sitemap-index.xml (excluding noindex / 404)
  const indexablePages = allPages.filter((p) => p.robots !== "noindex, nofollow");
  const sitemapUrls = indexablePages
    .map(
      (p) => `  <url>
    <loc>${SITE_CONFIG.baseUrl}${p.canonicalPath}</loc>
    <lastmod>${p.lastmod}</lastmod>
  </url>`
    )
    .join("\n");

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls}
</urlset>
`;
  fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemapXml, "utf8");

  const sitemapIndexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${SITE_CONFIG.baseUrl}/sitemap.xml</loc>
    <lastmod>${SITE_CONFIG.lastUpdated}</lastmod>
  </sitemap>
</sitemapindex>
`;
  fs.writeFileSync(path.join(ROOT, "sitemap-index.xml"), sitemapIndexXml, "utf8");

  // 5. Write IndexNow verification key file
  fs.writeFileSync(
    path.join(ROOT, `${SITE_CONFIG.indexNowKey}.txt`),
    SITE_CONFIG.indexNowKey,
    "utf8"
  );

  console.log(
    `Generated ${allPages.length} pure static HTML pages (${indexablePages.length} indexable in sitemap.xml).`
  );
}

main();

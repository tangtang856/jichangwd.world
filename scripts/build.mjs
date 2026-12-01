import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");

const STATIC_DIRS = [
  "css",
  "js",
  "assets",
  "recommend",
  "ranking",
  "airport",
  "review",
  "compare",
  "guides",
  "blog",
  "glossary",
  "about",
  "contact",
  "editorial-policy",
  "privacy-policy",
  "disclaimer",
];

const STATIC_ROOT_FILES = [
  "index.html",
  "404.html",
  "robots.txt",
  "sitemap.xml",
  "sitemap-index.xml",
  "6f8c2a9d4e1b7053c8a4f9d2e6b1307a.txt",
];

function copyRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
  } else {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
  }
}

function main() {
  if (fs.existsSync(DIST)) {
    fs.rmSync(DIST, { recursive: true, force: true });
  }
  fs.mkdirSync(DIST, { recursive: true });

  for (const file of STATIC_ROOT_FILES) {
    const src = path.join(ROOT, file);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, path.join(DIST, file));
    }
  }

  for (const dir of STATIC_DIRS) {
    copyRecursive(path.join(ROOT, dir), path.join(DIST, dir));
  }

  console.log("Production build complete: static HTML/CSS/JS/SEO assets copied to dist/");
}

main();

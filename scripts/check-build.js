// Builds dist/ and checks that:
// 1. every local file used by the pages, styles, scripts and SEO files is there,
//    with the same upper and lower case (Netlify paths are case-sensitive);
// 2. only website files are published;
// 3. the HTML has nothing the security headers would block, and new-tab links are safe;
// 4. each counting number already shows its final value without JavaScript;
// 5. the optimised screenshots match their originals and no published image is large;
// 6. placeholder cards contain nothing that links anywhere;
// 7. every yellow placeholder is marked, and none is in the head of the page.
const fs = require("fs");
const path = require("path");

const { findOutdated } = require("./build-images");
const { scanHtml } = require("./check-launch");

require("./build-site");

const dist = path.join(__dirname, "..", "dist");
const SITE = "https://personal-portfolio-up.netlify.app/";
const PUBLIC = ["index.html", "robots.txt", "sitemap.xml", "js", "css", "fonts", "img", "utils"];

const files = fs
  .readdirSync(dist, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => path.relative(dist, path.join(entry.parentPath, entry.name)).replace(/\\/g, "/"));
const published = new Set(files);
const MAX_IMAGE_BYTES = 150 * 1024;

const problems = [];
let checked = 0;

function check(reference, from) {
  let target = reference.trim();
  let base = path.posix.dirname(from);
  if (target.startsWith(SITE)) {
    target = target.slice(SITE.length) || "index.html";
    base = ".";
  } else if (/^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(target)) {
    return; // another site, mailto:, data: or an anchor
  } else if (target.startsWith("/")) {
    target = target.slice(1) || "index.html";
    base = ".";
  }
  target = path.posix.join(base, decodeURIComponent(target.split(/[?#]/)[0]));
  checked += 1;
  if (!published.has(target)) problems.push(`${from}: missing file "${reference}"`);
}

const patterns = {
  ".html": [/\s(?:src|href|poster)="([^"]+)"/g, /content="(https:\/\/[^"]+)"/g, /"url": "([^"]+)"/g],
  ".css": [/url\(\s*["']?([^"')]+)["']?\s*\)/g],
  ".js": [/\bfrom\s+"([^"]+)"/g, /\bimport\s*\(\s*"([^"]+)"/g],
  ".xml": [/<loc>([^<]+)<\/loc>/g],
  ".txt": [/^Sitemap:\s*(\S+)/gm],
};

for (const file of files) {
  const list = patterns[path.extname(file)];
  if (!list || file.startsWith("fonts/")) continue;
  const text = fs.readFileSync(path.join(dist, file), "utf8");
  for (const pattern of list) {
    for (const match of text.matchAll(pattern)) check(match[1], file);
  }
  // srcset holds a list: "file 400w, file 640w"
  if (file.endsWith(".html")) {
    for (const [, list] of text.matchAll(/\ssrcset="([^"]+)"/g)) {
      for (const candidate of list.split(",")) check(candidate.trim().split(/\s+/)[0], file);
    }
  }
  // Links to a section on the same page need a matching id.
  if (file.endsWith(".html")) {
    for (const [, id] of text.matchAll(/href="#([^"]+)"/g)) {
      checked += 1;
      if (!text.includes(`id="${id}"`)) problems.push(`${file}: no element with id "${id}"`);
    }
  }
}

for (const file of files) {
  const top = file.split("/")[0];
  const allowed = PUBLIC.includes(top) && (top !== "utils" || file === "utils/CV.pdf");
  if (!allowed || /\.(md|scss|map|toml|json)$|(^|\/)\./i.test(file)) {
    problems.push(`private file published: ${file}`);
  }
}

for (const file of files.filter((name) => name.endsWith(".html"))) {
  const text = fs.readFileSync(path.join(dist, file), "utf8").replace(/<!--[\s\S]*?-->/g, "");
  const tags = text.match(/<[a-z][^>]*>/gi) || [];
  for (const tag of tags) {
    const inlineScript = /^<script\b/i.test(tag) && !/\ssrc=|type="application\/ld\+json"/.test(tag);
    if (inlineScript || /^<style\b/i.test(tag) || /\s(style|on[a-z]+)=/i.test(tag)) {
      problems.push(`${file}: blocked by the security headers: ${tag.slice(0, 80)}`);
    }
    if (/target="_blank"/.test(tag) && !/rel="noopener noreferrer"/.test(tag)) {
      problems.push(`${file}: new-tab link without rel="noopener noreferrer": ${tag.slice(0, 80)}`);
    }
  }
  for (const [, count, shown] of text.matchAll(/data-count="([^"]+)"[^>]*>([^<]*)</g)) {
    if (count !== shown) problems.push(`${file}: counter shows "${shown}" but counts to "${count}"`);
  }
}

for (const { name } of findOutdated()) {
  problems.push(`screenshot "${name}" is new or changed: run "npm run build:images"`);
}

for (const file of files.filter((name) => /\.(png|jpe?g|webp|avif|gif)$/i.test(name))) {
  const { size } = fs.statSync(path.join(dist, file));
  if (size > MAX_IMAGE_BYTES) problems.push(`image is too large to publish: ${file} (${Math.round(size / 1024)} KB)`);
}

const page = fs.readFileSync(path.join(dist, "index.html"), "utf8").replace(/<!--[\s\S]*?-->/g, "");
const cards = page.match(/<article\b[\s\S]*?<\/article>/g) || [];
for (const card of cards.filter((html) => /^<article\b[^>]*\sdata-placeholder/.test(html))) {
  if (/<(a|area|button|form)\b|\s(xlink:)?href=/i.test(card)) {
    problems.push("index.html: a placeholder card contains a link or a button");
  }
}

const source = fs.readFileSync(path.join(dist, "index.html"), "utf8");
for (const item of scanHtml(source, "index.html").filter((found) => found.unmarked)) {
  problems.push(`index.html:${item.line}: yellow placeholder without data-placeholder`);
}
if (/placeholder/i.test(source.slice(0, source.indexOf("</head>")))) {
  problems.push("index.html: placeholder content in the head (title, meta tags or structured data)");
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`OK: ${checked} local references resolve, ${files.length} published files, no private files, HTML checks passed.`);

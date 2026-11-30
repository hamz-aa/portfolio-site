// Copies the public website files into dist/, the only folder Netlify publishes.
// Anything not listed here stays private.
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const out = path.join(root, "dist");

const files = ["index.html", "robots.txt", "sitemap.xml", "js", "css", "fonts", "img", "utils/CV.pdf"];

fs.rmSync(out, { recursive: true, force: true });

for (const item of files) {
  // A missing item throws, so a broken site is never published.
  fs.cpSync(path.join(root, item), path.join(out, item), { recursive: true });
}

console.log("Site files copied to dist/");

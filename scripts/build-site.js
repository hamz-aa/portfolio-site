// Copies the public website files into dist/, the only folder Netlify publishes.
// Anything not listed here stays private.
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const out = path.join(root, "dist");

const required = ["index.html", "app.js", "css", "img", "utils/CV.pdf"];
const optional = ["robots.txt", "sitemap.xml"];

fs.rmSync(out, { recursive: true, force: true });

for (const item of [...required, ...optional]) {
  const from = path.join(root, item);
  if (optional.includes(item) && !fs.existsSync(from)) continue;
  // A missing required item throws, so a broken site is never published.
  fs.cpSync(from, path.join(out, item), { recursive: true });
}

console.log("Site files copied to dist/");

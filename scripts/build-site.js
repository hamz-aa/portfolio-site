// Copies the public website files into dist/, the only folder Netlify publishes.
// Anything not listed here stays private.
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const out = path.join(root, "dist");

// Images are listed one by one, so unused or unoptimised files in img/ stay private.
const files = [
  "index.html",
  "thank-you.html",
  "404.html",
  "robots.txt",
  "sitemap.xml",
  "js",
  "css",
  "fonts",
  "img/icons",
  "img/projects",
  "img/profile.webp",
  "img/og-image.png",
  "utils/CV.pdf",
];

fs.rmSync(out, { recursive: true, force: true });

for (const item of files) {
  // A missing item throws, so a broken site is never published.
  fs.cpSync(path.join(root, item), path.join(out, item), { recursive: true });
}

console.log("Site files copied to dist/");

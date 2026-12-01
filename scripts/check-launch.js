// Run with "npm run check:launch" before the site goes live. It builds dist/,
// lists every placeholder that is still in the published files and exits with
// an error while any remain. It is not part of "npm test".
//
// It finds:
// - elements marked with data-placeholder;
// - elements in the yellow placeholder style that have lost that mark;
// - PLACEHOLDER comments with no marked element next to them (for example
//   beside <option> text, or in a script);
// - text that stops being true while placeholder content is on the page.
const fs = require("fs");
const path = require("path");

const PLACEHOLDER_CLASSES = ["ph", "ph-banner", "quote--placeholder", "project--placeholder"];
const VOID_TAGS = /^(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/;

const plainText = (html) =>
  html
    .replace(/<!--[\s\S]*?-->|<svg\b[\s\S]*?<\/svg>/g, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .replace(/ ([.,])/g, "$1")
    .trim();

const shorten = (text) => (text.length > 90 ? `${text.slice(0, 87)}...` : text);

const lineOf = (text, index) => text.slice(0, index).split("\n").length;

// Comments are blanked, keeping line breaks, so positions stay the same.
const hideComments = (html) => html.replace(/<!--[\s\S]*?-->/g, (comment) => comment.replace(/[^\n]/g, " "));

// The whole element that starts with the tag found at "start".
function elementAt(html, start, name) {
  if (VOID_TAGS.test(name)) return html.slice(start, html.indexOf(">", start) + 1);
  const tags = new RegExp(`<(/?)${name}(?=[\\s/>])[^>]*>`, "gi");
  tags.lastIndex = start;
  let depth = 0;
  for (let match = tags.exec(html); match; match = tags.exec(html)) {
    depth += match[1] ? -1 : 1;
    if (depth === 0) return html.slice(start, tags.lastIndex);
  }
  return html.slice(start);
}

const isMarked = (tag) => /\sdata-placeholder(?=[\s=/>])/.test(tag.replace(/"[^"]*"/g, '""'));

const placeholderClass = (tag) => {
  const classes = (tag.match(/\sclass="([^"]*)"/) || ["", ""])[1].split(/\s+/);
  return PLACEHOLDER_CLASSES.find((name) => classes.includes(name));
};

function scanHtml(html, file) {
  const visible = hideComments(html);
  const found = [];

  for (const match of visible.matchAll(/<([a-z][a-z0-9-]*)\b(?:"[^"]*"|[^>"])*>/gi)) {
    const [tag, name] = match;
    const marked = isMarked(tag);
    const style = placeholderClass(tag);
    if (!marked && !style) continue;
    const element = elementAt(visible, match.index, name);
    // A card is named by its heading, so its whole text is not repeated.
    const heading = element.match(/<h3\b[^>]*>([\s\S]*?)<\/h3>/);
    const quote = element.match(/<blockquote\b[^>]*>([\s\S]*?)<\/blockquote>/);
    const text = plainText((heading || quote || [null, element])[1]);
    found.push({
      file,
      line: lineOf(visible, match.index),
      text: shorten(text),
      unmarked: !marked,
    });
  }

  // A comment belongs to the element that follows it.
  for (const match of html.matchAll(/<!--\s*PLACEHOLDER\b:?([\s\S]*?)-->/g)) {
    const after = match.index + match[0].length;
    const next = /<([a-z][a-z0-9-]*)\b(?:"[^"]*"|[^>"])*>/gi;
    next.lastIndex = after;
    const tag = next.exec(visible);
    const element = tag ? elementAt(visible, tag.index, tag[1]) : "";
    const tags = element.match(/<[a-z](?:"[^"]*"|[^>"])*>/gi) || [];
    if (!tags.some(isMarked)) {
      found.push({ file, line: lineOf(html, match.index), text: shorten(match[1].trim()), commentOnly: true });
    }
  }
  return found;
}

function scanCode(code, file) {
  return code
    .split("\n")
    .map((text, index) => ({ file, line: index + 1, text: shorten(text.trim()), commentOnly: true }))
    .filter((item) => /\bPLACEHOLDER\b/.test(item.text));
}

// Claims and numbers that depend on the placeholder project cards.
function beforeLiveItems(html) {
  const visible = hideComments(html);
  const cards = (visible.match(/<article\b[\s\S]*?<\/article>/g) || []).filter((card) =>
    isMarked(card.slice(0, card.indexOf(">") + 1))
  );
  if (!cards.length) return [];

  const items = [];
  const claim = "Every project has a live demo and its code on GitHub";
  if (plainText(visible).includes(claim)) {
    items.push(`"${claim}" is not true while ${cards.length} placeholder project card(s) are listed.`);
  }
  if (/data-filter="/.test(visible)) {
    items.push("The project filter buttons count the placeholder cards as projects.");
  }
  return items;
}

function main() {
  require("./build-site");
  const dist = path.join(__dirname, "..", "dist");
  const files = fs
    .readdirSync(dist, { recursive: true })
    .map((name) => name.replace(/\\/g, "/"))
    .filter((name) => /\.(html|js|css|xml|txt)$/.test(name) && !name.startsWith("fonts/"));

  const found = [];
  const items = [];
  for (const file of files) {
    const text = fs.readFileSync(path.join(dist, file), "utf8");
    if (file.endsWith(".html")) {
      found.push(...scanHtml(text, file));
      items.push(...beforeLiveItems(text));
    } else {
      found.push(...scanCode(text, file));
    }
  }

  if (!found.length && !items.length) {
    console.log("Ready: no placeholders are left in the published files.");
    return;
  }

  console.log(`\nPlaceholders left: ${found.length}`);
  for (const item of found) {
    const note = item.unmarked
      ? " (yellow style without data-placeholder)"
      : item.commentOnly
        ? " (comment only)"
        : "";
    console.log(`  ${item.file}:${item.line}  ${item.text}${note}`);
  }
  if (items.length) {
    console.log("\nAlso fix before going live:");
    for (const item of items) console.log(`  - ${item}`);
  }
  console.log("\nNot ready to go live.");
  process.exitCode = 1;
}

module.exports = { scanHtml, beforeLiveItems };

if (require.main === module) main();

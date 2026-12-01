// Builds the optimised screenshots.
//
//   assets/screenshots/<name>.png|jpg   originals (never published)
//   img/projects/<name>-<width>.<type>  output (committed and published)
//
// Each screenshot is cropped to 16:10 from the top centre, the same area the
// cards and the hero preview show. It is then saved as AVIF and WebP in several
// widths, plus one JPEG for browsers that support neither. Nothing is enlarged.
//
// Only new or changed screenshots are rebuilt. The script owns img/projects/
// and removes files there that no original produces.
//
//   node scripts/build-images.js           build what has changed
//   node scripts/build-images.js --force   rebuild everything
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const sourceDir = path.join(root, "assets", "screenshots");
const outputDir = path.join(root, "img", "projects");
const manifestFile = path.join(sourceDir, "manifest.json");

const SETTINGS = {
  ratio: [16, 10],
  widths: [400, 640, 960, 1280],
  fallbackWidth: 640,
  avif: { quality: 55, effort: 6 },
  webp: { quality: 78, effort: 6, smartSubsample: true },
  jpg: { quality: 78, mozjpeg: true },
};

const readManifest = () =>
  fs.existsSync(manifestFile) ? JSON.parse(fs.readFileSync(manifestFile, "utf8")) : {};

// Changes when either the original or the settings above change.
const hashOf = (file) =>
  crypto.createHash("sha256").update(fs.readFileSync(file)).update(JSON.stringify(SETTINGS)).digest("hex");

function listSources() {
  const sources = fs.readdirSync(sourceDir).filter((file) => file !== "manifest.json");
  const names = new Set();
  return sources.sort().map((file) => {
    // Netlify paths are case-sensitive, so names are kept lowercase.
    const match = /^([a-z0-9]+(?:-[a-z0-9]+)*)\.(png|jpg)$/.exec(file);
    if (!match) throw new Error(`assets/screenshots/${file}: use a lowercase-with-hyphens name ending in .png or .jpg`);
    if (names.has(match[1])) throw new Error(`assets/screenshots: two files are called "${match[1]}"`);
    names.add(match[1]);
    return { name: match[1], file: path.join(sourceDir, file) };
  });
}

// Lists originals whose output is missing or out of date. Does not need sharp.
function findOutdated() {
  const manifest = readManifest();
  return listSources().filter(({ name, file }) => {
    const entry = manifest[name];
    return (
      !entry ||
      entry.hash !== hashOf(file) ||
      !entry.files.every((output) => fs.existsSync(path.join(outputDir, output)))
    );
  });
}

// The largest 16:10 area, centred horizontally and aligned to the top.
function cropFor(width, height) {
  const [x, y] = SETTINGS.ratio;
  const units = Math.floor(Math.min(width / x, height / y));
  return { left: Math.floor((width - units * x) / 2), top: 0, width: units * x, height: units * y };
}

function widthsFor(cropWidth) {
  const largest = Math.min(cropWidth, SETTINGS.widths[SETTINGS.widths.length - 1]);
  // A listed width very close to the largest one would be a near duplicate.
  return [...SETTINGS.widths.filter((width) => width < largest * 0.9), largest];
}

// The HTML to paste into the page for a new screenshot.
function markup(name, widths, fallback) {
  const set = (type) => widths.map((width) => `img/projects/${name}-${width}.${type} ${width}w`).join(", ");
  const height = (fallback * SETTINGS.ratio[1]) / SETTINGS.ratio[0];
  return [
    "<picture>",
    `  <source type="image/avif" srcset="${set("avif")}" sizes="SIZES">`,
    `  <source type="image/webp" srcset="${set("webp")}" sizes="SIZES">`,
    `  <img src="img/projects/${name}-${fallback}.jpg" alt="DESCRIBE THE SCREENSHOT" width="${fallback}" height="${Math.round(height)}" loading="lazy" decoding="async">`,
    "</picture>",
  ].join("\n");
}

async function buildOne(sharp, { name, file }) {
  const { width, height } = await sharp(file).metadata();
  const crop = cropFor(width, height);
  const widths = widthsFor(crop.width);
  const fallback = Math.min(SETTINGS.fallbackWidth, crop.width);
  const jobs = [
    ...widths.flatMap((size) => [
      { size, type: "avif" },
      { size, type: "webp" },
    ]),
    { size: fallback, type: "jpg" },
  ];

  const files = await Promise.all(
    jobs.map(async ({ size, type }) => {
      const output = `${name}-${size}.${type}`;
      const image = sharp(file)
        .extract(crop)
        .resize({ width: size, height: (size * SETTINGS.ratio[1]) / SETTINGS.ratio[0] | 0 })
        .flatten({ background: "#ffffff" });
      const format = type === "jpg" ? "jpeg" : type;
      await image[format](SETTINGS[type]).toFile(path.join(outputDir, output));
      return output;
    })
  );

  console.log(`\nBuilt ${name}. HTML for a new screenshot:\n${markup(name, widths, fallback)}`);
  return { hash: hashOf(file), files };
}

async function buildImages({ force = false } = {}) {
  const sources = listSources();
  const outdated = new Set((force ? sources : findOutdated()).map((source) => source.name));
  const previous = readManifest();
  const manifest = {};
  fs.mkdirSync(outputDir, { recursive: true });

  // Loaded only when there is something to build.
  const sharp = outdated.size ? require("sharp") : null;
  for (const source of sources) {
    manifest[source.name] = outdated.has(source.name) ? await buildOne(sharp, source) : previous[source.name];
  }

  const expected = new Set(Object.values(manifest).flatMap((entry) => entry.files));
  for (const file of fs.readdirSync(outputDir)) {
    if (!expected.has(file)) {
      fs.rmSync(path.join(outputDir, file));
      console.log(`Removed img/projects/${file}`);
    }
  }

  fs.writeFileSync(manifestFile, `${JSON.stringify(manifest, null, 2)}\n`);
  console.log(`Screenshots: ${outdated.size} built, ${sources.length - outdated.size} already up to date.`);
}

module.exports = { buildImages, findOutdated };

if (require.main === module) {
  buildImages({ force: process.argv.includes("--force") }).catch((error) => {
    console.error(error.message);
    process.exit(1);
  });
}

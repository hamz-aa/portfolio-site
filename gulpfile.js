const { src, dest, watch, series } = require("gulp");
const sass = require("gulp-sass")(require("sass"));
const purgecss = require("gulp-purgecss");

function buildStyles() {
  return src("sass/**/*.scss")
    .pipe(sass.sync({ outputStyle: "compressed" }).on("error", sass.logError))
    // JavaScript is scanned too, so classes that only scripts add are kept.
    // The safelist keeps selectors that PurgeCSS cannot detect in the files.
    .pipe(
      purgecss({
        content: ["*.html", "js/**/*.js"],
        safelist: {
          standard: [":focus-visible"],
          greedy: [/data-theme/, /data-motion/, /aria-/],
        },
      })
    )
    .pipe(dest("css"));
}

function watchTask() {
  watch(["sass/**/*.scss", "*.html", "js/**/*.js"], buildStyles);
}

exports.styles = buildStyles;
exports.default = series(buildStyles, watchTask);

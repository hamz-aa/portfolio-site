# Portfolio site

Hamza Ahmed's personal portfolio. Site address: https://personal-portfolio-up.netlify.app/, hosted on Netlify as a static site.

**Project rules are in [docs/RULES.md](docs/RULES.md). Read them before any work.** They cover workflow, commits and PRs, testing, placeholders and known issues.

## Current state

The new design is being built in parts on the `redesign` branch. `main` keeps the old site until the whole redesign is done. Built so far: foundation, navbar, hero, stats strip, About, Services, Skills, Projects, Process, Testimonials, FAQ and footer. Contact is a marked placeholder section. The testimonials are marked sample text.

- **Design reference:** [docs/design/portfolio-design.html](docs/design/portfolio-design.html), with its images in `docs/design/img/`. It is the source of truth for layout, copy, colours, type, breakpoints and behaviour. Do not edit it.
- It is a single-file preview, not production code. When building from it:
  - The first line is a wrapper from the preview tool. It sets `box-sizing`, `img{max-width:100%}`, a `[hidden]` rule and body defaults. Write a proper `<!doctype html>`, `<html lang="en">` and `<head>`, and carry over only the base styles the page needs.
  - Leave out the "Review notes" `<aside class="review">` and its CSS.
  - The project cards, filters and counts are rendered by JavaScript. Put the real project cards in the HTML so they work without JavaScript and can be indexed, then filter them with JavaScript.
  - The two MERN cards are placeholders with inline SVG illustrations.
  - The contact form only imitates sending.
  - It uses inline SVG icons and no GSAP, Typed.js or Font Awesome. It loads three fonts from Google Fonts.
  - It supports light and dark themes and `prefers-reduced-motion`. Keep both.

## Stack

- HTML, SASS compiled with Gulp (plus PurgeCSS) and vanilla JavaScript modules. No framework and no third-party scripts, styles or fonts.
- Design tokens are CSS custom properties in `sass/base/_tokens.scss`.
- Removing SASS and Gulp changes how the site is built, so confirm it with the owner before doing it.

## Folder structure

```
index.html       the page
js/              theme-init.js (runs in the head), main.js and modules/
sass/            SASS source: index.scss, _breakpoints, base/, components/
css/             index.css (built from sass/)
fonts/           self-hosted woff2 fonts and their licences
img/             published images: projects/ (generated, do not edit), icons/, profile.webp, og-image.png
assets/          screenshots/ (originals and manifest.json, not published)
robots.txt, sitemap.xml
utils/CV.pdf     downloadable CV
gulpfile.js      SASS build
docs/            RULES.md and design/ (the design reference)
netlify.toml     Netlify build command, publish folder and security headers
scripts/         build-images.js (screenshots), build-site.js (fills dist/), check-build.js (tests it) and check-launch.js (lists placeholders)
dist/            publish output (not committed)
.claude/skills/  accessibility, performance, seo, netlify-forms
```

## Run and build

Needs Node.js (checked with Node 24).

```bash
npm ci                 # install
npx gulp               # build images and CSS, then watch (Ctrl+C to stop)
npm run build:images   # build the screenshots that are new or changed
npm run build          # build images and CSS once, then dist/
npm test               # build dist/ and check links and published files
npm run check:launch   # list what is left before going live (fails while placeholders remain)
npx serve .            # local preview, in a second terminal
```

- `npm run check:launch` is only for going live. It is not part of `npm test`, and it is expected to fail until every placeholder is gone.
- `css/index.css` is committed and served as is. After a SASS change, rebuild and commit the CSS. Do not edit it by hand.
- `img/projects/` is built from `assets/screenshots/` and committed, like the CSS. See "Screenshots" in [docs/RULES.md](docs/RULES.md).
- PurgeCSS scans `*.html` and `js/`. Some selectors need the safelist in `gulpfile.js`. Check the built CSS after adding attribute selectors.
- The Content-Security-Policy in `netlify.toml` blocks inline scripts, `style` attributes, `<style>` blocks and files from other sites. A local server does not send these headers, so check the console on a Netlify deploy preview.
- Preview the design reference at `/docs/design/portfolio-design.html` on the same local server.
- Netlify publishes only `dist/` (see `netlify.toml`). Run `npm run build` to build it, and `npx serve dist` to preview what will be published. A new public file must be in the script's list. See "Publishing" in [docs/RULES.md](docs/RULES.md).

## Coding conventions

- Semantic HTML: one `h1`, headings in order, landmarks, real `<button>` and `<a>` elements.
- CSS: mobile first for new code (base styles for small screens, `min-width` queries to scale up). The design is written with `max-width` queries, so convert them and check that the result matches at each width. Use custom properties for colours and fonts. Use class selectors and avoid `!important`, except in the reduced-motion override.
- JavaScript: vanilla, `const` and `let`, small functions, a deferred script, no inline handlers. The page content must be readable and navigable without JavaScript.
- Match the existing style: 2-space indent, double quotes.
- Files and class names: lowercase with hyphens.
- Add a library only if the owner agrees.

## Quality bar

- **Mobile first.** Check at 360, 768, 1024 and 1440 px wide with no horizontal scroll.
- **Accessible.** WCAG 2.2 AA: keyboard use, visible focus, enough contrast in both themes, labelled form fields, alt text, reduced motion respected. Tap targets at least 44px, as in the design.
- **Fast.** Aim for Lighthouse mobile scores of 90 or more for performance, and 95 or more for accessibility, best practices and SEO. WebP or AVIF images with `width` and `height`, lazy loading below the fold, deferred JavaScript.
- **SEO.** Unique title, meta description, canonical URL, Open Graph tags, `robots.txt`, `sitemap.xml`, JSON-LD for the person. No placeholder values in meta tags or structured data.
- **No framework.**

## Workflow

While the redesign is in progress, its branches start from an up-to-date `redesign` and their pull requests target `redesign` (see [docs/RULES.md](docs/RULES.md)). Otherwise:

1. `git checkout main && git pull`
2. Create a branch for one feature, fix or major piece of work.
3. Build it, then create and run the tests it needs.
4. Commit and push the branch.
5. Do not use `gh`. Give the owner:
   - the manual PR link `https://github.com/hamz-aa/portfolio-site/compare/main...<branch>?expand=1` (take the owner and repo from `git remote -v`),
   - a PR title in its own copy-paste code block,
   - a PR body in its own copy-paste code block.
6. The owner opens and merges the PR and deletes the branch.

Write PR titles and bodies in plain words. No mentions of AI tools in commits, PRs, README or code comments. The full rules are in [docs/RULES.md](docs/RULES.md).

## Planned later work

- **CV download link:** wire the new design's "Download CV" button to `utils/CV.pdf` and check the file is current.
- **Email link:** wire the `mailto:` links and the "Copy" button, and confirm the address with the owner.
- **Contact form that really sends:** use **Netlify Forms**. It suits a static Netlify site and needs no backend (checked against the `netlify-forms` skill; not yet tested on this site).
  - Give the form `name="contact"`, `method="POST"` and `data-netlify="true"` in the static HTML. The design's form has no `name` yet.
  - Add a honeypot field (`netlify-honeypot="bot-field"`).
  - For sending with `fetch`, post URL-encoded data (not JSON) including `form-name`. Show success and error states, and check the response status.
  - In the Netlify dashboard, the owner enables form detection, redeploys, and sets up email notifications.
  - It cannot be tested on a plain local server. Test on a Netlify deploy preview or the live site.
  - Remove the "Design preview" message.

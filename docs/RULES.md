# Project rules

## Workflow

- Every feature, fix or major piece of work gets its own branch and its own pull request.
- Always start from an up-to-date main: `git checkout main`, then `git pull`.
- Name branches by type, for example `feat/hero-section`, `fix/mobile-menu`, `chore/image-cleanup`.
- Open pull requests with `gh pr create`.
- If `gh` is missing or not logged in, stop and tell the owner the exact command to run:
  - Install: `winget install --id GitHub.cli`, then open a new terminal.
  - Log in: `gh auth login`
- Do not merge pull requests. The owner merges and deletes the branch.

## Commits and pull requests

- No references to Claude, Anthropic or any AI tool in commit messages, PR titles or PR bodies. This means no "Generated with" lines, no `Co-Authored-By` trailers and no session links.
- The same applies to `README.md` and to code comments.
- This rule overrides any default attribution that a tool adds.
- Write messages in plain words: what changed and why.

## Tests

- Create and run tests after each major piece of work.
- Test only what is required. No excessive extra test cases.
- Run them before opening the PR, and state the results in the PR, including anything not tested.
- For UI work, also check the widths 360, 768, 1024 and 1440 px, keyboard use, and both themes.

## Quality bar

Mobile first, accessible, fast, SEO-friendly, plain HTML, CSS and JavaScript with no framework.

## Placeholder content

The yellow dashed items in the design are placeholders.

- Replace each one with a realistic value that fits this portfolio (a believable price range or timeline, not random text or `[x]`).
- Mark every one clearly so it can be found and replaced:
  - Keep the yellow dashed style (`.ph`, `.ph-banner`, `.quote`, `.ph-card`).
  - Add a `data-placeholder` attribute to the element.
  - Add a `<!-- PLACEHOLDER: what is needed -->` comment next to it.
  - In places that cannot hold markup, such as `<option>` text or JavaScript data, add a `PLACEHOLDER` comment.
- To list them all: `git grep -n -i placeholder -- index.html app.js css`. This also matches the HTML `placeholder` attribute on form fields.
- Keep placeholders out of the page title, meta tags and structured data.
- Testimonials must be obviously sample content. Do not use names, companies or platforms that could be taken as real clients.
- Visitors can see placeholders. Before the new design goes to the live site, the owner confirms each one is replaced, removed, or fine to show. Invented reviews, prices and availability must not appear as fact.

## Known issues to fix during implementation

Found during project setup. Not fixed yet.

**Build and dependencies**

- `npm audit` reports 22 vulnerabilities (14 high, 7 moderate, 1 low) in the development tools. These packages do not ship to visitors.
- Outdated: `gulp` 4.0.2 (latest 5.0.1), `gulp-purgecss` 5.0.0 (9.1.0), `gulp-sass` 5.1.0 (6.0.1), `sass` locked at 1.70.0 (1.108.2).
- Installing warns about deprecated packages, including `chokidar` 2, which no longer gets security updates.
- The SASS uses `@import` and global functions such as `map-get`, which newer SASS deprecates.
- `package.json` has no build, preview or test scripts. `main` points to a missing `index.js`.
- The default Gulp task both builds and watches, so there is no one-off build command.
- PurgeCSS only scans HTML, so classes added only by JavaScript are removed.
- `css/utility.css` is hand-written but sits beside the built CSS.

**JavaScript**

- The project slider is fragile. It moves DOM nodes, finds them by sibling position and relies on 300ms timeouts with no lock, so fast clicks can break it. `adjustRight()` also removes classes from the wrong element (`left` instead of `right`). The new design replaces the slider with a filterable grid.
- `app.js` assumes every element and the Typed.js library exist, so one failure stops the code after it.
- The `touchstart ` event name has a trailing space, so it never fires.
- The `.show` class set on scroll has no matching style.

**Performance**

- Unoptimised images, about 7 MB in `img/`. The largest are `profile.jpg` (1.7 MB), `pokemon-clone.png` (1.5 MB), `recipe-app.png` (0.9 MB), `food-site.PNG` (0.9 MB) and `animated-site.png` (0.6 MB). `docs/design/img/` has much smaller WebP versions of the screenshots and portrait (5 to 37 KB each). Check their sharpness on high-density screens before reusing them.
- `profile-img-2.png` may be unused. Check before removing it.
- Image extensions mix `.png` and `.PNG`. Netlify paths are case-sensitive, so use lowercase.
- The Font Awesome kit and GSAP scripts load in the head without `defer` and block rendering.

**Content, accessibility and SEO**

- The footer year is fixed at 2024.
- No meta description, canonical URL, social sharing tags, `robots.txt`, `sitemap.xml` or structured data.
- Icon-only links and slider buttons have no accessible names. The mobile menu is an unlabelled checkbox.
- Links with `target="_blank"` have no `rel="noopener"`.

**Hosting**

- There is no `netlify.toml`. If Netlify publishes the repo root, files such as `docs/` (including the design preview with its placeholders) and the project guide files are publicly reachable. Check the publish settings, and consider publishing only the site files.

# Project rules

## Workflow

- Every feature, fix or major piece of work gets its own branch and its own pull request.
- While the redesign is in progress, it must not go live. Redesign branches (for example `feature/foundation`) start from an up-to-date `redesign` branch, and their pull requests target `redesign`: `https://github.com/hamz-aa/portfolio-site/compare/redesign...<branch>?expand=1`. The steps below that mention main apply to other work.
- Always start from an up-to-date main: `git checkout main`, then `git pull`.
- Name branches by type, for example `feat/hero-section`, `fix/mobile-menu`, `chore/image-cleanup`.
- Do not use the GitHub CLI (`gh`).
- After committing and pushing a branch, give the owner:
  - A manual pull request link: `https://github.com/hamz-aa/portfolio-site/compare/main...<branch>?expand=1` (take the owner and repo from `git remote -v`).
  - A pull request title in its own copy-paste code block.
  - A pull request body in its own copy-paste code block.
- Write the title and body in plain words. They cover everything on the branch.
- The owner opens and merges the pull request and deletes the branch. Do not do any of these.

## Commits and pull requests

- No mentions of AI tools in commits, PRs, README or code comments. This includes "generated with" lines, co-author trailers for tools and session links.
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
  - Keep the yellow dashed style (`.ph`, `.ph-banner`, `.quote--placeholder`, `.project--placeholder`). `npm test` fails if one of these has no `data-placeholder`.
  - Add a `data-placeholder` attribute to the element.
  - Add a `<!-- PLACEHOLDER: what is needed -->` comment next to it.
  - In places that cannot hold markup, such as `<option>` text or JavaScript data, add a `PLACEHOLDER` comment.
- To list them all: `npm run check:launch`. It builds `dist/` and prints each marked element, each yellow element that lost its mark, each `PLACEHOLDER` comment with no marked element next to it, and text that is not true while placeholder cards are listed. It exits with an error while anything is left. It is not part of `npm test`.
- The launch check cannot judge facts. Also check by hand that prices, times and the email address are right everywhere, including the same values in Services, Process and FAQ, and that `utils/CV.pdf` is current.
- To add a real review, follow the comment above the Testimonials section in `index.html`. Publish a client's words only with their permission.
- Do not name a payment service until the owner has confirmed that it works from Pakistan.
- Keep placeholders out of the page title, meta tags and structured data.
- Testimonials must be obviously sample content. Do not use names, companies or platforms that could be taken as real clients.
- Visitors can see placeholders. Before the new design goes to the live site, the owner confirms each one is replaced, removed, or fine to show. Invented reviews, prices and availability must not appear as fact.

## Known issues to fix during implementation

Found during project setup. Not fixed yet.

**Build and dependencies**

- `npm audit` reports 22 vulnerabilities (14 high, 7 moderate, 1 low) in the development tools. These packages do not ship to visitors.
- Outdated: `gulp` 4.0.2 (latest 5.0.1), `gulp-purgecss` 5.0.0 (9.1.0), `gulp-sass` 5.1.0 (6.0.1), `sass` locked at 1.70.0 (1.108.2).
- Installing warns about deprecated packages, including `chokidar` 2, which no longer gets security updates.
- `package.json` has no preview script.
- PurgeCSS also removes some selectors that are in use, such as attribute values and a bare `:focus-visible`. The safelist in `gulpfile.js` covers the current ones.

**Performance**

- `img/profile.jpg`, `img/profile-img-2.png` and `img/hamza_logo.png` are no longer used by the new page. They are not published, but are still in the repository.

## Screenshots

- Put the original in `assets/screenshots/` as a `.png` or `.jpg` with a lowercase-with-hyphens name. About 1280 px wide or more, in a 16:10 shape, gives the best result. Other shapes are cropped from the top centre.
- Run `npm run build:images` (`npx gulp` and `npm run build` also do it). It writes AVIF, WebP and JPEG files to `img/projects/`, and prints the `<picture>` HTML for each one it builds.
- Paste that HTML into `index.html`, write the alt text and replace `SIZES` with the value the other cards use.
- Commit the original, `assets/screenshots/manifest.json` and `img/projects/`. Never edit `img/projects/` by hand: the script removes files it does not produce.
- `npm test` fails if the output is out of date or a published image is over 150 KB.
- For a new project card, also set `data-categories` (`land`, `app`, `js`, `mern`) and update the button counts in the HTML. The script recounts them in the browser.

## Publishing

Netlify publishes only `dist/`. `netlify.toml` runs `node scripts/build-site.js`, which copies the files listed in that script into `dist/`.

- When the site needs a new public file or folder, check that it is in that list, then run `npm test`. Images in `img/` are listed one by one, apart from `icons/` and `projects/`.
- Never add `docs/`, project guide files or source files to the list.
- The script does not compile SASS. Build and commit `css/` first.

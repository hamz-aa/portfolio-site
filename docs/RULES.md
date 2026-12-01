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
- The launch check cannot judge facts. Also check by hand that prices, times and the email address are right everywhere, including the same values in Services, Process, FAQ and Contact (reply time, start date and budget ranges), and that `utils/CV.pdf` is current.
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

## Contact form

The form is in `index.html` and uses Netlify Forms.

**How it works**

- Netlify reads the static HTML at deploy time. It needs `name="contact"`, `method="POST"`, `data-netlify="true"` and the hidden `form-name` input with the same name. Do not create or rename the form with JavaScript.
- Spam: Netlify's built-in filter, plus a trap field named `bot-field`, which stays inside `<p hidden>`. The form has both `netlify-honeypot` (the spelling in Netlify's documentation) and `data-netlify-honeypot`. No captcha or other third-party script.
- With JavaScript, `js/modules/contact-form.js` posts URL-encoded data to `/`. JSON is not accepted by Netlify. Any response that is not successful shows an error with an email link, and keeps what was typed.
- Without JavaScript, the browser posts to `/thank-you`, which is `thank-you.html`. That page is `noindex` and is not in `sitemap.xml`. Do not block it in `robots.txt`, or search engines cannot see the `noindex`.
- The checks in the browser only help the visitor. They can be bypassed, so treat every submission as untrusted. Never log or store what visitors type.
- The security headers already allow it (`form-action 'self'`, `connect-src 'self'`). Keep both limited to `'self'`.

**To add a field**

1. Add it inside the form in `index.html` with a unique `name`, a `<label for>`, the right `type` and `autocomplete`, and a `maxlength` for text. Use the `field` classes. A dropdown without an error line also takes `field--select`.
2. To require it, add `required`, an error line `<p class="field__error" id="<field id>-error"></p>`, point `aria-describedby` at that id, and add a message to `rules` in `js/modules/contact-form.js`, using the field's `name`. Keep messages short enough for one line.
3. Both ways of sending include the new field automatically. Run `npm test`, deploy, and send a test message. Renaming a field hides its older entries in the Netlify dashboard.

**Netlify dashboard** (settings live there, not in code)

1. Open the site, go to **Forms** and select **Enable form detection**.
2. Deploy again. Detection applies from the next deploy. The `contact` form should then be listed under **Forms**.
3. Go to **Forms > Submission notifications**, select **Add notification**, choose the email option, pick the `contact` form, enter the address and save.
4. If the address does not belong to a Netlify team member, open the confirmation email sent to it and select **Confirm**. Nothing is sent to it before that.

**Testing**

- A local server cannot receive submissions. Some, such as `npx serve`, may not answer a POST the way Netlify does, so a success or error there proves nothing.
- After each change to the form, send a real message on the deployed site and check that it appears in the dashboard and arrives by email. A success message alone is not proof. If it is missing, look in the spam submissions list.
- Netlify's documentation does not say whether deploy previews accept submissions. Check the dashboard rather than assuming.

## Publishing

Netlify publishes only `dist/`. `netlify.toml` runs `node scripts/build-site.js`, which copies the files listed in that script into `dist/`.

- When the site needs a new public file or folder, check that it is in that list, then run `npm test`. Images in `img/` are listed one by one, apart from `icons/` and `projects/`.
- Never add `docs/`, project guide files or source files to the list.
- The script does not compile SASS. Build and commit `css/` first.

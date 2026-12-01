# Portfolio Site

Hamza Ahmed's personal portfolio: a static site built with HTML, SASS (compiled with Gulp) and vanilla JavaScript, hosted on Netlify. The new design is complete on the `redesign` branch. Before it goes live, the team works through [`docs/LAUNCH-CHECKLIST.md`](docs/LAUNCH-CHECKLIST.md). The design reference is in [`docs/design/portfolio-design.html`](docs/design/portfolio-design.html).

Site: [https://personal-portfolio-up.netlify.app/](https://personal-portfolio-up.netlify.app/)

## Run it locally

You need Node.js 24 (see `.nvmrc`).

```bash
npm ci        # install
npx gulp      # build the images and CSS, then watch for changes (Ctrl+C to stop)
npm test      # build dist/ and check links and published files
npm run check:launch   # list placeholders left before going live
npx serve .   # preview, in a second terminal
```

A local server such as `npx serve` does not send the security headers and cannot receive the contact form.

`css/index.css` is built from `sass/` and committed, so rebuild it after changing SASS. Project screenshots work the same way: add the original to `assets/screenshots/`, run `npm run build:images` and commit the result.

## Publishing

Netlify publishes only the `dist/` folder. It is built by `node scripts/build-site.js`, which copies the website files listed in that script. Add any new public file to that list. Security and caching headers are in `netlify.toml`.

## Rules

- One branch and one pull request for each feature, fix or major piece of work. Start from an up-to-date `main`, or from `redesign` while the new design is not live.
- After pushing a branch, share a manual pull request link, title and description. Do not use the GitHub CLI. The owner opens and merges the pull request.
- Create and run the tests each major piece of work needs, without extra ones.
- Mobile first, accessible, fast and SEO-friendly. No framework.
- Placeholder content must be realistic and clearly marked.

Full details and known issues: [`docs/RULES.md`](docs/RULES.md).

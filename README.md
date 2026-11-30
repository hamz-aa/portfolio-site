# Portfolio Site

Hamza Ahmed's personal portfolio: a static site built with HTML, SASS (compiled with Gulp) and vanilla JavaScript, hosted on Netlify. A redesign in plain HTML, CSS and JavaScript is planned. The design reference is in [`docs/design/portfolio-design.html`](docs/design/portfolio-design.html).

View Live Site: [https://hamza-ahmed-cs.netlify.app/](https://hamza-ahmed-cs.netlify.app/)

## Run it locally

You need Node.js.

```bash
npm ci        # install
npx gulp      # build the CSS and watch for changes (Ctrl+C to stop)
npx serve .   # preview, in a second terminal
```

`css/index.css` is built from `sass/` and committed, so rebuild it after changing SASS.

## Rules

- One branch and one pull request for each feature, fix or major piece of work. Start from an up-to-date `main`.
- Open pull requests with `gh pr create`. The owner merges them.
- Create and run the tests each major piece of work needs, without extra ones.
- Mobile first, accessible, fast and SEO-friendly. No framework.
- Placeholder content must be realistic and clearly marked.

Full details and known issues: [`docs/RULES.md`](docs/RULES.md).

# Launch checklist

Everything the team has to decide before the new site goes live. Write a decision in the last column: **keep** (it is true), **change to ...** or **remove**.

- Values were read from the pages on 1 December 2026. Run `npm run check:launch` for the current list and line numbers.
- It reports 35 entries: 34 marked items and 1 comment (the budget ranges). All 35 are in the tables below.
- When a value is confirmed, also remove its yellow style, `data-placeholder` and `PLACEHOLDER` comment. See "Placeholder content" in [RULES.md](RULES.md).

## Placeholders

Rows with the same **Group** letter must agree with each other.

### Hero

| # | Item | Current value | Group | Decision |
| --- | --- | --- | --- | --- |
| 1 | Start date | from January 2027 | A | |

### Stats strip

| # | Item | Current value | Group | Decision |
| --- | --- | --- | --- | --- |
| 2 | Fourth fact, number | 24h | B | |
| 3 | Fourth fact, label | typical reply time (to be confirmed) | B | |

### About

| # | Item | Current value | Group | Decision |
| --- | --- | --- | --- | --- |
| 4 | English level | (professional) | | |
| 5 | Working hours | Mon to Fri, 10:00 to 19:00 (UTC+5) | | |

### Services

| # | Item | Current value | Group | Decision |
| --- | --- | --- | --- | --- |
| 6 | Websites and landing pages, price | $150 | | |
| 7 | Websites and landing pages, time | 5 to 7 days | C | |
| 8 | React front ends, price | $250 | | |
| 9 | React front ends, time | 7 to 14 days | | |
| 10 | MERN apps, price | $500 | | |
| 11 | MERN apps, time | 3 to 5 weeks | D | |
| 12 | Python and Django, price (also confirm the card's wording) | $350 | | |
| 13 | Python and Django, time | 2 to 4 weeks | | |
| 14 | AI and automation, price (also confirm the card's wording) | $200 | | |
| 15 | AI and automation, time | 7 to 14 days | | |
| 16 | Fixes, price and hourly rate | $30, or $12 an hour | E | |

### Projects

| # | Item | Current value | Group | Decision |
| --- | --- | --- | --- | --- |
| 17 | MERN card: drawing, text, features, tags and both links | Full Stack Video Sharing App, with "[Live demo URL]" and "[GitHub URL]" | F | |
| 18 | MERN card: drawing, text, features, tags and both links | Full Stack Social Media App, with "[Live demo URL]" and "[GitHub URL]" | F | |
| 19 | Note under the cards | Add 1 or 2 original or client projects here | F | |

The CV links to `github.com/hamz-aa/full-stack-youtube-clone` and `github.com/hamz-aa/full-stack-social-media-app`. Both addresses answered on 1 December 2026. Their contents were not checked, and no live demo address was found for either.

### Process

| # | Item | Current value | Group | Decision |
| --- | --- | --- | --- | --- |
| 20 | Revision rounds | 2 rounds | G | |
| 21 | Support after launch | for 14 days after launch | | |

### Testimonials

| # | Item | Current value | Group | Decision |
| --- | --- | --- | --- | --- |
| 22 | Banner | PLACEHOLDER · sample text, to be replaced with real client reviews | H | |
| 23 | Review 1 (communication), with name and role | Sample text: a client describes how clear the updates were and how easy it was to ask questions during the project. / Client name / Role and type of business | H | |
| 24 | Review 2 (quality), with name and role | Sample text: a client describes how the finished site looks and works, including on phones. / Client name / Role and type of business | H | |
| 25 | Review 3 (timing), with name and role | Sample text: a client describes whether the work arrived on the agreed date and what happened after launch. / Client name / Role and type of business | H | |

Publish a client's words only with their permission. If there are no real reviews yet, remove the whole section.

### FAQ

| # | Item | Current value | Group | Decision |
| --- | --- | --- | --- | --- |
| 26 | Landing page time | 5 to 7 days | C | |
| 27 | Full stack app time | 3 to 5 weeks | D | |
| 28 | Lowest starting price | $30 | E | |
| 29 | Where you work | direct messages or a freelance platform | | |
| 30 | Reply time | 24 hours | B | |
| 31 | Payment terms | part upfront and the rest at agreed milestones | | |
| 32 | Revision rounds | 2 rounds | G | |

Do not name a payment service until it is confirmed to work from Pakistan.

### Contact

| # | Item | Current value | Group | Decision |
| --- | --- | --- | --- | --- |
| 33 | Reply time | within 24 hours | B | |
| 34 | Start date | from January 2027 | A | |
| 35 | Budget ranges (dropdown) | Under $200 / $200 to $500 / Over $500 | | |

## Content that is not marked yellow

The launch check cannot find these. Rows 36 and 37 are the only ones it mentions.

| # | Issue | Current value | Decision |
| --- | --- | --- | --- |
| 36 | The claim is not true while the two sample projects are listed (Projects) | "Every project has a live demo and its code on GitHub." | |
| 37 | Filter buttons count the sample projects | All 11, Websites 6, Web apps 5, JavaScript 4, MERN 2 | |
| 38 | The CV is out of date (`utils/CV.pdf`, public through "Download CV") | Headline "Web Developer"; "Proficient beginner"; says it is looking for an internship, while the site offers freelance work; does not mention Django or AI work | |
| 39 | The CV shows a phone number. Anyone can download it | A mobile number is at the top of the CV. The site itself shows none | |
| 40 | The CV and the site disagree about the MERN apps | The CV says both are built. The site shows them as samples | |
| 41 | Education years may be outdated (About, and the CV) | "BS Computer Science, 2021 to 2025" | |
| 42 | Still described as a student, after the end year above | "I'm a computer science student and full stack developer." | |
| 43 | Grade may be outdated (stats strip, and the CV) | "3.85 CGPA ... (to semester 7)" | |
| 44 | The start date is very close | "from January 2027" is next month as of 1 December 2026. It will look stale soon after | |
| 45 | Project count and tools (stats strip and About) | "9 projects built" and "nine projects with HTML, CSS, JavaScript and SCSS". No project card lists SCSS, and the number changes if projects are added | |
| 46 | Project descriptions were drafts in the design. Check each against the real project | Text on the nine project cards | |
| 47 | Promises that are not marked as placeholders | "Every project starts with a free chat"; "a fixed scope, price and timeline in writing"; "I give a fixed quote"; "no surprise charges"; "Deployed and documented"; "test across screen sizes" | |
| 48 | Skills and services to confirm | Everything listed under Skills and Services, including Django, AI work and Figma to code | |
| 49 | UI clones show other companies' branding | Apple Clone and Pokemon Clone screenshots. They are labelled "UI clone" | |
| 50 | Contact email, used in several places and in the CV | jhamzaahmed@gmail.com | |

## Technical checks on launch day

These need the deployed site. None of them can be done on a local server.

- [ ] Netlify: enable form detection, deploy again, and add the email notification. See "Contact form" in [RULES.md](RULES.md).
- [ ] Send a real message, with and without JavaScript. It must show in the Netlify dashboard and arrive by email.
- [ ] Check the headers, the HTTPS redirect and the 404 page. See "Headers and caching" in [RULES.md](RULES.md).
- [ ] Open the browser console on every page. There should be no Content-Security-Policy errors.
- [ ] Paste the address into a link preview tool, such as LinkedIn Post Inspector, and check the title, text and image.
- [ ] Check the structured data with the Rich Results Test or validator.schema.org.
- [ ] Add the site to Google Search Console and submit `sitemap.xml`.
- [ ] Try it on a real iPhone (Safari) and a real Android phone, and in Firefox.
- [ ] Download the CV from the live site and read it.

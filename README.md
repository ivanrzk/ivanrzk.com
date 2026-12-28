# Ivan Raczkowski — Personal Website

Static personal website for Ivan Raczkowski, focused on security leadership, DevOps, resilient infrastructure, and professional experience. The site is English only. “How I work” pairs six areas of experience with conceptual diagrams.

## Structure

- `index.html` — single-page website, metadata, and content.
- `css/modern.css` — visual system and responsive layout.
- `js/modern.js` — navigation, Rosario local time and interactive diagrams.
- `img/ivan-raczkowski-404.jpg` and `img/ivan-raczkowski-1080.jpg` — responsive portraits for the home page. Keep the original photo outside the public archive.
- `fonts/` — locally served fonts and their OFL licenses.
- `cv.html` and `css/cv.css` — printable CV.
- `Ivan-Raczkowski-CV.pdf` — downloadable CV linked from the site.
- `.github/agents/`, `.github/skills/`, and `.github/prompts/` — reusable website and public-profile review guidance.

No build step or JavaScript framework is required. For a private local review, serve the public files on localhost, or open `index.html` locally for a quick review. Check the site at 320px, 390px, 768px, and desktop widths before publishing.

## Design and content

“How I got here” gives each position its own date, employer and title. Teaching overlaps the technical roles. The Miracle Devs entries distinguish joining as a DevOps engineer, taking the lead in 2022 and the current combined role. The six diagrams cover infrastructure as code, CI/CD, DevSecOps, risk treatment, AI governance and post-quantum migration planning. The last two explain current areas of focus.

This local proposal uses a graphite canvas, a framed color portrait and locally hosted type. Open `index.html` directly. Run `node --check js/modern.js` and `git diff --check` before sharing. The SVG background depicts no live network. The animation runs by default, stops off screen and respects reduced motion. Each expertise topic pairs the text with a process diagram, placed inline on small screens.

The site keeps older credentials in the public list without expiry labels or dates, as requested by the owner. The heading describes the list as a career record; it does not claim that every item is current. Source status remains in `docs/CONTENT-SOURCES.md` and `ADDENDUM.md`. Individual credential links are omitted because their exact URLs have not been confirmed; the Credly wallet is linked once.

The owner confirmed the current title as Head of DevOps and Information Security Manager. Use that wording ahead of older titles in source documents. Do not add unverified outcomes, roles, or credentials.

## Quality workflow

1. Check local assets, internal anchors, CV download, and external links.
2. Review mobile navigation, keyboard focus, reduced motion, and reflow at narrow widths.
3. Run `git diff --check` and update `CHANGELOG.md` and `ADDENDUM.md` for meaningful changes.
4. Record any browser or source-validation limits rather than marking them as passed.

See [content sources](docs/CONTENT-SOURCES.md), [UX/UI checklist](docs/UX-UI-CHECKLIST.md), and [decisions](docs/DECISIONS.md).


## Navigation and search

As the reader scrolls down, the page checks all crossed topic headings before expanding them. Desktop uses a sticky diagram, mobile keeps each diagram inline. At 740px and below, the Credentials link navigates to the closed list and the reader can open it manually. Explicit choices last for the page visit. The system setting for reduced motion disables automatic opening. The original disclosures work without JavaScript.

Serve the home page and printable CV with img/ir.svg, img/share.png, robots.txt and sitemap.xml. The sitemap lists both canonical pages. The origin robots file only advertises the sitemap. Preserve existing edge policies. After publishing, verify public responses and preview https://ivanrzk.com/ in LinkedIn Post Inspector. Local verification cannot establish a public crawler cache refresh.

## Public archive

Package only the public files from the approved commit. Keep the archive outside the repository.

```sh
git archive -o ../ivanrzk-public.zip HEAD -- index.html cv.html css/modern.css css/cv.css js/modern.js fonts/anton.woff2 fonts/anton-OFL.txt fonts/manrope.woff2 fonts/manrope-OFL.txt fonts/ibmplexmono.woff2 fonts/ibmplexmono-OFL.txt img/ir.svg img/share.png img/ivan-raczkowski-404.jpg img/ivan-raczkowski-1080.jpg robots.txt sitemap.xml "Ivan-Raczkowski-CV.pdf"
```

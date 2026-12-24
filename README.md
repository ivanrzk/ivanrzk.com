# Ivan Raczkowski — Personal Website

Static personal website for Ivan Raczkowski, focused on security leadership, DevOps, resilient infrastructure, and professional experience. English is the default. Keep the Spanish translation in es.html in sync with index.html.

## Structure

- `index.html` — single-page website, metadata, and content.
- `css/modern.css` — visual system and responsive layout.
- `js/modern.js` — navigation, Rosario local time and interactive diagrams.
- `img/profile-optimized.jpg` — portrait.
- `fonts/` — locally served fonts and their OFL licenses.
- `cv.html` and `css/cv.css` — printable CV.
- `Ivan-Raczkowski-CV.pdf` — downloadable CV linked from the site.
- `.github/agents/`, `.github/skills/`, and `.github/prompts/` — reusable website and public-profile review guidance.

No build step or JavaScript framework is required. For a private local review, serve the public files on localhost, or open `index.html` locally for a quick review. Check the site at 320px, 390px, 768px, and desktop widths before publishing.

## Design and content

This local proposal uses a graphite canvas, a framed color portrait and locally hosted type. Open `index.html` directly. Run `node --check js/modern.js` and `git diff --check` before sharing. The SVG background depicts no live network. The animation runs by default, stops off screen and respects reduced motion. Each expertise topic pairs the text with a process diagram, placed inline on small screens.

The site keeps older credentials in the public list without expiry labels or dates, as requested by the owner. The heading describes the list as a career record; it does not claim that every item is current. Source status remains in `docs/CONTENT-SOURCES.md` and `ADDENDUM.md`. Individual credential links are omitted because their exact URLs have not been confirmed; the Credly wallet is linked once.

For content edits, use the local CV summary as the primary source and public profile material only as a cross-check. Do not add unverified outcomes, roles, or credentials.

## Quality workflow

1. Check local assets, internal anchors, CV download, and external links.
2. Review mobile navigation, keyboard focus, reduced motion, and reflow at narrow widths.
3. Run `git diff --check` and update `CHANGELOG.md` and `ADDENDUM.md` for meaningful changes.
4. Record any browser or source-validation limits rather than marking them as passed.

See [content sources](docs/CONTENT-SOURCES.md), [UX/UI checklist](docs/UX-UI-CHECKLIST.md), and [decisions](docs/DECISIONS.md).


## Navigation and search

As the reader scrolls down, the expertise disclosures open in place. Desktop uses a sticky diagram, mobile keeps each diagram inline. Explicit choices last for the page visit. The system setting for reduced motion disables automatic opening. The original disclosures work without JavaScript.

Serve the home page and printable CV with img/ir.svg, img/share.png, robots.txt and sitemap.xml. The sitemap lists all three canonical pages. The origin robots file only advertises the sitemap. Preserve existing edge policies. After publishing, verify public responses and preview https://ivanrzk.com/ in LinkedIn Post Inspector. Local verification cannot establish a public crawler cache refresh.

## Public archive

Package only the public files from the approved commit. Keep the archive outside the repository.

```sh
git archive -o ../ivanrzk-public.zip HEAD -- index.html es.html cv.html css/modern.css css/cv.css js/modern.js fonts/anton.woff2 fonts/anton-OFL.txt fonts/manrope.woff2 fonts/manrope-OFL.txt fonts/ibmplexmono.woff2 fonts/ibmplexmono-OFL.txt img/ir.svg img/share.png img/profile-optimized.jpg robots.txt sitemap.xml "Ivan-Raczkowski-CV.pdf"
```

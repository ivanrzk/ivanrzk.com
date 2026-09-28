# Ivan Raczkowski — Personal Website

Static personal website for Ivan Raczkowski, focused on security leadership, DevOps, resilient infrastructure, and professional experience. The public site is in English.

## Structure

- `index.html` — single-page website, metadata, and content.
- `css/modern.css` — visual system and responsive layout.
- `js/modern.js` — mobile navigation, header state, and back-to-top control.
- `img/profile-optimized.jpg` — portrait.
- `img/hero-topology.svg` — original DevOps-inspired hero artwork.
- `cv.html` and `css/cv.css` — printable CV.
- `CV de Ivan Raczkowski - actualizado.pdf` — downloadable CV linked from the site.
- `.github/agents/`, `.github/skills/`, and `.github/prompts/` — reusable website and public-profile review guidance.

No build step or JavaScript framework is required. Serve the repository with any static HTTP server, or open `index.html` locally for a quick review. Check the site at 320px, 390px, 768px, and desktop widths before publishing.

## Design and content

The visual system uses navy, cobalt, and ice blue with pale blue-gray content surfaces. The hero artwork is a local SVG showing a stylized source-to-observe delivery flow. It adds no external request or image license dependency.

The site keeps older credentials in the public list without expiry labels or dates, as requested by the owner. The heading describes the list as a career record; it does not claim that every item is current. Source status remains in `docs/CONTENT-SOURCES.md` and `ADDENDUM.md`. Individual credential links are omitted because their exact URLs have not been confirmed; the Credly wallet is linked once.

For content edits, use the local CV summary as the primary source and public profile material only as a cross-check. Do not add unverified outcomes, roles, or credentials.

## Quality workflow

1. Check local assets, internal anchors, CV download, and external links.
2. Review mobile navigation, keyboard focus, reduced motion, and reflow at narrow widths.
3. Run `git diff --check` and update `CHANGELOG.md` and `ADDENDUM.md` for meaningful changes.
4. Record any browser or source-validation limits rather than marking them as passed.

See [content sources](docs/CONTENT-SOURCES.md), [UX/UI checklist](docs/UX-UI-CHECKLIST.md), and [decisions](docs/DECISIONS.md).

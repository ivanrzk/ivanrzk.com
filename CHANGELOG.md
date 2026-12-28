# Changelog

All notable changes to this project are documented here.

## [Unreleased]

### Mobile layout and scrolling

- Increase the portrait size on screens up to 740px wide.
- Check crossed topic headings together so fast scrolling can reveal several topics at once.
- Keep credentials closed on mobile until the reader opens them, including after following the Credentials link.

### DevOps and information security leadership

- Align the website, structured data, printable CV and download with the owner’s Head of DevOps and Information Security Manager title.
- Emphasize the transition from network automation to DevOps, DevSecOps and ISO 27001 governance. Cover AI oversight and post-quantum readiness as current areas of focus.

### 2026-12-27 · Editorial review

- Give each role its own timeline entry, with dates in years and teaching shown alongside the technical roles.
- Link the 2018 MikroTik User Meeting talk on OpenDNS under NeuralSoft.
- Distinguish joining Miracle Devs, taking the DevOps lead and the current combined role.

### 2026-12-27 · English profile

- Remove the Spanish home page, alternate language links, menu translations and sitemap entry.
- Pair each of the six “How I work” topics with a diagram, from infrastructure as code and CI/CD through AI governance and cryptographic risk assessment.

### 2026-12-27 · Profile portrait

- Use the owner's photo with two responsive JPEG sizes and the existing circular frame.
- Update the Person image and public archive list. Keep the social card unchanged.

### Navigation and motion

- Render link arrows with inline SVG so iOS displays them in the link color without emoji styling.

- Remove the motion toggle while preserving automatic reading, offscreen suspension and system motion preferences.

### Publication candidate

- Use “Security belongs in the way we build.” on the home page and in the social card.
- Include Rosario’s UTC offset next to the local clock and invite readers to discuss a concrete decision by email.

### Guided reading and discovery

- Added the IR favicon, large social preview, canonical CV URL, sitemap and profile metadata.
- Open expertise and training disclosures during reading. Keep manual choices and original typography.
- Follow the current topic with its diagram on larger screens and keep the mobile examples inline.

### Hero typography

- Restored the previous headline with italic emphasis. The name and current position now sit together beneath it.

### Security and governance revision

- Restored the current-role introduction and original position descriptions.
- Replaced the red backdrop with subdued SVG routes and a pause control.
- Added five illustrated examples covering release controls, authorization, risk treatment, AI oversight and network recovery.

### Local portrait proposal

- Replaced the slogan with the owner’s name and a first-person introduction.
- Added interactive technical diagrams, a local clock and an expandable career credential record.
- Added local fonts and reduced-motion styles.

### 2026-09-28 website and agent refresh

- Reworked the site into a navy, cobalt, and ice-blue editorial design with clearer first-screen positioning and stronger contact paths.
- Added an original SVG DevOps pipeline background to the hero and removed the generic code-photo backdrop from the page.
- Refined the 320px-to-desktop layout, mobile menu behavior, keyboard Escape handling, and native anchor navigation.
- Kept all previously displayed older credentials in the public list without expiry labels or credential dates, following the owner's preference. Replaced repeated wallet links with one accurate public Credly link.
- Updated the website modernizer and LinkedIn reviewer agents, responsive-site skill, and modernization prompt to clarify source handling, browser availability, and mobile validation.
- Updated project documentation for the visual direction and credential presentation.

### Validation note

- `git diff --check`, local asset paths, and SVG parsing were checked. Edge headless launched but produced no screenshot or DOM output in this environment, so visual viewport checks remain to be completed in an interactive browser.

### Added

- Added project planning and source documentation under `docs/`.
- Added `ADDENDUM.md` for source notes, claims, assets, and decisions.
- Added this changelog for implementation traceability.

### Validation

- Confirmed that all documentation paths linked from `README.md` exist.
- Confirmed that the custom agent, skill, and prompt frontmatter is present.

### Content

- Added the public Credly badge wallet as a certification validation source.
- Recorded visible badge expiration and candidate states so future UI copy does not imply that every badge is current.

### Browser Review

- Added a dedicated `LinkedIn Website Reviewer` agent and reusable review prompt for the integrated visible Playwright browser.
- Removed the unused local Node/Playwright helper and package manifest; the active workflow is provided by the integrated browser tool.

### Environment

- Removed the obsolete local Node/Playwright instructions from `README.md` after switching to the integrated browser workflow.

### Website

- Replaced the generic single-page content with an executive security and DevOps profile based on the CV, LinkedIn, and Credly sources.
- Added source-backed focus areas, credentials with status context, career timeline, featured OpenDNS work, and contact CTAs.
- Added SEO metadata, Open Graph metadata, Person JSON-LD, functional CV/LinkedIn/GitHub/Credly links, and accessible navigation markup.
- Replaced the old visual system with a responsive editorial-technology design using the existing profile and hero assets.
- Simplified JavaScript to mobile navigation, theme persistence, smooth anchors, accessible reveals, and back-to-top behavior.

### Browser Validation

- Verified at 390px in the integrated browser: menu opens, `aria-expanded` updates, dark theme toggles, image loads, and horizontal overflow is absent.
- Verified at 1440px: page loads without failed requests or horizontal overflow; internal anchors and external link security attributes are valid.
- Verified mobile theme behavior after reload: light/dark state persists, the mobile menu opens, and Escape closes it.
- Generated an updated A4 CV PDF from the printable `cv.html` document and connected it to the website download action.
- Simplified the site to one dark theme by removing the theme toggle, theme persistence, and light-theme CSS branch.
- Removed ITIL V3 Foundation from the public credential lists and regenerated the downloadable PDF because it was not corroborated by the available public sources or an attached certificate.
- Removed the optional Featured work/OpenDNS section to keep the public site focused on positioning, credentials, experience, and contact.
- Fixed the hero `Scroll to explore` cue overlapping the primary CTA by moving it into normal document flow and shortening the CTA to `Get in touch`.

### Certificates and CV

- Added the `certificates/` attachment pack with status-based folders and a checklist of PDFs still needed.
- Corrected the CV credential section to preserve expired badges and distinguish current, candidate, public badge, and pending credentials.
- Kept AZ-900 out of the confirmed credentials until its original certificate is provided; AZ-900 is Azure Fundamentals, while the documented Microsoft security credential is commonly SC-900.

### Changed

- Established the rule that every meaningful implementation batch updates `README.md`.

### Pending

- Desktop/tablet visual review, automated UI smoke test, and Lighthouse/accessibility review.

## Bilingual profile refresh

Added Spanish navigation and content, project examples, speaking history and a revised two-page English CV. Updated the sitemap and public archive list.

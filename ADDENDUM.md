# Project Addendum

## Purpose

This file records context and decisions that complement the CV without changing its source content.

## Initial Baseline

The existing site is a static one-page HTML/CSS/JavaScript website with a single dark visual system, animated sections, certifications, experience, and contact links. The modernization pass preserves that deployment model.

## Content Notes

The local CV presents Ivan Raczkowski as a security and DevOps leader with more than 15 years of experience. It supports leadership across cybersecurity governance, ISO/IEC 27001:2022, cloud security, DevSecOps, Azure, AWS, infrastructure automation, enterprise networking, resilience, and technical training.

Credly was added as a public validation source on 2026-09-02. The wallet shows Fortinet FortiGate 7.6 Operator, Fortinet NSE 3 Certified in Cybersecurity, ISC2 Candidate, Cybersecurity Awareness Learner 2025, Cybersecurity Awareness - CAPC, Introduction to Cybersecurity, OPSWAT ICIP, and Cisco CCNA Routing and Switching. Credly identifies OPSWAT ICIP and Cisco CCNA Routing and Switching as expired, while ISC2 Candidate has an expiration date.

The previous site contained inconsistent dates and unsupported claims such as `50+ Projects Delivered`; the redesigned page removes those unsupported metrics.

Credly badge states must not be flattened into a generic claim that every credential is current. The later owner decision below governs public presentation: keep the older entries without expiry labels or dates. Link to individual credential pages only after their URLs are confirmed.

## LinkedIn Status

The public profile URL is available in the CV. No authenticated profile data has been copied. Exact headline, dates, current certifications and public links remain pending owner confirmation.

## Asset Status

On 2026-12-27 the owner supplied the original portrait for the home page. The two JPEGs retain the full frame and natural colors without EXIF data. The browser crops the image at center 31.5% inside the double mint ring. Keep the source file private.

On mobile, the portrait column takes 33% of the available width up to 156 CSS pixels. The visible image is capped at 144 CSS pixels within the rings. The browser selects between 404 px and 1080 px JPEGs based on size and display density. The separate social card uses typography and network artwork.

## Maintenance Rule

For each implementation batch, update this file when sources, claims, assets, or product decisions change. Record the shipped code change in `CHANGELOG.md` and update `README.md` with the current workflow.

## 2026-09-02 Implementation Note

The documentation foundation and Copilot customization files were added first. Their paths and frontmatter were checked successfully. The UI smoke test and website implementation remain the next delivery batch.

## 2026-09-02 Browser Review Note

A dedicated Copilot agent and prompt now use the integrated visible Playwright browser for manual LinkedIn review. The obsolete local Node/Playwright helper and package manifest were removed. Authentication challenges are never automated, and credentials, cookies, tokens, and private profile content are not stored.

## 2026-09-02 LinkedIn Review

The authorized visible profile showed the public headline `Head of DevOps & Security Lead at Miracle Devs, Inc`, location `Rosario, Santa Fe, Argentina`, affiliation with Miracle Devs, Inc, and Universidad Nacional de Rosario. The public About section confirms more than 15 years in infrastructure, cybersecurity, cloud platforms, IT operations, Azure, AWS, enterprise networking, Terraform, Bicep, Ansible, Entra ID, Microsoft 365, Intune, Defender XDR, Sentinel, Purview, ISO/IEC 27001:2022, risk management, disaster recovery, business continuity, GitHub Actions, and Azure DevOps.

The LinkedIn profile included `Web Filtering with OpenDNS`, associated with NeuralSoft SRL. The timeline now links to the 2018 talk. Public profile analytics, connections, follower counts, and other private-to-owner information were deliberately excluded.

## 2026-09-02 Website Implementation

The first SPA redesign uses the confirmed LinkedIn headline and public About themes in an executive narrative. Existing repository images were found to be present and were retained; no external visual asset was downloaded. The initial mobile browser check passed for menu state, image loading, and horizontal overflow.

## 2026-09-02 Certificate Pack

The `certificates/` folder is organized by status so expired credentials remain available without being presented as current. The CV source now separates current or verified credentials, public learning badges, candidate status, expired history, and items awaiting the original PDF.

The Microsoft security credential remains named `Microsoft Certified: Security, Compliance, and Identity Fundamentals` pending certificate confirmation. `AZ-900` means Azure Fundamentals and is not substituted for that security credential. No new certification is claimed without an owner-supplied certificate.

## 2026-09-02 Printable CV

Added `cv.html` as the editable, print-ready CV source and generated `CV de Ivan Raczkowski - actualizado.pdf` with Chrome's A4 print engine. The website's Download CV action now points to the updated PDF. Credential names are included without issue or expiration labels, and no unverified certification was added.

ITIL V3 Foundation was removed from the public CV and website after source reconciliation found no corroborating public record or attached certificate. It can be re-added only after the original certificate is provided.

The hero scroll cue was moved out of absolute positioning after responsive review showed it could overlap the primary contact CTA at certain scroll positions and viewport heights.

## 2026-09-28 Website refresh

The owner requested a more contemporary design in the blue color family, with a professional DevOps-inspired hero. The site now uses navy, cobalt, and ice blue, alternating dark and light surfaces, and an original local SVG pipeline illustration. The previous generic code-photo background is no longer used in the hero.

The owner also requested that older credentials remain on the site without expiry labels or dates. The public section is framed as a career record and makes no blanket claim of current validity. Internal source notes continue to record known status and pending original certificates so future edits do not treat all entries as verified current credentials.

The current portrait is retained. A more formal, owner-supplied portrait would strengthen the executive positioning; no replacement asset was introduced without a source.

## Portrait proposal

The existing CV summary and public profile support the English copy. The security review is an illustrative question, not a disclosed incident. The original 300 by 400 portrait remains intact. A thin frame holds the color portrait with a small vertical crop. The image file remains unchanged. The emblem is an original vector monogram. Fonts are Latin WOFF2 files from Google Fonts (Anton, IBM Plex Mono and Manrope), with corresponding SIL Open Font Licenses in fonts/. Rosario time uses the Cordoba time zone.

Keep this proposal separate from production until editorial approval. The printable resume and the downloadable PDF are unchanged.

## Security and governance revision

The job descriptions and lead sentence come from the main site. The platform work and ISO 27001 responsibilities come from the local CV summary. AI governance and post-quantum readiness are current areas of focus per the owner. ISO 42001 remains a training credential.

The technical references are the [OWASP DevSecOps Guideline](https://owasp.org/projects/devsecops-guideline?tab=main), [ISO 27001 guidance](https://www.iso.org/publication/PUB100484.html) and [OWASP guidance on excessive agency](https://genai.owasp.org/llm2026/llm032026-excessive-agency/). The portfolio uses no private topology or telemetry.


## Guided reading and search

Only the monogram and 1200 × 630 social artwork were reused from the alternate design. The visible profile text, original portrait and downloadable resume are unchanged. The Person record describes the existing public role at Miracle Devs. Credentials are intentionally omitted from structured claims. The preview remains local.

## Selected headline and local clock

The owner chose option B. The home page and 1200 × 630 social card use the same sentence. The contact invitation focuses on a second opinion about security or architecture. The clock uses America/Argentina/Cordoba for the time and the offset, independent of the visitor’s time zone. The HTML time value stays in HH:mm format. Browsers without shortOffset support retain the time alone.

The public archive contains the two pages, selected CSS and JavaScript, fonts and licenses, current PDF, portrait, monogram, social image, robots file and sitemap. Do not publish the working directory. Local checks cover clock behavior across midnight, internal links, structured data, local responses and the social card dimensions. The final interactive layout needs a visual check. LinkedIn returned HTTP 999 to the automated profile request. Verify the profile manually and the card after deployment.

## Profile source notes

The owner prioritized MikroTik network automation and OpenStack implementation over BGP in the career story. LinkedIn supports the provisioning, private cloud and VXLAN work. The revised diagrams focus on software delivery, governance and migration planning. No customer details, implementation scripts, deployment counts or time savings are claimed.

On 2026-12-27 the owner chose an English-only site. The About, Experience and credential sections shown by the owner in LinkedIn informed the six expertise topics. The diagrams explain general concepts separately from the career narrative. LinkedIn lists September 2026 as the end of teaching at EducacionIT. Owner confirmation remains pending.

The owner’s LinkedIn export supplies the Cetcom role, 2021 Miracle Devs start, 2022 leadership transition and 2026 teaching end year. University attendance is listed as studies. The owner confirmed that the 2018 OpenDNS talk was part of the NeuralSoft role. The timeline uses years for each position.

Checks for the English revision covered the timeline, diagram selection in a simulated scroll, internal anchors, menu behavior, the PDF download and sitemap. Both PDF pages were rendered and reviewed. The earlier Chromium checks predate this revision. Browser layout, live deployment and crawler caches remain unverified for this version.

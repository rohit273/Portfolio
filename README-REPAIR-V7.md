# Portfolio V7 — repair summary

This package is a corrective update to the V6 source ZIP supplied for this repair.

## Changes
- Rebuilt Services and Certificates as separate, correctly anchored sections.
- Corrected the document structure so Projects, Research, Blogs, Contact, and the footer are separate siblings rather than accidentally nested sections.
- Normalized all layered section headings: decorative text is behind the readable white title.
- Improved contrast for the About Me decorative heading.
- Standardized heading, subtitle, and section-content spacing across desktop and mobile.
- Removed fixed Resume card heights and excessive manual line breaks.
- Standardized project and blog card widths and image frames while keeping images contained rather than cropping their content.
- Moved the Projects navigation anchor to the actual Projects section.
- Set the project count to 8 so the count remains visible even if the animation script does not trigger.
- Kept the 10 social icons in a 5-by-2 grid.
- Kept copyright in the final footer row with a separator and content-led spacing.
- Removed the unused AdSense loader and disabled legacy parallax script requests.
- Added preload for the first hero image to improve initial rendering.
- Added `DEPLOY-V7.md` with Cloudflare Pages and contact-form setup steps.

## Checks completed
- 10 top-level page sections identified.
- No duplicate HTML IDs.
- No broken internal hash links.
- No missing local image, stylesheet, or script references.
- CSS files parse without top-level syntax errors.
- JavaScript files pass `node --check`.
- 8 project cards and 12 blog cards are present.
- The contact Pages Function is included.

## Important limitation
The contact form requires the Cloudflare Pages secret `RESEND_API_KEY` and a sender address verified with Resend. The source ZIP cannot create or set account secrets. Follow `DEPLOY-V7.md` after deployment.

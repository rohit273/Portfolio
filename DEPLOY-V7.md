# Portfolio V7 — visual layout repair

This update is based on the V6 Cloudflare Pages source package.

## Included corrections
- Section headings are now stacked with a clear gap: decorative heading first, readable white title second.
- The About decorative heading has stronger contrast on the black background.
- Projects and Blogs use consistent two-column desktop grids and one-column mobile grids.
- All project/blog thumbnails use a uniform 16:9 frame with `object-fit: contain`, so source image dimensions no longer produce uneven cards.
- Certificates use a responsive three-column/two-column/one-column grid and preserve the full certificate image.
- Footer uses a content-led flex layout; copyright is pushed to the bottom after the footer columns.
- Footer social icons remain arranged five per row (two rows for ten icons).
- The existing `/api/contact` endpoint and `functions/api/contact.js` are preserved.

## Deploy
1. Extract this ZIP.
2. Upload the contents of `Portfolio-main/` to the existing GitHub repository root (do not upload the outer folder itself).
3. Commit and push to the `main` branch.
4. Wait for the Cloudflare Pages production deployment to finish.
5. Hard-refresh the site (`Ctrl+Shift+R`) or test in a private window to avoid cached CSS.

## Notes
- The contact form still requires the `RESEND_API_KEY` secret in Cloudflare Pages.
- Verify the email sender domain with Resend before testing real delivery.
- The visual checks here are source-level checks; verify desktop, tablet, and phone browsers after deployment.

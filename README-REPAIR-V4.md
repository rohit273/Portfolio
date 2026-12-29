# Rohit Ray Portfolio — Repair v4

This is the complete Cloudflare Pages project. It includes the responsive portfolio, optimized image assets, and the Pages Function for the contact form.

## Deploy through the existing GitHub-connected Cloudflare Pages project

1. Download and extract this ZIP.
2. Open your local GitHub repository folder (the `Portfolio` repository).
3. Back up the current folder, then replace its contents with the contents of the `Portfolio-main` folder from this ZIP.
4. Keep `index.html`, `css/`, `js/`, `images/`, and `functions/` at the repository root. Do not create an extra nested `Portfolio-main/` folder inside the repository.
5. Commit the changes to the `main` branch and push to GitHub.
6. Cloudflare Pages should automatically deploy the new commit.

Cloudflare Pages build settings remain:
- Framework preset: None
- Build command: blank
- Build output directory: `.`

## Contact form setup
The contact endpoint is `functions/api/contact.js` and is called at `/api/contact`.
In Cloudflare Pages project settings, add `RESEND_API_KEY` as an encrypted secret. Verify `rohitray.com.np` in Resend and ensure `contact@rohitray.com.np` is an approved sender. Then redeploy and send a test message.

If `RESEND_API_KEY` is missing, the form will display a configuration message. Email delivery cannot be completed until the Resend account and sender domain are verified.

## What v4 addresses
- Mobile/tablet dropdown menu panel and menu closing after selecting a section.
- Hero slider cross-fade ghosting.
- Overlapping decorative section headings.
- Responsive hero, certificates, project cards, contact form and footer.
- Large animated WebP and large static PNG image payloads.
- Duplicate Google Fonts requests and unnecessary parallax scripts.
- Same-origin contact API validation and server-side input limits.
- Local asset paths, in-page anchor targets, image alt attributes and selected footer links.

## Validation
JavaScript syntax and the new CSS syntax were checked. Local HTML asset references and in-page anchors were checked. Real browser/device rendering, Lighthouse scores, and Resend delivery still require deployment and testing on the live Cloudflare project.

# Portfolio repair V5 — visual refinements

V5 is based on the supplied V4 repair package and keeps the existing portfolio content, theme, images, and animations.

## Changes in V5
- Moves the visible foreground section headings below the decorative background words so they no longer sit directly on top of one another.
- Makes the hero and footer social icon lists use a predictable five-column grid (five icons on each of two rows for the current ten links).
- Removes manual `<br>` elements from the icon lists so CSS Grid controls wrapping consistently.
- Moves the copyright into a dedicated final footer row with clear spacing and a separator.
- Removes an empty footer spacer list and repairs malformed footer markup.
- Makes the footer email address a working `mailto:` link and adds safe `rel` attributes to links opening new tabs.
- Converts several oversized static certificate/social PNG files to smaller WebP files. Animated WebP project/blog images are preserved as animations.

## Deployment
This is a Cloudflare Pages static site with a Pages Function.
- Production branch: `main`
- Framework preset: `None`
- Build command: leave blank
- Build output directory: `.`
- Upload the *contents* of the `Portfolio-main` folder to the root of the GitHub repository, not the enclosing folder and not the ZIP itself.
- Keep `functions/api/contact.js` at the repository root under `functions/api/contact.js`.

## Contact form requirement
The API code is included, but email delivery requires a verified sending domain in Resend and a Cloudflare Pages secret named `RESEND_API_KEY`. Add it under the Pages project Settings > Variables and Secrets, then redeploy. The configured sender is `contact@rohitray.com.np` and recipient is `mail@rohitray.com.np`.

## Test after deployment
- Check desktop and mobile layouts at 320, 375, 430, 768, 1024, 1366, 1440, and 1920 CSS-pixel widths.
- Check the menu, hero slider, all section links, CV link, project links, and contact form.
- Run Chrome Lighthouse on both Mobile and Desktop. Real performance and email delivery cannot be certified from the source ZIP alone.


See `DEPLOY-V7.md` for the V7 corrective deployment and contact-form configuration notes.

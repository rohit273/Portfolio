# Portfolio audit and repair — Version 4

## Confirmed source-level issues addressed
- Removed multiple separate Google Fonts stylesheet requests and consolidated the families used by the existing theme.
- Added a first-slide image preload.
- Replaced oversized animated WebP files with smaller 520px-wide, lower-frame-count animated WebP assets while retaining motion.
- Converted large referenced PNG assets (including hero and project/credential artwork) to WebP and updated local references.
- Added responsive-v4.css after the prior responsive styles so the final rules take precedence.
- Reworked the mobile navigation as an opaque dropdown panel instead of allowing menu links to sit over the hero content.
- Removed Owl Carousel fade-in/fade-out transitions that caused two hero slides to ghost over one another; retained the carousel's slide rotation.
- Disabled legacy Stellar/Scrollax parallax initialization that could move content independently of the responsive layout.
- Normalized overlapping decorative section headings so the large background word sits subtly behind one readable heading.
- Fixed internal footer navigation links and normalized the contact phone link.
- Added alt text to images that previously had no alt attribute.
- Replaced contact endpoint origin allowlisting with same-origin validation against the actual request host, including Pages preview hosts.
- Added request format/size checks and clearer contact API errors.
- Corrected an invalid closing span tag and removed an empty footer link.

## Static checks performed
- All local `img`, `script`, and stylesheet references in index.html resolve to files in the package.
- No broken in-page hash links were found in the parsed HTML.
- JavaScript files passed `node --check`.
- `responsive-v4.css` parsed without CSS syntax errors.

## Not yet verifiable without deployment credentials
- Actual Resend email delivery (requires `RESEND_API_KEY` and a verified sender domain).
- Visual rendering on physical devices and all browser versions.
- Cloudflare cache, analytics, security and network timing from the owner's account.
- Real-world load performance (must be measured in Chrome Lighthouse/DevTools after deployment).

## Deployment
This is a static Cloudflare Pages project with a Pages Function:
- Git branch: `main`
- Framework preset: None
- Build command: leave blank
- Build output directory: `.`
- Ensure `functions/api/contact.js` remains at the repository root under `functions/api/`.
- Set `RESEND_API_KEY` under Cloudflare Pages project Settings > Variables and Secrets, then redeploy.
- Verify the sender `contact@rohitray.com.np` with Resend before expecting mail delivery.
- Test `/api/contact` using the actual form after deployment.

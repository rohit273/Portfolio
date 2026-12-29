# Deployment and testing — Version 4

## Cloudflare Pages build settings
- Production branch: `main`
- Framework preset: `None`
- Build command: blank
- Build output directory: `.`

## GitHub update
1. Back up the current repository.
2. Replace the repository contents with the contents of this `Portfolio-main` folder (keep the `functions/` folder at the repository root).
3. Commit and push to `main`.
4. Wait for Cloudflare Pages to deploy the new commit.

## Contact form
1. Verify `rohitray.com.np` as a sending domain in Resend.
2. Add `RESEND_API_KEY` as an encrypted secret in Cloudflare Pages > Settings > Variables and Secrets.
3. Redeploy after saving the secret.
4. Send a test message from the live site and confirm it arrives at `mail@rohitray.com.np`.
5. If the API returns 503, the secret is missing. If it returns 502, check Resend domain verification and API logs.

## Responsive testing
Use Chrome DevTools > Toggle device toolbar and test:
- 320 x 740
- 375 x 812
- 430 x 932
- 768 x 1024
- 1024 x 768
- 1280 x 800
- 1366 x 768
- 1440 x 900
- 1920 x 1080

Also test at browser zoom 100%. Zoom is a user accessibility setting and should not be overridden by the site.

## Performance testing
In Chrome DevTools > Lighthouse, run Performance for mobile and desktop. Compare:
- LCP (Largest Contentful Paint)
- CLS (Cumulative Layout Shift)
- INP (Interaction to Next Paint)
- Total transferred bytes
- Image and font requests

The source package includes smaller animated WebP assets and responsive image loading, but final scores depend on the live network, browser cache, Cloudflare edge, and third-party services.

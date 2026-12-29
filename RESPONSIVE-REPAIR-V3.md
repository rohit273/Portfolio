# Responsive repair v3

This update replaces the previous responsive override with a stronger layout repair. It fixes the navigation wrapping, removes legacy absolute positioning from the hero, uses a two-column desktop grid and stacked tablet/mobile layout, removes fixed-width project/blog card sizing, and makes certificate images fluid.

## Deploy
Replace the `index.html` file and add `css/responsive-v3.css` at the same path in the GitHub repository. Commit and push to `main`; Cloudflare Pages should deploy automatically.

Keep the existing `functions/api/contact.js` and `js/contact.js`. Contact email delivery still requires the configured Resend secret and a verified sender domain.

# Portfolio V7 — deployment and verification

V7 is a corrective update to the supplied V6 source. It preserves the existing portfolio content and visual identity while fixing section structure, heading layers, spacing, project/blog cards, navigation anchors, and the project counter.

## Cloudflare Pages settings
- Framework preset: None
- Build command: leave blank
- Build output directory: `.`
- Production branch: `main`
- Deploy the contents of `Portfolio-main` (including the `functions` folder) to the repository root.

## Contact form requirement
The contact form uses the Pages Function at `functions/api/contact.js`. For delivery to work, configure the following in Cloudflare Pages:
1. Open the project in Cloudflare.
2. Go to Settings → Variables and Secrets.
3. Add the encrypted secret `RESEND_API_KEY`.
4. Use the API key from the verified Resend account.
5. Ensure `contact@rohitray.com.np` is verified as a sender in Resend (or update the `from` address in `functions/api/contact.js` to a verified sender).
6. Redeploy after adding or changing the secret.

Without this secret and a verified sender, the form will correctly show that the contact service is not configured. This cannot be fixed by changing CSS or the static ZIP alone.

## After deployment
- Wait for the Cloudflare Pages deployment to finish.
- Open the deployed URL in a private/incognito window.
- Hard refresh with Ctrl+Shift+R.
- Check navigation links: About, Resume, Services, Certificates, Skills, Projects, Paper, Blogs, Contact.
- Test at 375px, 768px, 1366px, and 1920px viewport widths.
- Submit a test contact form only after the Resend secret and sender domain are configured.
- Check the project counter, project/blog image grids, and copyright row.

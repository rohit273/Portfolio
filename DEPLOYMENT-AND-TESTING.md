# Portfolio repair notes

## What was changed
- Added responsive CSS overrides for desktop, laptop, tablet and mobile layouts.
- Removed the old dead 000webhost PHP form endpoint.
- Added client-side validation and an accessible send-status message.
- Added a Cloudflare Pages Function at `functions/api/contact.js`.
- Converted portfolio animated GIFs to animated WebP, resized to a maximum width of 960px and reduced frame rate to 12fps. Original GIFs remain in `images/` as fallbacks/reference files; HTML now uses the WebP versions.
- Added native lazy loading to below-the-fold images and asynchronous image decoding.
- Corrected telephone and email links.

## Important: finish contact-form setup before deployment
The form uses Cloudflare Pages Functions and Resend to deliver email.

1. Deploy this project as a **Cloudflare Pages** project (not a plain static bucket). Keep the `functions/` folder at the project root.
2. Create/verify a Resend account and verify `rohitray.com.np` as a sending domain in Resend.
3. In Cloudflare Dashboard → Workers & Pages → your Pages project → Settings → Variables and Secrets, add:
   - Name: `RESEND_API_KEY`
   - Value: your Resend API key
   - Mark it as a secret.
4. Redeploy the Pages project.
5. Test the contact form using an email address you can access. Check the Resend logs if delivery fails.

The configured sender is `contact@rohitray.com.np`; messages are delivered to `mail@rohitray.com.np`, and replies go to the visitor's submitted email address. If those mailboxes are not configured/verified, update the addresses in `functions/api/contact.js` before deploying.

## Hosting compatibility
If the existing Cloudflare setup is only Cloudflare DNS/proxy in front of GitHub Pages, the static HTML/CSS/WebP changes work there, but the `functions/` endpoint will not execute on GitHub Pages. In that case, move deployment to Cloudflare Pages or connect a separate backend endpoint. Do not expose the Resend API key in browser JavaScript.

## Validation
The contact endpoint cannot send real mail until the Resend domain and Cloudflare secret are configured. After deployment, test at desktop and mobile widths and submit a real test message.

# V5 deployment checklist

1. Back up the current GitHub repository.
2. Extract this ZIP locally.
3. Open `Portfolio-main` and select all its contents, including `index.html`, `css`, `js`, `images`, `fonts`, and `functions`.
4. Upload/replace those contents in the root of the existing GitHub repository `rohit273/Portfolio` (repository root, branch `main`). Do not nest the contents inside another `Portfolio-main` directory.
5. Commit the changes to `main` and wait for the Cloudflare Pages deployment to finish successfully.
6. In Cloudflare Pages > project > Settings > Variables and Secrets, add encrypted secret `RESEND_API_KEY` if not already configured, then redeploy.
7. Confirm `contact@rohitray.com.np` is verified as a sending domain in Resend. Submit a real test message and confirm it arrives at `mail@rohitray.com.np`.
8. Hard-refresh the site (Ctrl+Shift+R) or use a private window to avoid cached CSS/images.

Cloudflare Pages settings: Framework preset `None`; build command blank; build output directory `.`; production branch `main`.

If the contact form says the service is not configured, the Pages Function is deployed but `RESEND_API_KEY` is missing. If it says delivery failed, inspect the Resend sender verification and Cloudflare function logs. Do not publish the API key in GitHub or in frontend JavaScript.

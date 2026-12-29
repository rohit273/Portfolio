# Portfolio V6 – deployment notes

This package is based on the V5 source ZIP supplied for this repair.

## Changes in V6
- Standardized layered section headings so the decorative word sits behind the readable title.
- Normalized the Resume and Contact heading order.
- Rebuilt Services and Certificates headings using the same heading pattern.
- Removed the About portrait's fixed 400x650px absolute positioning at responsive breakpoints.
- Set hero and footer social icons to a five-column grid (five icons per row).
- Reduced footer padding and placed the copyright row after the footer columns with a separator.
- Added responsive spacing and anchor scroll offsets.

## Deploy
1. Extract the ZIP.
2. Upload the contents of `Portfolio-main` to the existing GitHub repository, replacing the previous files.
3. Commit the changes to the production branch (`main`).
4. Wait for Cloudflare Pages to complete the deployment.
5. Hard-refresh the deployed site (Ctrl+Shift+R) and test desktop and mobile layouts.

The contact form still requires the Cloudflare Pages production secret `RESEND_API_KEY`.
The sending domain and sender address configured in `functions/api/contact.js` must also be verified with Resend.

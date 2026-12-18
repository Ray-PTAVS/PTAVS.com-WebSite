# PTAVS.com

Website for PTAVS: commercial AV, LED video walls and signage, residential and outdoor AV, and low-voltage cabling in New Jersey.

Plain HTML, CSS and JavaScript. No build step. Hosted on GitHub Pages at https://ptavs.com.

## Files

- `index.html`: page content (look for `EDIT:` comments for text to personalize)
- `styles.css`: colors, fonts and layout
- `led.js`: LED video wall animation in the header, and the quote form
- `CNAME`: tells GitHub Pages to serve the site at ptavs.com

## Pointing ptavs.com (GoDaddy) at GitHub Pages

In GoDaddy DNS for ptavs.com, remove the parking records, then add:

| Type  | Name | Value                |
|-------|------|----------------------|
| A     | @    | 185.199.108.153      |
| A     | @    | 185.199.109.153      |
| A     | @    | 185.199.110.153      |
| A     | @    | 185.199.111.153      |
| CNAME | www  | ray-ptavs.github.io  |

Then in GitHub: Settings → Pages, set the custom domain to `ptavs.com` and turn on **Enforce HTTPS** once the certificate is ready.

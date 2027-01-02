# Barakah Ghor (বরকত ঘর)

Site: https://barakahghor.moses20608.click

## Folders
- index.html, css/, js/ : website
- packaging.html : packing and hygiene rules; set DRAFT = false on launch day
- images/ : brand, categories, products, packaging
- catalog/ : Meta product feed (Bengali) and English language feed
- backend/ : reserved; GitHub Pages runs no server code

## Publish
1. Upload everything, including CNAME and .nojekyll, to the repository root.
2. Settings > Pages: branch main, folder / (root), then Enforce HTTPS.
3. Route 53: CNAME barakahghor -> riadraz.github.io

## Before launch
- js/main.js: WhatsApp number, products, prices, photo paths
- index.html: DBID number
- catalog CSV: real prices, then status = active
- Photo names: lowercase id-view-v1.jpg, e.g. bg-r01-200g-main-v1.jpg

Never commit passwords, keys or customer data.

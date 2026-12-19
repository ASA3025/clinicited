# Forgewell website

Marketing site for [forgewell.uk](https://forgewell.uk): AI visibility and website fixes for UK private clinics.

Plain HTML, CSS and a little JavaScript. No build step, no dependencies.

## Files

- `index.html`: homepage with the free AI visibility check form, process, pricing and FAQ
- `privacy.html`: UK GDPR privacy notice for the form
- `thanks.html`: fallback thank-you page if JavaScript is off
- `assets/`: styles, script and logo

## Preview locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Hosting (GitHub Pages, free)

- Settings → Pages: deploy from branch `main`, folder `/ (root)`. The `CNAME` file sets the custom domain to forgewell.uk; tick **Enforce HTTPS**.
- GoDaddy DNS for forgewell.uk: four `A @` records to 185.199.108.153, 185.199.109.153, 185.199.110.153 and 185.199.111.153, and `CNAME www` to `asa3025.github.io`.
- clinicited.com forwards to https://forgewell.uk using GoDaddy domain forwarding.
- The free check form opens the visitor's email app addressed to arun@forgewell.uk (GitHub Pages can't store form entries).

## Redirect pages

The old forgewell.uk site lived in `ASA3025/Client-sites`. Each folder here named after a trade business (for example `badger-windows/`) is a one-line page that forwards old links to `https://asa3025.github.io/Client-sites/<folder>/`. `websites/` and `ai/` forward to the homepage.

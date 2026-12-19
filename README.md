# CliniCited website

Marketing site for [clinicited.com](https://clinicited.com): AI visibility and website fixes for UK private clinics.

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

Then open http://localhost:8000. The form only sends for real once deployed on Netlify.

## Deploy (Netlify, free plan)

1. In Netlify, choose **Add new site → Import an existing project** and pick this repository. No build command; publish directory is the repo root (already set in `netlify.toml`).
2. Submissions from the free check form appear under **Forms** in the Netlify dashboard. Turn on email notifications there so each request lands in your inbox.
3. Under **Domain management**, add `clinicited.com` and follow the DNS steps for your registrar.

## Before launch

- Set up the `hello@clinicited.com` mailbox (used in the footer, privacy notice and form error message).
- Decide the referral reward wording in the Pricing section.

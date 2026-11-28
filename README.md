# Anuj Kapoor Portfolio Site

This repository now includes a complete static portfolio website built from your Markdown files.

## What is included

- `index.html` - app shell and navigation
- `styles.css` - modern responsive visual design
- `app.js` - hash routing and Markdown rendering
- Existing Markdown files (`01-home.md` ... `16-mentoring.md`, `-kiara-usage`) as content source
- `profilePics/` portraits used in the hero
- `assets/icons/` SVG icons (Lucide, ISC; brand icons from Simple Icons, CC0)

## Writing pages

Pages are outcome-first: lead with metrics, keep each page to about one screen, and link out for depth.
Markdown pages can embed these HTML components (styled in `styles.css`); keep each HTML block free of blank lines so Markdown doesn't split it:

- `<div class="stats">` of `<div class="stat">` tiles (`<b>` number, `<span>` label, optional `<small>` source); add `dark` to highlight one
- `<div class="cards">` of `<a class="card">` outcome cards with `<ul class="metrics">` chips; add `two-up` for a fixed 2-column grid
- `<ul class="icon-list">`, `<div class="pillars">`, `<div class="timeline">`, `<ul class="chips">`, `<div class="pubs">`, `<div class="cta-row">`, `<div class="banner">`
- `<div class="talk">` photo + story row (`talk-media` image, `talk-body` text; add `narrow` to `talk-media` for portrait images, or use `talk text-only`), and `<div class="photo-grid">` of `<figure>` images with captions
- Icons: `<span class="i i-NAME"></span>`, where `NAME` is any file in `assets/icons/` (classes are listed in `styles.css`)

## How it works

- The website reads your `.md` files directly in the browser.
- Markdown is parsed with `marked` and sanitized with `DOMPurify`.
- Navigation uses hash routes (`#/about`, `#/projects/kiara-db`) so it works on simple static hosts.

## Mentorship request form

The form on `16-mentoring.md` posts to [FormSubmit](https://formsubmit.co) (no backend needed); `app.js` sends it via FormSubmit's AJAX endpoint and shows the result inline. The recipient address is the form's `action` URL.

The first submission triggers a one-time activation email to that address. Click **Activate Form** in it; until then, requests are not delivered.

## Local preview

Use any static web server. Example with Node:

```bash
npx serve .
```

Then open the displayed local URL.

## Publish to Azure Static Website (Storage Account)

1. Create a Storage Account.
2. Enable **Static website** in the Storage Account.
3. Set index document to `index.html`.
4. Upload all files from this folder to the `$web` container.
5. Open the primary endpoint URL from Azure.

Because this site uses hash routes, deep links continue to work without server-side rewrite rules.

## Optional: Publish to Azure Static Web Apps

If you use Azure Static Web Apps instead of Storage static website hosting, deploy this folder as-is.

## Content update workflow

1. Edit any Markdown file in this repo.
2. Refresh the browser.
3. The page updates automatically from the Markdown source.

## Public site caution

Before publishing, verify all metrics, internal project names, and screenshots are approved for public disclosure and compliant with employer policy.

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Md. Zahiruddin Aqib's personal portfolio. It's a static site (originally the BootstrapMade iPortfolio template, now fully redesigned; Bootstrap 5.3.3 CSS is still vendored). There's no build step, package manager, linter or test suite: edit the files, then reload. Laragon serves it locally at `http://aqib_portfolio.test` (from `D:\laragon\www\aqib_portfolio`). Only the contact form needs PHP.

## Content sources of truth

- **The CV is the authority** for titles, dates, degrees, skills and project claims. Keep the site consistent with it. Experience is shown as "7+ years", counted from Feb 2019.
- **Cubix module descriptions** (Restaurant/F&B, Recipe, Inventory, Fixed Assets) follow Cubix Technology's product pages. The source data is in `https://cubixbd.com/js/product.js`; the pages render client-side, so fetch the JS, not the HTML. Each project card links to `https://cubixbd.com/projects.html?product=hotel|cudine|cupos|stockmaster|cufam`.
- **Publications:**
  - The crop-pattern paper and the Bangla-text review are published, with DOIs.
  - The recombination-hotspots paper is the owner's own unpublished research. Never give it a venue or DOI.
- **Don't publish on the site:** referee details, CGPA, birthday or age, street address.

## Structure

- `index.html` is a single page of anchored sections, in nav order:
  - `#top` (hero), `#work` ("Selected work"), `#about` (about text and stack), `#experience`, `#research`, `#contact`.
  - A "Recommendations" section is commented out, waiting for real quotes.
  - Top-nav `href`s must match the section ids: the scrollspy in `assets/js/main.js` matches `href="#id"` to sections.
  - LinkedIn and GitHub are the primary action (PRODUCT.md): they appear in the header (outside `<nav>`, always visible; icon-only below 992px), the hero and Contact. Keep them there.
- `portfolio-details.html` is the Hotel ERP modules case study. It has `#restaurant`, `#recipe`, `#inventory` and `#fixed-assets` anchors, which the project cards link to.
  - Its header and footer are copied from `index.html`, not shared, so nav and profile-link changes have to be made in both files.
- `assets/css/main.css` is one hand-written stylesheet for both pages:
  - Tokens at the top (`--accent` is #146c52; Inter is the only font). Layout uses CSS grid; Bootstrap CSS is loaded only for reboot and `.visually-hidden`.
  - `.products` (Cubix product pills) and `.tags` are global, so both pages can use them.
  - There are no SCSS sources.
- `assets/js/main.js` is the only script: the mobile nav `<button class="nav-toggle">` (keeps `aria-expanded` in sync, closes on Escape, link click and outside click), the contact form submit (disables the button while sending, shows the handler's sentence or an email fallback, keeps the text on failure; states use the `hidden` attribute) and the scrollspy. `assets/vendor/php-email-form/validate.js` is no longer loaded.
- Every `target="_blank"` link ends with `<span class="visually-hidden"> (opens in new tab)</span>`; add it to new ones.
- `.impeccable/` holds design-tool records: `surfaces/index-html.md` is the direction contract for both pages, and `critique/` the saved critiques.
- `assets/img/portfolio/*.svg` holds the hand-written project cover images (800×450). Cubix screenshots and logos belong to the company; don't use them without its permission.
- `assets/vendor/` contains vendored libraries. Don't edit them.
- `forms/contact.php` is a library-free handler. It validates the fields, strips CR/LF from header fields, calls `mail()` and echoes `OK`, which is the exact body `main.js` treats as success; its other replies are plain sentences shown to the visitor. Locally, Laragon's sendmail has no SMTP credentials configured, so messages land in `D:\laragon\bin\sendmail\output\` instead of being sent.

## Gotchas

- `assets/img/hero-bg-aqib.JPG` is tracked in git with an uppercase extension, but on this Windows checkout the file on disk is `hero-bg-aqib.jpg` and `core.ignorecase=true` hides the mismatch. The pages no longer use it (the hero shows `profile-img.jpg`); if it comes back, match the case from `git ls-files`, not `ls`, because Linux hosts are case-sensitive.
- The "Download CV" links (hero and Experience) are commented out until the owner adds `assets/Zahiruddin_Aqib_CV.pdf`; uncomment both then.
- To preview at desktop and phone sizes, use the impeccable skill's `impeccable shot <url> --viewport 1440x900,390x844`.

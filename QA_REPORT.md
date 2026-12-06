# Verification report

Verified locally on 6 December 2026.

## Build and types

- Production build: **passed** with Astro 7.4.14 / TypeScript 6.0.3.
- Astro diagnostics: 14 files, **0 errors, 0 warnings, 0 hints**.
- Generated homepage, privacy, legal, custom 404, robots and sitemap routes.
- Final HTML audit: **114 local asset/link references**, no missing targets or local anchor destinations. One H1 per generated HTML page; all images have alternative text and intrinsic dimensions.
- Download PDF matches the supplied original byte-for-byte.

## Rendered browser checks

Actual local browser screenshots reviewed for desktop hero, company introduction, service interaction, contact layout, mobile hero and mobile projects. Both development and production output were opened in the browser.

- Checked viewport widths: **320, 390, 768, 1024, 1280, 1440, 1920** CSS pixels. Document width matched viewport width at each measured size; no unintended horizontal overflow detected.
- Opened technical-maintenance disclosure: matching image updated; other service disclosures closed.
- Clicked service enquiry: form dropdown selected Technical Maintenance.
- Mobile navigation: opens, exposes links, closes after selecting Projects.
- Required form fields remain invalid when empty; no false success output appears.
- Completed local QA values and submitted with no endpoint: explicit unconfigured-delivery message. No external submission was sent.
- Privacy and legal routes rendered their correct headings.
- Browser log inspection returned **no page errors or warnings**.
- Self-critique refinement: corrected mobile menu contrast, darkened sand headings on light surfaces, tightened the smallest header, and retained honest source context for limited-resolution project photos.

## Performance characteristics

- Custom client script: **4,797 bytes raw / 2,043 gzip bytes**.
- Site CSS: **29,542 bytes raw / 7,005 gzip bytes**.
- Hero WebP: approximately **68 KB**, with a roughly **20 KB** mobile variant.
- Local font subsets, static rendering, reserved image dimensions, lazy below-the-fold imagery, no analytics or remote fonts.

These are asset measurements, not Lighthouse scores.

## Remaining verification

- Real Formspree acceptance, rejection, provider validation/spam configuration and receipt at the designated inbox require an activated endpoint. Live delivery is **not tested**.
- Lighthouse, automated WCAG auditing, a screen-reader session and native Safari/Firefox testing were not performed. No numeric Lighthouse or formal WCAG conformance claim is made.
- Reduced-motion styles and native no-JavaScript content/disclosures are implemented; dedicated user-agent emulation was not performed.
- Domain-dependent canonical/sitemap/OG configuration must be verified after setting PUBLIC_SITE_URL.
- Host security/cache headers must be verified on deployed responses, since Astro’s local preview does not apply host-specific `_headers` rules.
- Image rights, higher-resolution project originals, legal naming and privacy particulars need business confirmation; see BUSINESS_CONFIRMATIONS.md.

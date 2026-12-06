# Desert Expert corporate website

A complete, statically rendered English corporate portfolio built with Astro, TypeScript and custom CSS. Navy/sand art direction, locally hosted profile imagery, self-hosted Manrope, responsive service index, workforce readiness, project references, delivery approach, profile download, enquiry interface and privacy/legal pages.

## Run locally

Use Node.js **22.23.4 or newer** (the installed Astro package may require a newer supported Node major; Node 24 LTS is recommended).

```sh
npm ci
cp .env.example .env
npm run dev
```

Open http://localhost:4321. Configuration changes require restarting the development server.

```sh
npm run check
npm run build
npm run preview
```

The production build is `dist/`; preview uses http://localhost:4321 by default. If Astro cannot write preferences in a restricted environment, run with `ASTRO_TELEMETRY_DISABLED=1` (for example `ASTRO_TELEMETRY_DISABLED=1 npm run build`).

## Content and architecture

- `src/data/company.ts`: verified company, services, workforce, industry and project content.
- `src/pages/index.astro`: twelve main website sections.
- `src/components/`: shared header, footer and contact form.
- `src/layouts/Layout.astro`: semantic document, local fonts, SEO and organisation structured data.
- `src/styles/global.css`: central brand/spacing tokens, responsive layouts and motion styles.
- `src/scripts/main.ts`: keyboard-aware mobile navigation, native service disclosures, preselected enquiries, scroll reveals and actual AJAX form submission.
- `src/pages/privacy.astro`, `legal.astro`: supporting policy and project-reference context.
- `src/pages/robots.txt.ts`, `sitemap.xml.ts`: production-domain-aware discovery routes.
- `public/assets/`: local optimised WebP imagery, including actual cover.
- `public/downloads/`: unchanged original company profile.

Astro produces static HTML with one small targeted client script. CSS and IntersectionObserver provide lightweight scroll-triggered reveals and timeline progression instead of adding GSAP for effects available natively. Content remains in the HTML, native `<details>` works without JavaScript, reduced-motion preferences disable transitions, and no scroll hijacking is used.

The site has reusable components, content separated from presentation, and predominantly logical CSS properties. The root document has explicit `lang`/`dir` attributes; future Arabic support should introduce approved translated content and locale routes, switch both attributes, then review image crops, native directional markers, typography and menu layouts. This is preparation, not a claim of tested Arabic support.

## Contact activation

See **CONTACT_SETUP.md**. Set `PUBLIC_FORMSPREE_ID` to the verified public ID and rebuild. No API keys belong in the browser. Without configuration, visitors see a delivery notice and a failed submission cannot produce a success message. No real email has been sent or tested in this implementation.

## Production domain and SEO

Set `PUBLIC_SITE_URL=https://your-confirmed-domain.example` in the host build environment (replace with the actual domain). Rebuild after changes. This enables canonical URLs, correct absolute social imagery, robots sitemap declaration and populated sitemap entries. No fictional production URL is committed.

## Deploy

This project is prepared for static hosting; no site has been published by this task. Use a host whose current plan permits commercial business websites, for example a suitable Netlify plan.

1. Complete BUSINESS_CONFIRMATIONS.md and CONTACT_SETUP.md.
2. Import this folder/repository in the selected host.
3. Set build command `npm run build`, publish directory `dist`, Node to a supported version, and the two public environment values above.
4. Deploy to a preview URL and verify page routes, asset paths, PDF, form rules and one actual email delivery.
5. Attach the confirmed domain, enable HTTPS, and verify canonical/OG URLs and `/sitemap.xml` on the final origin.
6. Configure compression and caching through the host. `public/_headers` contains compatible Netlify/Cloudflare-style security and cache headers; other hosts need equivalent configuration. HTML uses short caching; hashed build assets use immutable caching; stable named images use a one-day cache.

No server adapter, database, analytics or cookie banner is necessary for the supplied functionality. External processing occurs only when a configured enquiry is submitted.

## Verification and limitations

See QA_REPORT.md for checks actually performed. No Lighthouse score or cross-browser pass is claimed without measurement. Public launch remains dependent on confirmed image rights, legal/privacy particulars, domain and form configuration. All original files are preserved.

ASSET_SOURCES.md documents image provenance, original limitations and licences. BUSINESS_CONFIRMATIONS.md lists remaining approvals and missing business details.

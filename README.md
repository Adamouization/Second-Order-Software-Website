# Second Order Software

Second Order Software uses the Next.js App Router, TypeScript, Tailwind CSS and npm. The routes in `app/site.ts` include service pages and engineering notes generated from `app/services.ts`. The interactive SVG in `app/plot.tsx` responds to the mouse and respects reduced motion. Fonts and preview images are served locally.

**Launch review required.** The legal pages are drafts. Resolve the geographic business address disclosure, jurisdiction, provider settings and other [inventory checks](DATA-INVENTORY.md) before publication. “Available on request” is interim wording. Never put private details in the public site configuration.

## Development

Use Node.js 24 and npm. Install the locked dependencies with `npm ci`, then run `npm run dev` and open http://localhost:3000.

- `npm run lint` checks the project with ESLint.
- `npm run build` creates the production build and checks TypeScript.
- `npm start` serves that build locally.

## Deploying on Vercel

Adam controls publication. Use a Vercel project with Node.js 24.x, the Next.js preset, repository root, locked npm install (`npm ci`), `npm run build` and the default output directory. Use the Next.js runtime for headers and image optimisation. No secrets, database or environment variables are required.

### Before publishing

1. Complete [the privacy and business review](DATA-INVENTORY.md), including public establishment address, home nation, transfers, retention and consent. Approve the three legal drafts before removing draft labels. Confirm the asset permissions below. The sitemap includes the drafts, so keep previews protected until approval.
2. Run `npm ci`, `npm run lint`, `npm run build`, then `npm start` on an unused port. Check all sitemap pages, unknown URL, metadata, links, mobile navigation, keyboard focus, reduced motion, images and mocked provider flows below. Run Lighthouse in both mobile and desktop modes with a fresh browser profile.
3. Add `secondorder.software` as the production domain in **Settings → Domains**. Add `www.secondorder.software` as a permanent redirect (308) to the apex, preserving path and query. Apply the project-specific DNS records Vercel displays at the DNS provider. Preserve existing MX, SPF, DKIM, DMARC and verification records. Check certificate issuance for both names and avoid conflicting forwarding rules.
4. Review the build-time form override and analytics configuration below before exposing the deployment. A preview can reach the same services as production. Keep provider tests intercepted unless separately authorised.

### After Adam deploys

- Verify HTTP and `www` resolve to `https://secondorder.software` without loops, including a nested path and query. Inspect TLS and the final headers on pages, assets and a real 404. Confirm production has no unintended `noindex` response header or authentication challenge.
- In Search Console add the Domain property `secondorder.software`. Add Google's supplied DNS TXT value, verify ownership and submit `https://secondorder.software/sitemap.xml`. Inspect each URL, its declared and selected canonical and `robots.txt`. Validate the homepage Organization and WebSite graph, including the founder portfolio. No verification token is embedded.
- Check LinkedIn Post Inspector and X sharing previews against the public URLs, icons and `/brand/og-image.png`. Inspect the LinkedIn company banner crop on mobile and desktop before publishing. Repeat accessibility, performance and network/storage checks on the deployed site. Verify the two mailboxes and approved form delivery separately.

### Production security

`next.config.ts` sets production headers. HSTS lasts one year on the serving host; browsers honour it over HTTPS. Subdomains and preload are excluded. Framing is denied, MIME sniffing disabled and sensitive browser features restricted. The referrer policy sends only the origin across HTTPS origins.

The CSP permits static Next.js inline hydration scripts and inline styles (`'unsafe-inline'`). It blocks script attributes and eval, limits external scripts to Google's tag host, restricts network destinations and allows Formspree submissions. **Inline script injection remains a risk.** This is an origin allowlist, not a nonce policy. Per-request nonces require dynamic rendering. GTM can execute code with page access after consent; review every tag. Verify actual provider redirects, tag requests and CSP reports in browser developer tools before changing the allowlist. No arbitrary preview, advertising or custom tag origins are enabled.

### Brand kit

The website serves `public/brand/logo.svg` (transparent mark for light surfaces, used in Organization JSON-LD) and `public/brand/og-image.png` (1200 × 630, Open Graph and X). `app/icon.svg`, `app/favicon.ico` (16/32/48) and `app/apple-icon.png` (180 × 180) use Next's metadata file conventions.

The root `brand/` directory is for files kept in Git outside the website's public assets:

- `brand/logos/` — `wordmark.svg` for light surfaces, plus `logo-dark.svg` and `wordmark-dark.svg` for dark surfaces. Reuse the public `logo.svg` for the light version of the standalone mark.
- `brand/social/` — `linkedin-profile.png` (1200 × 1200) and `linkedin-banner.png` (4200 × 700, company page). The banner leaves space on the left for LinkedIn's profile overlay.

Lettering is outlined or rasterised using Inter; the graphics require no external fonts.

### Product footer attribution — awaiting visual approval

[Compare all three options on light and dark footers](brand/badges/comparison.png). The sheet shows 24 CSS px badges at 2× resolution. The `built-by` and `part-of` SVGs in `brand/badges/` are review files only. The preferred “A Second Order Software product.” pair lives in `public/brand/badges/`. Both SVGs are transparent, with the ∂² mark included in the artwork. The suffix describes the **footer background**.

After visual approval and separate approval for each product, use this example for a light footer. For a fixed dark footer, change the filename to `product-dark.svg`.

```html
<a class="studio-credit" href="https://secondorder.software">
  <img src="https://secondorder.software/brand/badges/product-light.svg"
       width="258" height="24" alt="A Second Order Software product.">
</a>
```

If the footer follows the operating system theme, use this responsive version. For a product with its own theme switch, choose the image from the active footer theme instead.

```html
<a class="studio-credit" href="https://secondorder.software">
  <picture>
    <source media="(prefers-color-scheme: dark)"
            srcset="https://secondorder.software/brand/badges/product-dark.svg">
    <img src="https://secondorder.software/brand/badges/product-light.svg"
         width="258" height="24" alt="A Second Order Software product.">
  </picture>
</a>
```

```css
.studio-credit { display: inline-flex; align-items: center; min-height: 44px; max-width: 100%; }
.studio-credit picture { min-width: 0; }
.studio-credit img { display: block; max-width: 100%; height: auto; }
.studio-credit:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }
```

Deploy the brand assets first and check both URLs return `200` with `image/svg+xml`. If hosting remotely, allow `https://secondorder.software` in the product's `img-src` policy and review the cross-site request with its privacy owner. Alternatively, self-host the approved files on the product and change only the image URLs. Keep the attribution link, descriptive alt text and visible keyboard focus. Check contrast, narrow screens and both themes before publishing.

## Contact routing

`app/site.ts` holds public identity, domain, contacts, profiles and product links. Confirm delivery to `hello@secondorder.software` for general and privacy enquiries and `work@secondorder.software` for consulting. Check outside-work and IP restrictions before accepting projects.

## Consulting enquiries

The consulting form defaults to `https://formspree.io/f/mvkrwgbj` with no local or Vercel configuration. Native and JavaScript submissions both POST required `name`, `email`, `message`, optional `service` and `company`, and the `_gotcha` spam trap. JavaScript adds inline validation and submission feedback. Without JavaScript the browser uses native validation and follows Formspree’s response. Introductory calls are arranged by correspondence.

### Optional build-time override

- **Unset** `NEXT_PUBLIC_FORMSPREE_FORM_ID` to use the default, including in preview builds. Remove any old blank assignment to restore the default.
- **Override** with just the public ID after `/f/` to use a different form. Never put an API key, token or full URL in this setting.
- **Explicitly blank** (`NEXT_PUBLIC_FORMSPREE_FORM_ID=`) selects email drafts. Visitors must review and send the draft in their email app. The direct email link remains available without JavaScript.

Apply overrides in `.env.local` (see `.env.example`) and restart `npm run dev`, or in Vercel under Project Settings → Environment Variables for the intended environments, then rebuild and redeploy.

Before publishing, verify the notification recipient, reply routing, spam filtering and allowed domains in Formspree. Review its processing terms, retention and deletion settings, international transfers and inbox access. Recheck `/privacy#enquiries` against those settings. Confirm delivery only with an authorised test.

### Checks without sending mail

- Blank ID: navigate to `/consulting#contact`, enter fictitious details, open the draft, verify the recipient and body, then discard it. There should be no Formspree request.
- Configured: build with a dummy public ID and intercept `https://formspree.io/f/**` in Playwright **before** opening the page. Mock a delayed 200 response, HTTP 422 and an aborted request. Check the pending button, successful reset and retained fields on failure. Confirm empty fields, invalid email and a populated `_gotcha` prevent requests. Never submit to a live endpoint in automated tests.
- At desktop and mobile widths, check keyboard navigation from “Get in touch”, validation focus, the enquiry email link, general contact links and back-to-top. With JavaScript disabled, check native validation and intercept the native POST to verify the same fields and destination.

## Optional analytics

`app/analytics.tsx` loads Google Tag Manager `GTM-P5BS3DR7` only after explicit acceptance, including on preview builds. Footer **Cookie settings** lets visitors change the `sos:analytics:v2` choice. The new version requests fresh consent for measuring successful enquiries. After a successful enhanced form POST, consenting browsers push only `{ event: "enquiry_sent" }` to the data layer. Check the custom event mapping in GTM before relying on conversion reports. Rejection after acceptance reloads open tabs. No code here configures a GA4 measurement ID.

Before launch audit the container, confirm the intended GA4 destination, disable automatic form tracking, exclude personal data, keep advertising denied and use a single SPA pageview strategy. See [owner checks](DATA-INVENTORY.md). Revisit consent and change the preference key version if the purposes change.

For local QA, intercept all external traffic **before navigation**. Stub the exact GTM script with a local response. Verify zero Google requests before a choice and after rejection, one bootstrap per accepted document, no duplicates on client navigation and no reload of GTM after withdrawal. Use synthetic cookies to test removal. Never publish a container from the test workflow.

## Content

The homepage composition lives in `app/page.tsx`. The layout and individual routes use the shared metadata helper. The product illustrations use example data. The checklist icon comes from [Pokédex Checklist](https://www.pokedexchecklist.com/icon1.png); the paired images come from the [Toon Style AI](https://www.toonstyleai.app/) gallery (man with dog). Confirm permission to reuse these assets before publication.

## Local production QA — 20 December 2026

An isolated copy of the checkout used `npm ci --no-audit --no-fund`, lint, build and `next start` to avoid disturbing a running server. Source and lockfile matched the checkout. Node 24.18.0 ran under Rosetta on Apple Silicon; Next 16.5.3 prerendered all six routes. npm warned that the locked ESLint 9 release is out of support. No dependency upgrade or vulnerability audit was part of this check.

Lighthouse 13.9.1, headless Chromium 159, one final fresh navigation per route and device, localhost HTTP, no analytics consent, external hosts blocked. Simulated mobile: 150 ms RTT, 1,638 Kbps, 4× CPU slowdown; desktop: 40 ms, 10,240 Kbps, 1×. Accessibility, Best Practices and SEO each scored 100 throughout. These lab results exclude real tag costs, network distance and hosting configuration.

| Route | Performance mobile / desktop | LCP seconds mobile / desktop | Mobile CLS |
| --- | --- | --- | --- |
| `/` | 100 / 100 | 1.1 / 0.6 | 0.003 |
| `/about` | 98 / 100 | 2.3 / 0.4 | 0.004 |
| `/consulting` | 98 / 100 | 2.3 / 0.5 | 0.001 |
| `/legal` | 100 / 100 | 1.8 / 0.5 | 0.001 |
| `/privacy` | 98 / 100 | 2.3 / 0.5 | 0.010 |
| `/terms` | 100 / 100 | 1.7 / 0.5 | 0.001 |

Mobile total blocking time was 10 ms per route; desktop TBT and reported CLS were zero. The mobile homepage transferred 300 KiB, including 164 KiB of scripts, one 48 KiB Inter WOFF2 and 31 KiB of images. Rendering the prompt in the initial HTML reduced homepage mobile CLS from 0.180 to 0.003. With hydration delayed, content positions stayed stable for fresh, accepted, rejected, storage-blocked and JavaScript-disabled visits.

- Chromium at 320, 390, 768, 1024 and 1440 px: checked navigation fit, image decoding, fonts, reduced motion, page metadata, mail links, real 404 with `noindex` and keyboard route home. Tested internal targets, keyboard controls and axe WCAG 2.0/2.1 A/AA at 320, 390, 768 and 1440 px with no violations detected. WebKit 27.2 at 375 px passed touch navigation, section links and saved rejection. Automated results do not replace assistive technology testing.
- Verified headers, sitemap, robots, JSON-LD, icons and brand asset responses. Checked native and enhanced Formspree payloads with and without optional values, validation, spam handling, duplicate prevention and HTTP 422 recovery using interception. Simulated GTM acceptance, reload, client navigation, withdrawal across tabs and cookie removal under CSP. No live analytics or enquiry delivery.
- External HEAD checks returned 200 for the four products, founder portfolio and causaLens. Manually verify LinkedIn (999) and ICO (403) in a normal browser. Repeat the deployment checks above after launch.

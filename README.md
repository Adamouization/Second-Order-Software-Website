# Second Order Software

Studio website using the Next.js App Router, TypeScript, Tailwind CSS and npm. Next.js prerenders `/`, `/about`, `/consulting`, `/legal`, `/privacy` and `/terms`. The interactive SVG in `app/plot.tsx` responds to the mouse and respects reduced motion. Fonts and preview images are served locally.

**Launch review required.** The legal pages are drafts dated 20 December 2026. Resolve the geographic business address disclosure, jurisdiction, provider settings and other [inventory checks](DATA-INVENTORY.md) before publication. “Available on request” is interim wording. Never put private details in the public site configuration.

## Development

Use Node.js 24 and npm. Install the locked dependencies with `npm ci`, then run `npm run dev` and open http://localhost:3000.

- `npm run lint` checks the project with ESLint.
- `npm run build` creates the production build and checks TypeScript.
- `npm start` serves that build locally.

## Deploying on Vercel

Import the repository into Vercel, select the Next.js preset and leave the root directory, build and output settings at their defaults. No secrets, database or environment variables are required. Connect the production domain under Project Settings → Domains.

`app/site.ts` holds public identity, domain, contacts, profiles and product links. Confirm delivery to `hello@secondorder.software` for general and privacy enquiries and `work@secondorder.software` for consulting. Check outside-work and IP restrictions before accepting projects.

## Consulting enquiries

The consulting form defaults to `https://formspree.io/f/mvkrwgbj` with no local or Vercel configuration. Native and JavaScript submissions both POST required `name`, `email`, `message`, optional `phone` and `company`, and the `_gotcha` spam trap. JavaScript adds inline validation and submission feedback. Without JavaScript the browser uses native validation and follows Formspree’s response. Introductory calls are arranged by correspondence.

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

`app/analytics.tsx` loads Google Tag Manager `GTM-P5BS3DR7` only after explicit acceptance, including on preview builds. Footer **Cookie settings** lets visitors change the `sos:analytics:v1` choice. Rejection after acceptance reloads open tabs. No code here configures a GA4 measurement ID.

Before launch audit the container, confirm the intended GA4 destination, disable automatic form tracking, exclude personal data, keep advertising denied and use a single SPA pageview strategy. See [owner checks](DATA-INVENTORY.md). Revisit consent and change the preference key version if the purposes change.

For local QA, intercept all external traffic **before navigation**. Stub the exact GTM script with a local response. Verify zero Google requests before a choice and after rejection, one bootstrap per accepted document, no duplicates on client navigation and no reload of GTM after withdrawal. Use synthetic cookies to test removal. Never publish a container from the test workflow.

## Content

The homepage composition lives in `app/page.tsx`. The layout and individual routes use the shared metadata helper. The product illustrations use example data. The checklist icon comes from [Pokédex Checklist](https://www.pokedexchecklist.com/icon1.png); the paired images come from the [Toon Style AI](https://www.toonstyleai.app/) gallery (man with dog). Confirm permission to reuse these assets before publication.

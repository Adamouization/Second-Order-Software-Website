# Second Order Software

Single-page studio website using the Next.js App Router, TypeScript, Tailwind CSS and npm. Next.js prerenders the homepage. The interactive SVG in `app/plot.tsx` responds to the mouse and respects reduced motion. Fonts and preview images are served locally.

## Development

Use Node.js 24 and npm. Install the locked dependencies with `npm ci`, then run `npm run dev` and open http://localhost:3000.

- `npm run lint` checks the project with ESLint.
- `npm run build` creates the production build and checks TypeScript.
- `npm start` serves that build locally.

## Deploying on Vercel

Import the repository into Vercel, select the Next.js preset and leave the root directory, build and output settings at their defaults. No secrets, database or environment variables are required. Connect the production domain under Project Settings → Domains.

Before publishing, confirm that `hello@secondorder.software` can receive enquiries. The contact link opens the visitor’s email client. Edit `email` in `app/page.tsx` to change it.

## Content

Product links, descriptions, services and the founder profile live in `app/page.tsx`. Page metadata lives in `app/layout.tsx`. The product illustrations use example data. The checklist icon comes from [Pokédex Checklist](https://www.pokedexchecklist.com/icon1.png); the paired images come from the [Toon Style AI](https://www.toonstyleai.app/) gallery (man with dog). Confirm permission to reuse these assets before publication. Other references: [GlobeFlix](https://www.globeflix.app/), [The Daily Receipt](https://www.thedailyreceipt.com/) and [Adam Jaamour’s portfolio](https://adam.jaamour.com/).

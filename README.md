# Olrich Academy

Public homepage and About page built with React, TypeScript and Vite. The homepage includes the programme finder, school filters, entry requirements and WhatsApp enquiries. About includes the Academy’s history, mission, creed, values and institutional recognition.

## Run locally

From the repository root with Node.js 24 and npm installed, run `npm ci` followed by `npm run dev`. Visit `/` and `/about/` at the address printed by Vite.

## Check and build

Run `npm run lint`, `npm test` and `npm run build`. Preview the generated site with `npm run preview`. The build renders both entry points to HTML before React adds interactivity. Serve the contents of `dist` from the domain root with directory index support. Both pages have their own HTML files.

## Content

- Edit programme information in `src/content/programmes.ts` and enquiry destinations in `src/content/contact.ts`.
- Institutional lists and commitments live in `src/content/academy.ts`. Page introductions and layouts live in `src/Home.tsx` and `src/About.tsx`.
- Artwork and licensed local fonts live in `public/assets`. Learner imagery illustrates the training experience. It does not identify enrolled learners or document campus facilities.

See `AGENTS.md` for design rules, sources and manual checks. The site sends no enquiries itself. Visitors decide whether to send their message in WhatsApp or email.

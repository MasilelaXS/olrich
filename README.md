# Olrich Academy

The public site is built with React, TypeScript and Vite. It includes Home, About, the programme catalogue, two schools, individual programme pages, Admissions, FAQs and Contact. The student portal is separate.

## Development

Use Node.js 24 and npm. Run `npm ci` and `npm run dev` from the repository root. Check changes with `npm run lint`, `npm test` and `npm run build`. Preview the production output using `npm run preview`.

The build renders every route from `src/content/site.ts` as HTML before React adds interactivity. Serve the contents of `dist` at the domain root with directory indexes enabled. Configure missing routes to return `404.html` with HTTP status 404. The sitemap, canonical links, social metadata and robots file use the website address from the contact configuration.

## Editing content

- Update programmes, school names, types and entry requirements in `src/content/programmes.ts`. Keep stable slugs for shared URLs. Select homepage highlights in `src/components/Study.tsx`.
- Maintain the academy's commitments and recognition names in `src/content/academy.ts`, questions in `src/content/faq.ts`, and destinations in `src/content/contact.ts`.
- Store brand artwork, locally licensed fonts and web images in `public/assets`. Generated images illustrate study areas and do not document real learners or campus facilities. Keep source documents outside the repository.

## Learner journey

The catalogue accepts `q`, `school`, `type` and `level` query parameters. Comparison selections last for the current page. Programme links preselect the subject on the contact page. The visitor reviews the draft and chooses whether to send it in WhatsApp or email. There is no server-side submission, registration, storage of learner details or application tracking.

See `AGENTS.md` for the brand rules and verification checklist.

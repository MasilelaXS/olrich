# Olrich Academy

The public site is built with React, TypeScript and Vite. It includes Home, About, the programme catalogue, two schools, individual programme pages, Admissions, FAQs and Contact. The student portal is separate.

## Development

Use Node.js 24 and npm. From the repository root, stop any running dev server and check your branch with `git status -sb`. The website is on `feature/home-and-about`. A plain pull only updates the current branch.

```sh
git fetch origin
git switch feature/home-and-about
git pull --ff-only origin feature/home-and-about
npm ci --include=dev
npm run dev
```

Open the local address Vite prints. The homepage should say “Your future starts here”. If you see “Get started”, check your branch and the folder running Vite. Check changes with `npm run lint`, `npm test` and `npm run build`. Preview the production output using `npm run preview`.

The build renders every route from `src/content/site.ts` as HTML before React adds interactivity. GitHub Pages serves this project under `/olrich_web/`; the Vite asset base, router and prerendered links use that prefix. Publish the contents of `dist` at the repository root and open `https://masilelaxs.github.io/olrich_web/`. Keep directory indexes enabled and configure missing routes to return `404.html` with HTTP status 404. The sitemap, canonical links, social metadata and robots file use the website address from the contact configuration.

## Frontend

- React Router uses the same routes for static rendering and browser navigation. Links between pages, search and filters update the URL without a document reload. Direct visits and refreshes work on static hosting with directory indexes.
- Tailwind CSS runs through the Vite plugin. The colour, font and breakpoint tokens live in `src/styles.css`. Existing CSS retains the geometric artwork, portrait mask and tailored responsive details.
- Lucide React supplies the interface icons through `src/components/Icon.tsx`. The logo, brand frame and artwork remain separate.
- Embla selects a slide every nine seconds or on a swipe, drag or control activation. Desktop images exit to the right, revealing a stationary portrait inside the fixed frame while the copy fades. On phones the entire slide fades in place. Swipes and pointer selections restart the timer. Pause keeps the slideshow still until Play. The left and right arrow keys work while a slide control has focus. Motion fades in school and introductory photos as they enter view. Reduced motion disables rotation and animations.
- Inner pages share a full-width photographic header. On small screens the bottom bar links to the four main destinations and the menu holds the complete navigation. Programme filters expand on demand.
- Each of the ten dots in the About page emblem is a button for one value and its commitment. The positions in `src/components/ValueExplorer.tsx` match the supplied 668 × 718 image. Keep the values in their original order. Opening a full description suspends rotation until it closes.

## Editing content

- Update programmes, school names, types and entry requirements in `src/content/programmes.ts`. Keep stable slugs for shared URLs. Select homepage highlights in `src/components/Study.tsx`.
- Maintain the academy's commitments and recognition names in `src/content/academy.ts`, questions in `src/content/faq.ts`, and destinations in `src/content/contact.ts`.
- Store brand artwork, locally licensed fonts and web images in `public/assets`. Generated images illustrate study areas and do not document real learners or campus facilities. Keep source documents outside the repository.

## Learner journey

The catalogue accepts `q`, `school`, `type` and `level` query parameters. Comparison selections last for the current page. Programme links preselect the subject on the contact page. The visitor reviews the draft and chooses whether to send it in WhatsApp or email. There is no server-side submission, registration, storage of learner details or application tracking.

See `AGENTS.md` for the brand rules and verification checklist.

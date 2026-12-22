# Olrich Academy website

## Scope and content

- The public site includes Home, About, both schools, a filterable catalogue, programme comparison, individual programme pages, Admissions, FAQs and Contact. Enquiries open WhatsApp or email drafts. Keep the source documents private. The student portal, data collection and online application processing are outside this scope.
- Use Olrich Academy Revised Company WEBSITE.docx for the institution and Olrich_Academy_Prospectus_Final.pdf for programme and contact information. Keep the organisation’s 2005 start distinct from the 2014 Training Solutions Division and Academy. Retain all ten values in their supplied order, with their commitments.
- List exactly the five supplied names under Accreditation and Institutional Recognition. Do not infer programme-specific endorsements, add third-party marks or promise admission, funding, pricing or employment.
- Keep institutional copy, programmes and contact data under src/content. Use a single source for each. Do not commit private source documents.

## Design and implementation

- Preserve the supplied 3D lockup, ten separate dots, navy cap, left gold tassel, slogan, proportions and 15% emblem-height clearspace. Use the supplied diagonal frame and aperture as a pair. Retain the portrait overlap and never redraw the signature. Photography is illustrative.
- Use #70031C crimson, #646469 graphite, #F4F4F5 mist and white. Local Bebas Neue for display type and Montserrat for text. Preserve the two-line Your future starts here heading, short rule and angled primary action. Line up buttons with the text edge and use the shared lower-right diagonal cut on primary actions and school arrows. Use the light button treatment on crimson backgrounds.
- Use React, TypeScript, Vite, Tailwind CSS, Lucide React, React Router, Motion and Embla Carousel. Do not add shadcn/ui. Use the Tailwind tokens and existing CSS for bespoke artwork. Use React Router for internal navigation, native links for external destinations and the shared icon component for interface glyphs. Keep content visible before hydration. Respect reduced motion for autoplay, scroll reveals and interface transitions. Keep all pages directly addressable with meaningful HTML before hydration. Keep links and disclosures accessible by keyboard, including on mobile. Prefer native controls. No simulated functionality.
- Rotate the homepage carousel every 6.5 seconds while visible. Pause on manual interaction, keep a play/pause control and disable rotation for reduced motion. Each slide moves as a unit, including its headline, actions, photograph and frame. Keep the controls fixed and outside the track. Only the selected panel is interactive. Preserve normal vertical scrolling, touch swiping, arrow keys on the controls and direct selection. Use Motion for the study options and section entrances.
- Use the shared full-width photographic Masthead with a crimson overlay and white copy on every inner page. Reserve the diagonal learner frame for Home. Keep a single-column reading order on phones. Use the shared responsive grids for paired content.
- On mobile keep Home, Study, Admissions and Contact in the bottom bar, clear of the comparison controls and device safe area. Keep the other destinations in the menu. Collapse catalogue filters on phones. Use a single visible focus border for text fields and selects.
- On About pair each of the ten original dots, top to bottom, with the corresponding value and commitment. Keep the transparent controls aligned to the supplied artwork, provide previous and next buttons and render all ten values without scripting.

## Verification

Use Node.js 24 on feature/home-and-about. Run npm ci, npm run lint, npm test and npm run build. Serve dist with npm run preview. Check every generated route directly and by navigation, desktop and narrow screens, keyboard navigation, school filtering, zero matches and reset, programme details, the ten values and all contact links. Check WhatsApp and email targets without sending messages. Inspect for overflow and ensure full text remains visible at increased zoom.

The route registry drives prerendering and client page selection. Keep stable links and per-page metadata. Test query links, reset and reloading, comparison of two or three programmes, the three-selection limit, Escape and mobile navigation. Confirm that a programme and topic survive both draft links. Keep the prospectus request available through admissions without exposing source documents. Check heading order, visible focus and contrast at phone and desktop widths.

Check the hero at 1366 × 639 and on phones. Verify next and previous wrap, each indicator, keyboard focus, touch in both directions, resize while on a later slide, reduced motion and no jump in section height. Confirm the first programme link works before hydration. Test automatic rotation, pause and resume. Verify all ten dot targets and commitments, opening and closing filters, bottom navigation and the sticky comparison bar at 320 and 390 pixels.

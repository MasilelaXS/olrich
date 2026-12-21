# Olrich Academy website

## Scope and content

- The public site includes Home, About, both schools, a filterable catalogue, programme comparison, individual programme pages, Admissions, FAQs and Contact. Enquiries open WhatsApp or email drafts. Keep the source documents private. The student portal, data collection and online application processing are outside this scope.
- Use Olrich Academy Revised Company WEBSITE.docx for the institution and Olrich_Academy_Prospectus_Final.pdf for programme and contact information. Keep the organisation’s 2005 start distinct from the 2014 Training Solutions Division and Academy. Retain all ten values in their supplied order, with their commitments.
- List exactly the five supplied names under Accreditation and Institutional Recognition. Do not infer programme-specific endorsements, add third-party marks or promise admission, funding, pricing or employment.
- Keep institutional copy, programmes and contact data under src/content. Use a single source for each. Do not commit private source documents.

## Design and implementation

- Preserve the supplied 3D lockup, ten separate dots, navy cap, left gold tassel, slogan, proportions and 15% emblem-height clearspace. Use the supplied diagonal frame and aperture as a pair. Retain the portrait overlap and never redraw the signature. Photography is illustrative.
- Use #70031C crimson, #646469 graphite, #F4F4F5 mist and white. Local Bebas Neue for display type and Montserrat for text. Preserve the two-line Your future starts here heading, short rule and angled primary action.
- Use React, TypeScript, Vite, Tailwind CSS, Lucide React, React Router and Motion. Do not add shadcn/ui. Use the Tailwind tokens and existing CSS for bespoke artwork. Use React Router for internal navigation, native links for external destinations and the shared icon component for interface glyphs. Respect reduced motion and avoid animating the initial render. Keep all pages directly addressable with meaningful HTML before hydration. Keep links and disclosures accessible by keyboard, including on mobile. Prefer native controls. No simulated functionality.

## Verification

Use Node.js 24 on feature/home-and-about. Run npm ci, npm run lint, npm test and npm run build. Serve dist with npm run preview. Check every generated route directly and by navigation, desktop and narrow screens, keyboard navigation, school filtering, zero matches and reset, programme details, the ten values and all contact links. Check WhatsApp and email targets without sending messages. Inspect for overflow and ensure full text remains visible at increased zoom.

The route registry drives prerendering and client page selection. Keep stable links and per-page metadata. Test query links, reset and reloading, comparison of two or three programmes, the three-selection limit, Escape and mobile navigation. Confirm that a programme and topic survive both draft links. Keep the prospectus request available through admissions without exposing source documents. Check heading order, visible focus and contrast at phone and desktop widths.

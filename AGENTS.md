# Project guidance

## Approved scope
- Static Olrich Academy website under maintenance with approved 3D emblem (transparent background and shadow), all five supplied video clips, a contrast-preserving overlay and all 12 programme entries.
- Provide WhatsApp enquiries at 013 269 0590. No invented accreditation claims, admission dates or missing qualification fields.
- Responsive layout, accessible keyboard focus, footer motion control and static fallback.

## Architecture
- `index.html`: canonical programme catalogue and page semantics; native school accordions closed initially; one school open at a time; content remains usable without JavaScript.
- `styles.css`: responsive design, theme variables, motion and overlay.
- `app.js`: background playlist and playback state; no other dependencies.
- `assets/`: approved logo, favicon, posters and encoded media.
- Keep runtime dependency-free and deployable to static/cPanel hosting. Do not modify qualification data without approval.

## Design
- Uniform translucent dark overlay, flat burgundy/navy panels and white typography derived from the supplied emblem. No CSS gradients or decorative glow.
- Keep programme metadata subordinate but readable; preserve sufficient contrast over every video.
- Prefer local assets, responsive layouts and motion respecting user preferences.

- Use restrained 6–10px corner radii on cards and buttons; preserve circular playback control and status indicators.

## Validation
- Run `node --check app.js` and verify all referenced local assets exist.
- Test desktop and mobile widths, all 12 programmes, links, clip rotation, looping, footer pause/resume, accordion keyboard and exclusive expansion, reduced-motion and fallback behaviour. Check browser console and network on the actual hosting environment before release.

## Autoplay reliability
- Initial video is declared in HTML with muted inline native autoplay and a loop fallback. JavaScript takes over the playlist, distinguishes browser playback denial from an intentional pause, and retries on interaction or page activation. Preserve reduced-motion and footer control. Version static CSS/JS URLs when deploying changes to avoid stale cached assets.

## SEO
- Preserve the approved Under construction heading and all 12 programme entries. Use a descriptive search title, description, indexable HTML, native accordions, Open Graph and X metadata, a square favicon and an optimised 1200×630 branded JPEG.
- JSON-LD describes the educational organization, website and 12 programme entries; match every programme name, identifier, level (when supplied) and credit count to the visible catalogue. Update the graph whenever the catalogue changes. Do not invent accreditation, admission dates, addresses or qualification attributes.
- The official domain is unconfirmed. Do not publish guessed canonical URLs or sitemaps. Use the offline `configure-seo.py` utility with the confirmed HTTPS homepage before deploying; it sets canonical/social URLs, structured-data URLs and generates the sitemap. It is not a runtime dependency. Preserve existing robots directives and sitemap entries when integrating with an existing site.
- SEO-only release: CSS, JavaScript and videos remain byte-identical to the approved previous release. Verify the structured-data graph, fragment anchors, local assets, generated XML, image dimensions, and ZIP integrity. Live crawling, sharing and indexing must be validated after deployment.

## Approved logo revision
- Use the latest user-approved transparent 3D emblem with ten maroon dots and its existing shadow. Do not redraw or recolor it. All hero, favicon and social preview derivatives must come from this image. Maintain the existing hero image box, website layout, palette, programme content and playback logic. Version changed image filenames to bypass cached older assets.

## Corporate colour revision
- Derive website colours from the approved burgundy logo, not the rejected bright-red or tilted variants. Representative sampled burgundy `#6B0219` and navy `#233348`; complementary silver `#C2C3C6` and white. These are rendered-artwork-derived web colours, not independently confirmed flat brand specifications.
- Define the palette centrally in CSS. Use burgundy for brand emphasis, navy for school panels, and silver/white for legible text and focus. Preserve WhatsApp green for its icon. Preserve the exact approved image assets, geometry, layout, catalogue, SEO data and video behaviour.

## Branding and programme levels
- Header lockup: existing approved emblem with two-line OLRICH ACADEMY name only. Hero lockup: same approved floating 3D emblem and institution name, with the exact slogan `Touch of Technology in education` centred directly below the name. Use existing image assets without redrawing or recolouring; live text is used for crisp, responsive lockups.
- Keep both native school accordions and group each school's catalogue by ascending NQF level, retaining every programme's qualification type, ID and credits. New Venture Creation (SP210401) is NQF Level 2 as supplied by the user. Keep JSON-LD order, positions and levels synchronized with visible HTML. Preserve videos and playback logic.

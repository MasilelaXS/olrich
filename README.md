# Olrich Academy — Maintenance website

Static responsive maintenance landing page, with no framework, build process, third-party JavaScript, database or backend dependency.

## Deploy

1. Back up any existing site files before replacing them.
2. Upload `index.html`, `styles.css`, `app.js`, and the entire `assets/` directory together to the desired web document root (e.g. `public_html` on cPanel).
3. Open the domain over HTTPS. Confirm the page, background playback, programme catalogue and WhatsApp link.

Use a normal static web server for local testing (e.g. `python -m http.server 8000` in this directory). The site does not need PHP. If you want to signal temporary downtime to search engines for an existing live website, configure an appropriate HTTP 503 response and Retry-After at the hosting layer; this package does not change server configuration or HTTP status codes.

## Content

- 12 supplied programmes in two schools. New Venture Creation (SP210401) is NQF Level 2. Programmes are grouped by ascending NQF level within each school, retaining certificate/skills-programme distinctions.
- WhatsApp destination: `https://wa.me/27132690590` (displayed as 013 269 0590). Confirm that the number is registered on WhatsApp before going live.
- The qualification details are reproduced from the supplied information, not independently verified against a qualification register.

## Media

All five original videos are represented in `assets/videos/`. Landscape clips use 1280×720, portrait clips use 540×960, H.264, 24 fps, yuv420p, no audio and fast-start MP4. Each clip retains its original duration within normal frame rounding. Playback is sequential with crossfades and a short look-ahead. Mobile begins with portrait clips. Static posters are used if playback is unavailable; the initial video is declared directly in HTML with native muted inline autoplay and a looping fallback if JavaScript does not initialise. JavaScript takes over the five-video playlist and retries a rejected playback attempt on the next page activation, reconnect, or user interaction. Reduced-motion preferences are respected when JavaScript is available. A discreet footer control provides pause/resume and also pauses logo animation. School accordions are closed initially and mutually exclusive. The transparent logo has both WebP and PNG versions.

## Verification

Node syntax check and archive integrity check. Chromium desktop and mobile tests using embedded copies of the packaged assets passed: muted autoplay, five-clip rotation and looping, footer pause/resume, mobile portrait-first playback, accordion expansion, reduced-motion fallback and recovery from a simulated autoplay denial. Direct local HTTP navigation was blocked by the test environment; actual HTTP serving, live hosting, Safari and physical mobile devices remain unverified.

## Video troubleshooting

Upload the complete package, including `assets/videos/`, and replace the existing HTML, CSS and JS together. The updated asset query strings help bypass old cached scripts/styles. Hard-refresh the page. Confirm that `assets/videos/campus-01.mp4` is served successfully as `video/mp4` (not an HTML error page). Check the server permits media requests, including byte-range requests. Browser autoplay or reduced-motion settings can prevent automatic playback; the footer control remains available. No server settings have been changed by this package.

## SEO deployment — important

This release adds a descriptive search title and description, crawlable programme content, organization/website/course-list JSON-LD, a square favicon, and a 1200×630 branded social preview (`assets/social-share-v2.jpg`). The maintenance page is intended to remain discoverable with a successful HTTP 200 response if it serves as the public landing page during development. For short emergency maintenance on an established site, a temporary 503 may instead be appropriate; do not replace unrelated existing URLs or use 503 indefinitely.

The academy's official homepage URL has not been confirmed. The archive intentionally contains no guessed canonical URL or sitemap and initially uses relative social image URLs. Some sharing crawlers require absolute URLs; therefore complete domain configuration before relying on social previews.

1. Extract this ZIP locally. Run the offline helper using Python 3: `py configure-seo.py https://YOUR-ACTUAL-DOMAIN/` (Windows) or `python3 configure-seo.py https://YOUR-ACTUAL-DOMAIN/` (macOS/Linux). Replace the example with the academy's actual HTTPS domain, including the preferred www/non-www variant. The helper validates the URL and is safe to rerun if the domain changes.
2. Upload the website runtime files (`index.html`, `styles.css`, `app.js`, `assets/`) plus `robots.txt` and generated `sitemap.xml` to the domain root. Do not upload the Python helper or development documentation. If this is an existing site with an established robots.txt or sitemap, merge the directives and retain existing valid URLs rather than blindly replacing them. Do not serve different SEO data to bots and users.
3. Verify the live homepage returns HTTP 200, the canonical URL resolves to it and the image is publicly accessible over HTTPS. Submit the sitemap in Google Search Console after domain ownership verification. Use URL Inspection and the Rich Results Test to check the live site, and test sharing the homepage in WhatsApp/Facebook. Search engines control indexing, ranking, titles, snippets and eligibility for rich results; social platforms control preview caching and rendering.

No claims of accreditation or unprovided qualification details were added. No analytics or tracking scripts were introduced. The prior autoplay code is unchanged; the reported live playback issue remains unresolved pending verification on the actual deployment.

## Logo update
The hero, favicon and social-sharing image now use the latest approved ten-dot 3D logo. Upload the updated `index.html` and `assets/` together. The previous layout, videos and playback logic are unchanged; the reported deployment autoplay issue still requires live diagnosis. If the official domain is available, run the SEO configuration utility before uploading.

## Corporate colour update
The website now uses a palette derived from the approved emblem: burgundy `#6B0219`, navy `#233348`, silver `#C2C3C6` and white. The overlay, school cards, enquiry panel, text accents and browser theme colour have been updated. Logo, favicon, social sharing artwork, content and video assets are unchanged. Upload the new `index.html` and `styles.css` together (retain any deployment-specific canonical/SEO configuration). The stylesheet cache version is now 4.

Colour-release validation: desktop (1440px) and mobile (390px) Chromium rendering passed with embedded local assets and reduced motion enabled; logo loading, theme styles, all 12 programmes, exclusive accordion expansion and horizontal overflow checked. Live HTTP navigation was blocked by the test environment. Autoplay was not retested in this colour-only release.

## Branding and catalogue amendments
The header uses the existing emblem and institution name only. The hero uses the approved floating emblem and institution name, with the exact slogan centred immediately beneath the name: Touch of Technology in education. Both lockups use responsive text rather than a rasterized wordmark. The flat overlay replaces desktop/mobile gradients and the decorative glow. All 12 programmes remain in their respective accordions, grouped by NQF level from lowest to highest. New Venture Creation is Level 2; JSON-LD includes the same level and display order, and the organization slogan. Stylesheet cache version: 6. Existing video assets and JavaScript are unchanged.

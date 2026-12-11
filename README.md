# Maison Bistro — repaired static website

## What changed
- Removed the Three.js implementation and its dynamic import.
- Removed Three.js-only source/assets and the unused empty JavaScript placeholders.
- Standardised mobile navigation across all seven HTML pages.
- Added keyboard Escape handling, focus handling, and consistent ARIA state for the mobile menu.
- Fixed the reservation script filename mismatch.
- Rebuilt shared JavaScript so missing GSAP/ScrollTrigger does not break navigation or page scripts.
- Removed duplicate homepage parallax setup.
- Added reduced-motion support and responsive/accessibility safeguards.
- Kept menu filtering in the shared script so it works without the empty `menu.js`.
- Improved reservation date validation and safe text rendering.
- Made the contact and reservation demo messages explicit: no message or booking is sent/stored.

## Run locally
Open `index.html` in a browser, or serve the folder with a local web server.
For example, with XAMPP, copy the `maison-bistro` folder into `htdocs` and visit:
`http://localhost/maison-bistro/`

## Important production limitation
This ZIP is a static frontend. It does not include a PHP backend, database, email provider configuration, or a live reservation availability system.
The contact form therefore does not deliver emails, and the reservation form does not book a real table. Restaurant email and social profile links are intentionally shown as “coming soon” because no verified business contact details were provided. Do not publish these forms as live booking/contact services until a backend and restaurant contact details have been configured and tested.
# maison-bistro

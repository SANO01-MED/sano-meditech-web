# Sano Meditech Solutions — Copilot Instructions

## Brand & Copy
- Always use **Sano Meditech Solutions** (never "Sano Meditech Ventures").
- Footer copyright only: `© 2026 Sano Meditech Solutions`.
- No internal SOP jargon or backend workaround wording in public UI copy.

## Design System (Clinical Light Aesthetic)
- Primary surface: `#FFFFFF` | Secondary surface: `#F8FAFC`
- Primary text: `#0F172A` | Accent: `#0D9488`
- Clean HTML/CSS cards, crisp spacing, subtle borders, mobile-first layout.
- Shared styling lives in `styles.css` using CSS custom properties (`:root`).
- Shared UI behavior lives in `js/main.js` (loaded with `defer`).

## Technical & Preservation Rules
- Vanilla HTML, CSS, and JS only (no npm build step, React, or Tailwind CLI).
- NEVER break existing element IDs, form `name` attributes (including `name="cert"`), Apps Script `doGet`/`doPost` URLs, QR `?cert=` lookup logic, Firebase imports, or `firestore.rules`. Leave the extensionless `cpr` file untouched (do not rename, merge, or delete it).
- Escape any dynamic/API string before inserting into the DOM (prevent XSS).
- Keep `<header>` and `<footer>` in static HTML on each page for SEO; use `js/main.js` for behavior (mobile menu toggle, active link highlight, sticky header state, scroll reveals).
- Keep canonical tags targeting `https://sanomeditechsolutions.com.ng/`.
- Never hardcode API keys, Termii credentials, tokens, or recovery codes client-side.
## Visuals & Media Rules
- Do NOT reference `hero1.jpg`–`hero3.jpg` or `about1.jpg`–`about2.jpg` anywhere in the site (leave the files untouched on disk until I decide to delete them).
- Do NOT invent external image URLs (e.g., Unsplash/Pexels links or placeholder services).
- Use `logo.png` for branding.
- For hero and section visuals, build clean HTML/CSS UI preview cards, subtle CSS backgrounds/gradients, and lightweight inline SVGs using `#FFFFFF`, `#F8FAFC`, `#0F172A`, and `#0D9488`.
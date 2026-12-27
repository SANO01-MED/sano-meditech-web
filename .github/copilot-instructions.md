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

## Contact Info, Icons & Legal Copy (Approved)
- Brand & compliance line: `Sano Meditech Solutions • Reg No: 9753717 • NDPA 2023 Compliant • © 2026 Sano Meditech Solutions`
- General & Support email: `sanomeditechsolutions@gmail.com`
- Company / Partnerships / Direct email: `notify@sanomeditechsolutions.com.ng` (do NOT use `anu@sanomeditechsolutions.com.ng`)
- Phone / WhatsApp: `+234 915 771 3591` (`tel:+2349157713591`, `https://wa.me/2349157713591`)
- X (Twitter): `@AnuMeditech` (`https://x.com/AnuMeditech`)
- Contact & social icons: use lightweight inline `<svg>` icons only (`width="16" height="16"`, `viewBox="0 0 24 24"`, `aria-hidden="true"`, inheriting `currentColor`) for Mail, Phone, WhatsApp, and X. Never pull external icon CDNs or image URLs.

## Component & Footer Lock
- Footer (`.site-footer.clinical-footer`): light `#f8fafc` / dark `#0f172a` surfaces, readable contrast, `2px solid var(--brand-red)` top and bottom borders, subtle `var(--brand-red)` heading underlines, and red link hover/focus states (`var(--brand-red)` light, `var(--brand-red-hover)` dark). Do not use black backgrounds, `#ffffff` links on light surfaces, `#fecaca`, `#bfdbfe`, or legacy `#0ea5e9`.
- Buttons: preserve existing classes (`.btn`, `.btn-primary`, `.btn-secondary`, `.btn-teal`, `.btn-whatsapp`). Style `.btn-whatsapp` with `background-color: var(--success-text)` (`#15803d`), hover `#166534`, and `#ffffff` text for clear recognition and readable contrast.
- Dark mode (`html.dark`): maintain readable footer text and link contrast while retaining the approved `--brand-red` borders, heading underlines, and hover accents; do not use `#fecaca`, `#bfdbfe`, or `#0ea5e9`.

## Workflow Rule for Edits
- Read source files directly (`index.html`, `styles.css`, `.github/copilot-instructions.md`); do not guess code state from the browser preview tab.
- Leave the `cpr` route/directory completely untouched.
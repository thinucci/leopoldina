# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project
Static landing page for **Leopoldina Carnes**, a Brazilian butcher shop. Full requirements are in `SPEC.md`.

## Development

No build step. Open `index.html` directly in a browser or use any static file server:

```bash
# Python
python -m http.server 8080

# Node (npx)
npx serve .
```

No linter, test runner, or package manager. Keep it that way unless explicitly asked.

## Stack
- HTML5 + CSS3 + Vanilla JS — no frameworks, no dependencies, no bundler
- Mobile-first, single-page with smooth scroll

## Design System
- **Colors (CSS variables in `:root`):** `--bg: #1a0a00` | `--primary: #FF6B00` | `--accent: #8B3A00` | `--text: #fff`
- **Headline font:** Inter Bold (900 weight) with `clamp()` sizing
- **Key motifs:** orange diagonal stripe (ref1.png) via `clip-path`; warm radial glow (ref2.png) via `radial-gradient`

## Key Conventions
- All copy in **Portuguese (Brazil)**
- Primary CTA always links to WhatsApp (`https://wa.me/55XXXXXXXXXXX` — replace before deploy)
- Form submit should open WhatsApp with pre-filled message (no backend)
- Images in `assets/images/`; existing photos in `img/` (churrasco.jpg, churrasco2.png)

## Sections (order)
1. **Hero** — full-screen, diagonal stripe bg, tagline + CTA
2. **Diferenciais** — 3 icon cards (Qualidade, Frescor, Entrega)
3. **Produtos** — grid of cuts with badge, name, price, WhatsApp CTA per card
4. **Contato** — form + WhatsApp button, orange glow effect
5. **Footer** — address, hours, social links

## Do Not
- Add npm/node/build tooling unless asked
- Use any CSS framework (Bootstrap, Tailwind, etc.)
- Add JS libraries or external dependencies

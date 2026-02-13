# My Valentine - Project Conventions

## Overview
Cute, interactive Valentine's Day webpage with a CSS-drawn honey bear character.
Single-page app with a "you can't say no" mechanic across 5 screens.

## Tech Stack
- Plain HTML/CSS/JS (no frameworks, no build tools)
- Hosted on GitHub Pages

## File Structure
- `index.html` — Single page with all 5 screen sections
- `css/style.css` — All styles, animations, mobile-first responsive
- `js/script.js` — State machine, animation triggers, event handlers
- `photos/` — 10 renamed couple photos (boat, sunset-coast, three-sisters, tree-cuddle, cliffs-sunset, tent, new-years, cabin-cooking, rainy-picnic, light-tunnel)

## Conventions
- BEM naming for CSS classes (e.g., `.bear__head`, `.bear--happy`)
- CSS custom properties for the color palette
- Mobile-first responsive design (base styles for 320px+)
- No external dependencies except Google Fonts (Bubblegum Sans)
- `const`/`let` only (no `var`), `addEventListener` only (no inline handlers)
- The bear character is called "Honey Bear" (never "Winnie the Pooh")

## Color Palette
- `--honey-gold: #F4C553`
- `--honey-dark: #D4A534`
- `--bear-red: #E74C3C`
- `--warm-cream: #FFF8E7`
- `--blush-pink: #FFB5B5`
- `--text-brown: #5D4037`
- `--honey-light: #FFE0A0`

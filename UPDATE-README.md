# Shrawani Ingle — portfolio design update

This is a modification of the original `new_portfolio` React/Vite project supplied by Shrawani, not a replacement with a different website.

## Changes
- Personal palette: warm ivory (#F6F1E7), ink charcoal (#262523), botanical olive (#788267), sunflower gold (#E9CA78), dusty rose (#B78380).
- DM Sans body type and editorial serif headings (The Seasons if installed, Playfair Display as an available web-font fallback).
- Responsive, scroll-linked portrait: a silent, 4-second, portrait-format video; scroll progress seeks through the actual video, with a static reduced-motion state.
- Reworked hero and campaign snapshot, nav layout, warm section surfaces, and restrained scroll entry transitions.
- All original case-study data, service prices, pricing currencies, contact details, package dependencies, and enquiry form logic remain unchanged.

## Run locally
Open this folder in VS Code and use Terminal:
```sh
npm ci
npm run dev
```
Then open the local address printed by Vite. For a production build run:
```sh
npm run build
npm run lint
```

## Apply to the current Vercel project
Use the existing `new_portfolio` repository, not a new Vercel project. Copy the updated source and assets into your existing checkout (preserve its `.git` folder, environment files, and uncommitted work). Review the diff, then commit and push only the intended changes to its connected branch. Vercel should build the existing project as before; check its deployment before assuming the live URL is updated.

The existing form only simulates a successful submission; it has no real delivery endpoint in the source. This behavior has not been changed. Connect a genuine enquiry backend before relying on the form for business leads.

## Verification
Production build and TypeScript checks passed. Desktop browser checks confirmed video start and end scroll positions, working currency switch, service plan modal, enquiry service selection, case-study filters and tabs. Responsive CSS and reduced-motion behavior were implemented; no real inquiry was submitted.

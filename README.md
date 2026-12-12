# Kufta online ordering — front-end clone

A front-end-only copy of the Kufta / علي قديمو online ordering storefront, built with **Next.js (App Router)** and **Tailwind CSS v4**, Arabic RTL, fully responsive.

- Mobile / tablet (< 768px): single column with header, hero carousel and menu.
- Desktop (≥ 768px): fixed cover photo on the left, scrollable ordering panel on the right (5/12 width), like the original.

## Pages
- `/` home: store header, order method row, promo card, filter & sort, category grid (or full sorted product list)
- `/category/[slug]` product grid with add / quantity controls
- `/product/[category]/[slug]` product details, box sandwich picker, notes, reviews, "usually bought with"
- Cart drawer, order options (delivery / pickup branches), search, filter & sort sheets
- `/checkout` contact form + summary (UI mock, nothing is submitted)
- `/contact` store info and branches, `/profile` account menu

No backend: the menu is static data in `src/data/menu.ts`; the cart and order choice are kept in `localStorage`.

## Run
```bash
npm install
npm run dev
```

## Build (static export)
```bash
npm run build          # outputs ./out
```
GitHub Pages deploy runs from `.github/workflows/pages.yml` with `NEXT_PUBLIC_BASE_PATH=/<repo-name>`.

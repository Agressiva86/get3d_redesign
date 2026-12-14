# get3D architecture (current repo)

Read this when you need paths, CSS workflow, or what not to touch.

## Commands

```bash
npm run dev
npm run sync:css    # python scripts/build_tailwind_layers.py
npm run build
```

If you change `css/styles.css`, run `npm run sync:css`.
If you change `js/main.js` or `js/category-listing.js`, `npm run sync:js` (also part of `npm run build`).

## Pages

| Route | File | Role |
|---|---|---|
| `/` | `src/pages/index.astro` | Homepage sections |
| `/kategoria/[slug]` | `src/pages/kategoria/[slug].astro` | Archive / product loop |
| `/produkt/[slug]` | `src/pages/produkt/[slug].astro` | Single product |
| `/producent/[slug]` | `src/pages/producent/[slug].astro` | Manufacturer listing |
| Styleguide | `styleguide.html` | Visual inventory |

Homepage section order in `index.astro`: SkipLink, Header, Hero, CatPicks, Bestsellery, PrintGuide, BrandSpot, Makers, Faq, WhyGet3d, Poradniki, Footer, SiteOverlay, CartDrawer, CookieConsent.

Do not reorder homepage sections unless asked.

## Where to edit

| Kind | Path |
|---|---|
| Homepage / chrome sections | `src/components/sections/*.astro` |
| Product UI | `src/components/product/` |
| Category filters / pager | `src/components/category/` |
| Catalog mocks | `src/data/` |
| Design tokens | `src/styles/tailwind/theme.css` |
| Theme (light/dark) | `src/styles/tailwind/theme-mode.css` |
| Section CSS | `src/styles/tailwind/components/<name>.css` |
| Global primitives (buttons, price, chips) | `src/styles/tailwind/components/primitives.css` |
| Layout wrap | `src/styles/tailwind/components/layout.css` |
| JS | `js/main.js`, `js/category-listing.js` |
| Layout shell | `src/layouts/BaseLayout.astro` |

Section CSS files do not get imported from `.astro` components. Styles come from `src/styles/app.css`.

## CSS source of truth

```
src/styles/app.css              # Tailwind + nav variants
src/styles/tailwind/
  theme.css                     # @theme tokens
  fonts.css                     # Geist + Familjen Grotesk
  base.css
  theme-mode.css
  components/*.css              # one shop section ≈ one file
  responsive.css
```

**Do not** treat `public/css/get3d.css` as current.
**Do not** hand-edit `dist/`.

`css/styles.css` is a legacy monolith some sections still sync from. Migrated sections use utilities in `.astro` plus `tailwind/components/`. See `docs/tailwind-migration.md`.

### Tokens to reuse (do not replace)

From `theme.css`:

- Fonts: `--font-sans` Geist, `--font-heading` Familjen Grotesk
- Accent: `--color-accent` `#e1415a`
- Ink: `--color-ink` / `--color-stone-*`
- Radius: `--radius-get3d` 0.5rem, `--radius-card` / `--radius-btn` 1.375rem (22px)
- Shadow: `--shadow-get3d`
- Breakpoints: `nav` 61.25rem, `lg` 73.75rem, `xl` 93.75rem
- Container: max **1500px**, horizontal padding **30px**

Utility examples already in use: `text-stone-600`, `bg-accent`, `rounded-[22px]`, `max-[980px]:…`.

### Header exception

Header shell classes (`.nav`, `.nav-top`, `.cat-bar`, `.burger`, search) are hook classes. Do not convert them to utilities — they conflict with `.is-compact` in `responsive.css`.

## JavaScript contracts

`js/main.js` owns: nav/drawer, account popover, button chips, mega-menu “Więcej…”, cart drawer, theme, galleries, and other global widgets. It queries existing class names.

`js/category-listing.js` reads `data-*` on `[data-listing-item]` (tier, name, price, manufacturer, filters, bed dimensions, temps, etc.).

If you change a class or `data-*` used by these scripts, you break the page. Prefer adding attributes over renaming.

## Data layer (mocks until WooCommerce)

| File | Purpose |
|---|---|
| `src/data/products.ts` | `ProductRecord` catalog |
| `src/data/product-card.ts` | Card view-models |
| `src/data/categories.ts` | Archive copy + SEO |
| `src/data/category-filters.ts` | Facets + listing `data-*` |
| `src/data/category-sort.ts` | Archive sort |
| `src/data/listing-catalog.ts` | Listing extras |
| `src/data/product-url.ts` | URLs with base path |
| `src/data/slug.ts` | Slugs |

`ProductRecord.type` is `"simple" | "variable"` on purpose (WooCommerce). Keep `sku`, `priceAmount`, `lowestDisplay`, `inStock`, `variants`, `relatedSlugs`, `accessorySlugs`, `safetyHtml`.

## Icons and images

Use existing `.icon.icon-*` classes and assets under `public/assets/` / `assets/`. Do not add a new icon library.

Product images: keep `width`/`height`, `alt` in Polish, `loading="lazy"` except LCP/hero where the section already differs.

## Verification

After UI work:

1. Check the edited section at desktop and `max-width: 980px`.
2. Confirm light and dark (`data-theme`).
3. Confirm keyboard focus and Polish labels.
4. Confirm product cards still show price, stock, CTA, and lowest price when present.

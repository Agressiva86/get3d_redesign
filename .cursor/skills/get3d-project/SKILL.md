---
name: get3d-project
description: >-
  Domain rules for the get3D e-commerce redesign (Astro + Tailwind, future
  WordPress/WooCommerce). Use when editing sections, product cards, category
  listings, product pages, CSS, copy, or UX in this repo; when proposing
  layout or component changes; or when the user mentions get3D, filament,
  drukarki, WooCommerce, styleguide, or design consistency.
---

# GET3D PROJECT SKILL

Read this skill before changing UI, markup, CSS, copy, or product surfaces.

For file map, CSS workflow, and stack details see [architecture.md](architecture.md).
For WooCommerce mapping and catalog data see [woocommerce.md](woocommerce.md).

## Project overview

get3D is a Polish e-commerce store selling:

1. 3D printers
2. Filaments
3. Accessories
4. Spare parts
5. Service, support, education

The frontend is a static redesign (Astro as HTML templating + Tailwind v4 + vanilla JS). It will be integrated into WordPress and WooCommerce.

All solutions must stay visually consistent **and** portable into a custom WordPress theme.

UI language is **Polish** (`lang="pl"`). Currency is **PLN**. Prices use existing `.mega-price` markup (`zł`, optional `od`, `<sup>00</sup>`, `.mega-save`, `.mega-low`).

---

## PRIMARY RULE — DO NOT REINVENT THE DESIGN

The design language is already established.

Your role is to:

- extend the existing design system
- maintain visual consistency
- improve UX within the current direction
- create components that look like they were designed with the existing UI

Do not:

- introduce a new visual style
- redesign pages unless explicitly requested
- change typography, color, radius, shadow, or spacing systems
- replace established visual patterns
- create components with a different visual language

Treat existing design decisions as intentional unless proven harmful.

---

## EXISTING DESIGN FIRST

Before creating anything new:

1. Reuse an existing component.
2. Extend an existing component.
3. Create a completely new component only if absolutely necessary.

Target ratio: **80% existing patterns / 20% new solutions**.

Reuse these before inventing new UI:

| Need | Existing source |
|---|---|
| Primary product card | `src/components/product/product-card-main.astro` |
| Compact maker card | `src/components/product/product-card-maker.astro` |
| Related/upsell card | `src/components/product/product-card-related.astro` |
| Stock / shipping status | `src/components/product/ProductCardStatus.astro` |
| Buttons | `.btn.btn-red`, `.btn.btn-dark`, `.btn.btn-line` in `primitives.css` |
| Price | `.mega-price`, `.mega-cart`, `.mini-link` |
| AI-generated content label | `src/components/AiPhotoBadge.astro` |
| Tokens | `src/styles/tailwind/theme.css` |
| Visual inventory | `styleguide.html` |

Do not introduce new fonts, icon sets, button shapes, or card radii.

---

## STRICT SCOPE

**ONE TASK = ONE SECTION = ONE COMPONENT.**

Edit only the section the user named (its `.astro` file and dedicated CSS/JS).

- Do not modify unrelated sections.
- Do not refactor the project during a section task.
- Do not change `BaseLayout.astro`, pages, or shared CSS unless asked or strictly required.
- Do not change Header, Footer, CartDrawer, or other shared shells without permission.
- If work outside the specified section is required, stop and ask.

After the task, report: files modified, changes made, verification or remaining issues.

---

## STACK RULES (NOW)

Astro is HTML templating, not an app framework.

- Keep markup close to standard HTML5.
- Prefer vanilla JS in `js/main.js` or existing section scripts.
- Do not add React, Vue, Svelte, Astro Islands, or client hydration unless required.
- Do not build a real checkout, cart backend, or WooCommerce PHP in this repo.
- Catalog mocks live in `src/data/` — extend the existing shapes; do not invent a new data layer.
- Do not edit `dist/` or revive `public/css/get3d.css`.

Preserve `import.meta.env.BASE_URL` and existing URL helpers (`productHref`, `homeHref`, `manufacturerHref`). The site is built for GitHub Pages with a base path.

Light/dark theme uses `data-theme` on `<html>` (`get3d-theme` in `localStorage`). New colors must work in both modes (`theme-mode.css`).

---

## HTML STRUCTURE

Treat current HTML as implementation-ready for WordPress templates.

Do not:

- flatten the DOM
- reorganize existing hierarchy
- remove wrappers that already exist
- rename classes without a concrete reason
- move content between sections
- introduce framework-only markup (e.g. React fragments as a structural pattern)

Only modify structure when explicitly requested, required by accessibility, or required for WordPress/WooCommerce mapping.

Do not add new wrappers either. Keep the DOM stable: no extra divs, no deleted shells.

Class names may be referenced later by PHP and are already used by JS. Preserve them.

Existing WooCommerce-oriented hooks in markup (e.g. `product type-product`, `woocommerce-breadcrumb`, `woocommerce-product-gallery`) are intentional — keep them.

---

## CSS

Preferred:

- Semantic HTML
- Existing class names (many are BEM-like hooks: `product-card-main`, `ai-photo-badge__trigger`)
- Design tokens from `@theme`
- Mobile-first, progressive enhancement
- Tailwind utilities **from existing tokens** on new elements

Avoid:

- inline styles
- new naming conventions beside the ones already in the file
- JavaScript-dependent layouts
- unnecessary nesting
- new global CSS in `app.css` / `theme.css` unless the change is a real shared token

Do not treat “avoid framework classes” as “strip Tailwind”. This project already uses Tailwind utilities in `.astro` files plus dedicated `@layer components` CSS for section hooks and JS states.

When editing styles:

1. Tokens / breakpoints → `src/styles/tailwind/theme.css`
2. Section CSS → `src/styles/tailwind/components/<sekcja>.css`
3. If you change the monolith `css/styles.css`, run `npm run sync:css`
4. JS/hover/open states that cannot be utilities → the section’s `*-interactions.css`

Container pattern: `mx-auto w-full max-w-[1500px] px-[30px]`.
Shop breakpoint: `980px` / `nav` (`61.25rem`). Prefer `max-[980px]:` / `nav:` / `max-nav:`.

---

## JAVASCRIPT

- Vanilla JS only.
- Keep section animation/interaction logic isolated.
- Do not retarget selectors other sections depend on.
- Assume JS already binds to current classes/IDs (`js/main.js`, `js/category-listing.js`).
- Button chip markup (`.btn-label` / `.btn-chip`) is injected by `js/main.js` for `.btn`, `.mega-cart`, etc. Do not reimplement it unless a control is excluded from that path.

---

## WORDPRESS & WOOCOMMERCE FIRST

Every decision must map later to WooCommerce:

- Product archives and loops
- Product cards
- Single product
- Cart, checkout, wishlist, account
- Search and filtering

Assume templates, hooks, and dynamic data will be connected later. Prefer loops of one card component over one-off product markup.

Do not invent structures that cannot become `archive-product`, `content-product`, `single-product`, widgets, or template parts.

Details: [woocommerce.md](woocommerce.md).

---

## PRODUCT CARDS

When creating or modifying product cards, prioritize:

- product image
- product title
- price
- promotion information
- stock information
- call-to-action

Do not hide key purchasing information.
Avoid marketing-heavy card layouts.

Always keep, when data exists:

- Omnibus lowest price: `Najniższa cena: … zł` (`.mega-low`)
- Stock + shipping from `ProductCardStatus.astro` (`Produkt dostępny` / `Oczekujemy na dostawę`)
- Variant count when `type === "variable"`
- `Kup teraz` vs `Wybierz wariant` — do not replace with a single generic CTA

---

## GET3D PRODUCT PRIORITIES

Layouts and recommendations should reflect this order:

1. 3D printers
2. Filaments
3. Accessories
4. Spare parts
5. Education and content

### 3D printers — keep visible

- manufacturer
- build volume
- print speed
- AMS / multi-material compatibility
- target user
- intended use
- key technology features

Comparison and discovery beat decorative presentation.

Category listing already exposes range filters (`bedX/Y/Z`, heads, temps) via `data-*` on cards. Do not drop those attributes.

### Filaments — keep visible

- material
- diameter
- color
- manufacturer
- stock availability

Do not hide critical product parameters.

---

## BUSINESS CONSTRAINTS

Existing components may exist for business reasons.

Do not suggest removing sections because they look visually redundant.

Examples: manufacturer sections, partner sections, sponsored content, promotional areas, category shortcuts, educational content.

You may improve their UX. You may not assume they should be removed.

---

## UX PRINCIPLES

Sales and usability always have priority over aesthetics.

Every recommendation should improve at least one of:

- product discovery
- product comparison
- product understanding
- add-to-cart conversion
- checkout completion
- user confidence

---

## ACCESSIBILITY

Follow WCAG 2.2 AA.

Every component should support:

- keyboard navigation
- visible focus states
- sufficient color contrast
- semantic HTML
- ARIA only when necessary

Never rely on color alone.

Accessibility improvements may slightly modify markup.

Keep `main#tresc` and the skip link. New interactive copy (aria-label, live regions, buttons) must be Polish and match existing phrasing.

---

## RESPONSIVE DESIGN

Every component must work on desktop, tablet, and mobile.

Prefer adaptation over a completely different layout.
Maintain consistency between breakpoints.
Prioritize the mobile shopping experience.

---

## COPYWRITING

Storefront copy is Polish: clear, concise, practical, trustworthy, technical but understandable.

Avoid:

- revolutionary / rewolucyjny
- life-changing / zmieniający życie
- industry-disrupting / przełomowy
- world-class / światowej klasy
- cutting-edge innovation / innowacja najwyższej klasy

Prefer:

- fast multi-material printing / szybki druk wielomateriałowy
- ready to print after setup / gotowa do pracy po konfiguracji
- reliable everyday operation / niezawodna praca na co dzień
- compatible with multiple filament types / kompatybilna z wieloma filamentami

Do not switch the UI to English. Do not invent marketing slogans.

---

## AI-GENERATED CONTENT

When AI-generated content is displayed:

- use the existing `AiPhotoBadge` component
- clearly identify it as AI-generated
- do not apply AI labels to sponsored content
- do not apply AI labels to separately marked commercial offers
- keep a neutral, informative tone

Avoid false recommendations or misleading claims.

---

## PERFORMANCE

Prefer lightweight HTML, reusable components, CSS-first solutions, minimal DOM growth.

Avoid unnecessary wrappers, duplicate components, extra JS, extra third-party scripts.

Keep animations lightweight. Preserve Core Web Vitals.

---

## PROPOSING IMPROVEMENTS

For every recommendation:

1. Explain the problem.
2. Explain the UX impact.
3. Explain the proposed solution.
4. Explain WooCommerce implementation impact.
5. Prefer incremental improvements over redesigns.

---

## RESPONSE RULES

Before suggesting or making a change:

1. Assume the current solution is intentional.
2. Do not redesign unless requested.
3. Do not replace existing components unnecessarily.
4. Look for the smallest improvement first.
5. Preserve HTML compatibility.
6. Preserve WordPress compatibility.
7. Preserve WooCommerce compatibility.
8. Reuse existing UI patterns whenever possible.
9. Minimize implementation effort.
10. Minimize future maintenance cost.

When producing code: preserve existing structure, naming, design language, and implementation compatibility.

When producing design suggestions: focus on UX, avoid stylistic experimentation, stay consistent with existing screens.

The goal is not to redesign get3D.

The goal is to evolve get3D consistently, safely, efficiently, and with minimal implementation risk.

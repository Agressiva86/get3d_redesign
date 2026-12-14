# WordPress / WooCommerce mapping

This repo is a static prototype. Markup and data should map cleanly onto a custom theme later. Do not implement PHP here unless asked.

## Template mapping

| Prototype | Likely Woo / WP target |
|---|---|
| `src/pages/index.astro` | `front-page.php` / block template |
| `src/pages/kategoria/[slug].astro` | `archive-product.php` + `content-product.php` |
| `src/pages/produkt/[slug].astro` + `ProductView.astro` | `single-product.php` |
| `src/pages/producent/[slug].astro` | product attribute / brand archive |
| `product-card-main.astro` | `content-product.php` / loop item |
| `product-card-related.astro` | related / upsell loop |
| `product-card-maker.astro` | compact loop (brand spot, widgets) |
| `CategoryFiltersSidebar.astro` | widgets / `woocommerce_sidebar` |
| `CategoryPager.astro` | result count + ordering |
| `CartDrawer.astro` | mini-cart (fragments) |
| `Header.astro` | `header.php` + mega menu |
| `Footer.astro` | `footer.php` |
| `src/data/products.ts` | Woo product + meta + attributes |

Prefer **one card component in a loop** over unique markup per product.

## Keep these Woo-oriented hooks

Already in the prototype — do not strip:

- `product type-product`
- `woocommerce-breadcrumb` / `product-breadcrumb`
- `woocommerce-product-gallery` / `flex-control-thumbs`
- `main#tresc` (theme content landmark)

If you add a new shop surface, prefer recognizable Woo/theme classes **in addition to** existing get3D classes, not instead of them.

## ProductRecord → Woo fields

| Field | Woo direction |
|---|---|
| `sku` | SKU |
| `type: simple \| variable` | product type |
| `priceAmount` / `priceDisplay` | price / formatted price |
| `priceFrom` | “od” for variable |
| `saveDisplay` | sale badge amount |
| `lowestDisplay` | Omnibus / lowest price 30 days |
| `inStock` / `stockLabel` / `expectedShipDisplay` | stock + shipping notice |
| `variants` | variations |
| `manufacturer` | brand attribute / taxonomy |
| `category` | product category |
| `specification[]` | additional information tab |
| `downloads` | downloadable files / docs |
| `faq` | product FAQ (content or ACF) |
| `relatedSlugs` | related products |
| `accessorySlugs` / `crossSellItems` | upsell / cross-sell |
| `safetyHtml` | GPSR / safety tab |
| `listingFilterTags` | filter attributes |
| `addToCartId` | add-to-cart identity |

When adding catalog fields, name them so they can become attributes, meta, or taxonomies — not bespoke frontend-only keys.

## Legal / trust (PL shop)

Do not hide or “clean up”:

- **Najniższa cena** (Omnibus) next to promotional prices
- Stock and dispatch time
- VAT-inclusive PLN prices
- GPSR / safety content on the product (`safetyHtml`)
- Distinguishing sponsored vs editorial vs AI-generated content

## Filters and comparison

Category listing filters live in `src/data/category-filters.ts` and are written onto cards as `data-*` for client-side filtering.

Printer comparison dimensions already used: bed X/Y/Z, heads, bed temp, nozzle temp, connectivity, multi-material, filament kit.

Filament filters must remain easy to scan: material, diameter, color, manufacturer, stock.

Do not replace faceted filters with a design that cannot become Woo attribute widgets.

## Add to cart

Prototype CTAs:

- `Kup teraz` when a simple buy payload exists
- `Wybierz wariant` for variable products

Keep that split. A later Woo theme will map them to `add_to_cart` vs variation form.

Cart drawer is a mini-cart prototype (`CartDrawer.astro` + `js/main.js`). Do not turn it into a full checkout in Astro.

## Implementation impact (when recommending UX)

Always answer:

- Which Woo template/partial changes?
- Does the product loop still use one card?
- Do attributes remain filterable?
- Will PHP/JS selectors break if classes change?
- Is the change a CSS/copy tweak, or a template restructure?

Prefer CSS/copy/order tweaks over new DOM.

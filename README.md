# Porto Shop 1 — Storefront Clone

A self-contained, static recreation of the **Porto Shop 1** demo (portotheme.com/wordpress/porto/shop1) with the same visual language: blue top bar, white header, vertical category megamenu, 880px hero carousel, promo cards, featured products, brand strip, product lists, dark footer, and a full product detail page.

## Preview

Open `index.html` in a browser. No build step, server, or dependencies are required.

## Pages

| File | Description |
| --- | --- |
| `index.html` | Home page: hero slider, megamenu, sale / newsletter / testimonial / blog sidebar, promo banners, featured carousel, brands, product lists, footer |
| `shop.html` | Catalog with category filters, price filter, sorting, live result count, active filter chips, and a sale promo panel |
| `product.html` | Product detail page. Links use `product.html?id=<product-id>` so the same template renders the whole catalog (e.g. `product.html?id=beach-force-sunglasses`) |

## Features

- Faithful Porto typography (Poppins + Kalam), colors, spacing, and component sizes.
- Real reference imagery downloaded locally, plus local font files.
- Hero, sale, testimonial, and blog sliders with clickable dots.
- Sidebar category megamenus with Fashion and Electronics promo artwork.
- Live search with popular keywords and product suggestions.
- Persistent cart and wishlist (`localStorage`) with header badges, dropdown panels, quantities, and totals.
- Quick view modal with gallery, swatches, sizes, and add-to-cart.
- Product page: gallery + thumbnails, zoom lightbox, color/size selectors, quantity, tabs (description, size guide, additional information, reviews), review form, share buttons, related products.
- Responsive layout for desktop, tablet, and mobile with a slide-in mobile menu.
- Shop filtering by category/price and sorting by price, rating, and name.

## Structure

```
index.html
shop.html
product.html
assets/
  css/main.css
  js/data.js      # catalog
  js/main.js      # storefront interactions
  fonts/          # Poppins + Kalam woff2
  img/            # reference images and product photography
```

## Notes

- Catalog and cart data live entirely in the browser; there is no backend.
- The included product photography and brand logos are the demo assets from the Porto reference site and are intended for this reference/prototype build.

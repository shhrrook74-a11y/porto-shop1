# Porto Shop 1 — Storefront Clone

A self-contained, static recreation of the **Porto Shop 1** demo (portotheme.com/wordpress/porto/shop1) with the same visual language: blue top bar, white header, vertical category megamenu, 880px hero carousel, promo cards, featured products, brand strip, product lists, dark footer, and a full product detail page.

## Preview

Open `index.html` in a browser, or serve the folder locally:

```powershell
cd C:\Users\Administrator\projects\porto-shop1
python -m http.server 8080
```

Then visit `http://localhost:8080/`.

## Pages

| File | Description |
| --- | --- |
| `index.html` | Home page: hero slider, megamenu, sale / newsletter / testimonial / blog sidebar, promo banners, featured carousel, brands, product lists, footer |
| `shop.html` | Catalog with category filters, price filter, sorting, live result count, active filter chips, and a sale promo panel |
| `product.html` | Product detail page. Links use `product.html?id=<product-id>` so the same template renders the whole catalog (e.g. `product.html?id=beach-force-sunglasses`) |

## Languages & currencies

The switchers in the top bar are fully functional:

- **Languages:** English, العربية (RTL), Français
- **Currencies:** USD ($), EUR (€), EGP (E£)

The selected language and currency are stored in `localStorage`, the whole page (including cart, wishlist, quick view, filters and dynamic copy) is localized, and Arabic switches the layout to RTL with the Cairo typeface. Prices, ranges, cart totals and shipping thresholds convert automatically.

Exchange rates are currently static configuration values in `assets/js/i18n.js`:

```js
USD: { rate: 1,    symbol: '$'  }
EUR: { rate: 0.92, symbol: '€'  }
EGP: { rate: 48.5, symbol: 'E£' }
```

Replace those values or connect them to a live exchange-rate API if needed.

## Features

- Faithful Porto typography (Poppins + Kalam + Cairo for Arabic), colors, spacing, and component sizes.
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
  js/i18n.js      # translations, RTL, currency conversion
  js/main.js      # storefront interactions
  fonts/          # Poppins, Kalam, Cairo woff2
  img/            # reference images and product photography
```

## Notes

- Catalog and cart data live entirely in the browser; there is no backend.
- The included product photography and brand logos are the demo assets from the Porto reference site and are intended for this reference/prototype build.
- Checkout / account links are demonstration UI only.

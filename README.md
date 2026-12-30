# SHOP

A clean, zero-dependency starter e-commerce storefront built with plain HTML, CSS, and vanilla JavaScript.

## Features

- Responsive product catalog across **Apparel**, **Accessories**, **Home**, and **Tech**
- Instant search, category filtering, and sorting (featured, price, rating)
- Quick-view product details modal with highlights
- Slide-over shopping cart drawer with `localStorage` persistence
- Free shipping progress indicator (free over `$100`)
- Demo checkout flow with order confirmation modal
- Inline SVG product artwork (works completely offline, no external assets required)
- Keyboard-friendly (`Escape` closes drawers and modals)

## Project Structure

```text
SHOP/
├── index.html   # Page markup, cart drawer, and modals
├── styles.css   # Responsive layout and visual styling
├── app.js       # Product catalog, filtering, cart state, and UI handlers
├── .gitignore   # Common OS/editor/env ignores
└── README.md
```

## Running Locally

Open `index.html` directly in any modern browser, or serve the folder locally:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Customizing Products

Edit the `PRODUCTS` array in `app.js` to add, remove, or update products, prices, categories, or artwork. Adjust `FREE_SHIPPING_THRESHOLD` and `SHIPPING_FEE` at the top of `app.js` to change shipping rules.

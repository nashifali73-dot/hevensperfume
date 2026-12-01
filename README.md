# Heaven's Perfumes — Website

A responsive static website for **Heaven's Perfumes**, built with plain HTML, CSS and JavaScript (no frameworks, no build step).

## Pages

| File | Page |
|---|---|
| `index.html` | Home: hero slider, best sellers, 3D collection carousel, new launch banner, video cards, reviews, certificates |
| `shop.html` | Shop All: banner, filters (For him / For her / Unisex / Best sellers), product grid, Instagram videos |
| `collections.html` | Collections: For him / her / everyone panels, collections by notes, shop by gender tabs, product videos |
| `product.html` | Product: photo gallery, volume, quantity, add to bag / buy now, details tabs, FAQ, related products |
| `cart.html` | Cart: items saved in the browser, quantity and remove, offers, order summary |

## Folder structure

```
index.html  shop.html  collections.html  product.html  cart.html
css/style.css        all styles (desktop, tablet and phone layouts)
js/main.js           all interactions + product catalogue
assets/images/       logo, banners, collection and product photos
```

## Editing content

- **Product names, notes and prices:** edit the `PRODUCTS` list at the top of `js/main.js`.
  A price of `null` shows `Rs. [PRICE]`. Set a number (e.g. `price: 1499`) and the product page and cart totals update automatically.
  The product page reads the product from the link, e.g. `product.html?p=05`.
- **Text placeholders:** anything in square brackets, such as `[PRICE]`, `[X]% OFF`, `[CODE]` or `[Certificate 1]`, is a placeholder to replace with real details.
- **Images:** replace files in `assets/images/`, keeping the same file names.
- **Videos:** on a video card, put the video file path in `data-video=""` (e.g. `data-video="assets/videos/no01.mp4"`). The play button then plays it; when empty it shows "Video coming soon".

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploy

It's a static site, so it works on GitHub Pages, Netlify, Vercel or any web host.
For GitHub Pages: **Settings → Pages → Deploy from a branch → `main` / root**.

## Notes

- Fonts: Outfit (Google Fonts).
- The cart is stored in the visitor's browser (`localStorage`). Checkout is a placeholder button; connect it to Shopify, Razorpay or your store platform.

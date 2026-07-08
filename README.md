# My Store — Products Page

A React product-listing page (search, filters, sort, pagination, cart, quick-view modal),
built as a real multi-file project instead of one giant file.

## Folder structure

```
src/
  components/
    layout/        Header.jsx, Footer.jsx        → appear on every page
    product/        Everything specific to the products page
      CategoryFilter.jsx
      SortDropdown.jsx
      FilterPanel.jsx     (sidebar: brand / price / rating)
      ProductCard.jsx     (one product tile)
      ProductGrid.jsx     (renders many ProductCards)
      Pagination.jsx
      CartSummary.jsx
      ProductModal.jsx    (quick-view popup)
    ui/
      Rating.jsx          (small reusable star display)
  hooks/
    useProducts.js   fetches product data, tracks loading/error state
    useCart.js       cart logic: add / remove / count
  services/
    api.js           the ONLY file that "talks" to the data source
  data/
    mockProducts.js  fake product data, stands in for a real database
  pages/
    ProductsPage.jsx the parent — owns shared state, wires everything together
  App.jsx            root component
  main.jsx           entry point, mounts App into index.html
  index.css          Tailwind imports
```

## How to run it

You need **Node.js** installed first (version 18 or newer).
Check by opening a terminal and typing:
```
node -v
```
If that fails, download Node from https://nodejs.org (choose the LTS version) and install it.

Then, inside this project folder:

```bash
npm install
```
This reads `package.json` and downloads React, Vite, Tailwind, and the icon library
into a `node_modules` folder. Only needs to be run once (or whenever dependencies change).

```bash
npm run dev
```
This starts a local dev server. Your terminal will print a URL like
`http://localhost:5173` — open that in your browser to see the app.
Any time you save a file, the browser updates automatically.

To stop the server, press `Ctrl + C` in the terminal.

## Where to make changes

- Change what a product looks like → `src/components/product/ProductCard.jsx`
- Change the mock product data → `src/data/mockProducts.js`
- Change filter/sort/cart behavior → `src/pages/ProductsPage.jsx` or the relevant hook
- Connect to a real backend later → only edit `src/services/api.js`,
  everything else keeps working unchanged

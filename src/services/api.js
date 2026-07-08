import { PRODUCTS } from "../data/mockProducts.js";

// Simulates network latency so loading states feel real.
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * fetchProducts — pretend API call.
 * Swap the body of this function with a real `fetch("/api/products")`
 * later and every component that uses it keeps working unchanged,
 * because they only depend on this function's shape (a Promise of an array).
 */
export async function fetchProducts() {
  await delay(400);
  return PRODUCTS;
}

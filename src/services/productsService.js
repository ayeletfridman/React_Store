import { addToLocalStorage, getFromLocalStorage } from "../utils/utils";

const PRODUCTS_CACHE_KEY = "store:fakestore:products";

export function getProducts({ force = false } = {}) {
  if (!force) {
    const cached = getFromLocalStorage(PRODUCTS_CACHE_KEY);
    if (cached) {
      return Promise.resolve(cached);
    }
  }

  return fetch("https://fakestoreapi.com/products")
    .then((res) => {
      if (!res.ok) throw new Error("Failed to fetch products");
      return res.json();
    })
    .then((data) => {
      addToLocalStorage(PRODUCTS_CACHE_KEY, data);
      return data;
    });
}

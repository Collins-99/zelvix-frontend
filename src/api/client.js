// API client stub.
// For now every function reads from local mock data.
// When the Spring Boot backend is ready, replace each function body
// with a fetch() call — the component code won't need to change.

import { PRODUCTS, CATS, BRANDS, findProduct } from "../data/products.js";

const delay = (ms = 150) => new Promise((r) => setTimeout(r, ms));

export async function getProducts() {
  await delay();
  return PRODUCTS;
}

export async function getProduct(id) {
  await delay();
  return findProduct(id);
}

export async function getCategories() {
  await delay();
  return CATS;
}

export async function getBrands() {
  await delay();
  return BRANDS;
}

export async function createOrder(order) {
  await delay(300);
  const ref = "ZLX-" + Date.now().toString(36).toUpperCase();
  return { ...order, ref };
}

export async function sendContact(payload) {
  await delay(300);
  return { ok: true, payload };
}

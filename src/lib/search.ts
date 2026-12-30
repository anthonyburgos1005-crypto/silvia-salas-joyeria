import { getCategory } from "@/data/categories";
import { products, typeName, type Product } from "@/data/products";
import { normalize } from "./format";

const index = products.map((product) => ({
  product,
  title: normalize(`${product.name} ${getCategory(product.category)?.name} ${typeName(product) ?? ""}`),
  text: normalize(
    [product.name, product.summary, product.description, getCategory(product.category)?.name, typeName(product), product.code, product.brand, ...(product.variants?.options ?? [])].join(" "),
  ),
}));

/** Coincide cuando todas las palabras aparecen; primero, las del nombre o la categoría. */
export function searchProducts(query: string): Product[] {
  const words = normalize(query)
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => (word.length > 4 ? word.replace(/(es|s)$/, "") : word));
  const score = (title: string) => (words.every((word) => title.includes(word)) ? 0 : 1);
  return index
    .filter(({ text }) => words.every((word) => text.includes(word)))
    .sort((a, b) => score(a.title) - score(b.title))
    .map(({ product }) => product);
}

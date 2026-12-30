import { getCategory } from "@/data/categories";
import { products, type Product } from "@/data/products";
import { disenos } from "@/data/pulseras";
import { normalize } from "./format";

const index = products.map((product) => ({
  product,
  title: normalize(`${product.name} ${getCategory(product.category)?.name}`),
  text: normalize(
    [product.name, product.summary, product.description, getCategory(product.category)?.name, product.fit, product.design && disenos[product.design], product.code].join(" "),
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

import type { StaticImageData } from "next/image";
import { getCategory, getType, type CategorySlug } from "./categories";
import { joyas } from "./joyas";

/** Las joyas se editan en joyas.ts; las categorías, en categories.ts. */
export interface ProductImage {
  src: StaticImageData;
  alt: string;
  /** Encuadre cuando la foto se recorta (object-position). */
  focus?: string;
}

export type Availability = "disponible" | "agotado" | "consultar";

export interface Product {
  slug: string;
  name: string;
  category: CategorySlug;
  /** Apartado dentro de la categoría: «promesa», «regulables»… */
  type?: string;
  /** Código de la foto, para identificar la pieza en la tienda. */
  code?: string;
  /** Marca de la pieza cuando es de otra casa y es original. */
  brand?: string;
  summary: string;
  description: string;
  price: number | null;
  availability: Availability;
  badge?: "Nuevo" | "Destacado";
  variants?: { name: string; options: string[] };
  images: ProductImage[];
}

export const products: Product[] = joyas;

export const typeName = (product: Product) => getType(getCategory(product.category), product.type)?.title;

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

/** Pieza anterior y siguiente dentro de la misma categoría. */
export const getNeighbours = (product: Product) => {
  const list = products.filter((p) => p.category === product.category);
  const i = list.findIndex((p) => p.slug === product.slug);
  return { previous: list[i - 1], next: list[i + 1] };
};

export const getRelated = (product: Product, count = 3) => {
  const rest = products.filter((p) => p.slug !== product.slug);
  const sameType = (p: Product) => p.category === product.category && p.type === product.type;
  return [
    ...rest.filter(sameType),
    ...rest.filter((p) => p.category === product.category && !sameType(p)),
    ...rest.filter((p) => p.category !== product.category && p.badge === "Destacado"),
  ].slice(0, count);
};

/** ¿Hay joyas en esta categoría o apartado? Los vacíos («Muy pronto») no se ofrecen a los buscadores. */
export const hasProducts = (category: string, type?: string) =>
  products.some((p) => p.category === category && (!type || p.type === type));

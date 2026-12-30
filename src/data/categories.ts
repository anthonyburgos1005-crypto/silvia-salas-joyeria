import type { StaticImageData } from "next/image";
import { site } from "./site";
import aretes from "@/assets/photos/perfil.jpg";
import anillos from "@/assets/photos/manos.jpg";
import especiales from "@/assets/photos/e-flor-2.jpg";

export type CategorySlug =
  | "collares"
  | "aretes"
  | "pulseras"
  | "anillos"
  | "sets"
  | "especiales";

/** Talla de gema con la que se recorta la fotografía de cada categoría. */
export type GemCut = "pera" | "marquesa" | "oval" | "brillante" | "esmeralda" | "corazon";

export interface Category {
  slug: CategorySlug;
  name: string;
  intro: string;
  image: StaticImageData;
  /** Encuadre de la foto dentro de la talla (object-position). */
  focus: string;
  cut: GemCut;
}

export const categories: Category[] = [
  {
    slug: "collares",
    name: "Collares",
    intro: "Gargantillas, cadenas y dijes, ordenados por diseño para que encuentres el tuyo.",
    image: { src: `${site.basePath}/collares/137-detalle.jpg`, width: 900, height: 1125 },
    focus: "50% 85%",
    cut: "pera",
  },
  {
    slug: "aretes",
    name: "Aretes",
    intro: "Argollas y piezas colgantes que siguen cada gesto.",
    image: aretes,
    focus: "30% 36%",
    cut: "marquesa",
  },
  {
    slug: "pulseras",
    name: "Pulseras",
    intro: "Regulables o con broche, ordenadas por diseño para que encuentres la tuya.",
    image: { src: `${site.basePath}/pulseras/005-detalle.jpg`, width: 900, height: 1125 },
    focus: "50% 72%",
    cut: "oval",
  },
  {
    slug: "anillos",
    name: "Anillos",
    intro: "Un detalle pequeño que no te quitas en todo el día.",
    image: anillos,
    focus: "50% 45%",
    cut: "brillante",
  },
  {
    slug: "sets",
    name: "Sets y conjuntos",
    intro: "Piezas elegidas para ir juntas, listas para regalar.",
    image: { src: `${site.basePath}/sets/152.jpg`, width: 1200, height: 1500 },
    focus: "50% 72%",
    cut: "esmeralda",
  },
  {
    slug: "especiales",
    name: "Colecciones especiales",
    intro: "Corazones, color y piezas con un motivo propio.",
    image: especiales,
    focus: "48% 60%",
    cut: "corazon",
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);

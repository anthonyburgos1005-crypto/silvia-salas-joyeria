import type { StaticImageData } from "next/image";
import { site } from "./site";

/**
 * CATEGORÍAS
 * El menú, los filtros y las páginas de /coleccion salen de esta lista, en este orden.
 * Una categoría o un tipo sin joyas sigue visible y muestra «Muy pronto».
 *  - foto: código de la joya que la representa (public/joyas/208.jpg)
 *  - tipos: sus apartados; cada uno tiene su página, /coleccion/anillos/promesa
 */
export type CategorySlug = "anillos" | "charms" | "pulseras" | "aretes" | "collares" | "pandora" | "sets" | "varones";

/** Talla de gema con la que se recorta la fotografía de cada categoría. */
export type GemCut = "pera" | "marquesa" | "oval" | "brillante" | "esmeralda" | "corazon";

export interface CategoryType {
  slug: string;
  /** Nombre corto, para las pestañas y el menú. */
  label: string;
  title: string;
  intro: string;
}

export interface Category {
  slug: CategorySlug;
  name: string;
  intro: string;
  image?: StaticImageData;
  /** Encuadre de la foto dentro de la talla (object-position). */
  focus: string;
  cut: GemCut;
  types: CategoryType[];
}

const foto = (codigo: string): StaticImageData => ({
  src: `${site.basePath}/joyas/${codigo}.jpg`,
  width: 1200,
  height: 1500,
});

export const categories: Category[] = [
  {
    slug: "anillos",
    name: "Anillos",
    intro: "Para el día a día, para prometer y para dar el gran paso.",
    image: foto("208"),
    focus: "50% 45%",
    cut: "brillante",
    types: [
      { slug: "clasicos", label: "Anillos", title: "Anillos", intro: "Un detalle pequeño que no te quitas en todo el día." },
      { slug: "promesa", label: "Promesa", title: "Anillos de promesa", intro: "Para decir algo importante sin muchas palabras." },
      { slug: "compromiso", label: "Compromiso", title: "Anillos de compromiso", intro: "Para la pregunta que lo cambia todo. Te asesoramos con la talla." },
    ],
  },
  {
    slug: "charms",
    name: "Charms",
    intro: "Dijes con motivo propio, para llevar contigo lo que más quieres.",
    image: foto("228-detalle"),
    focus: "50% 50%",
    cut: "corazon",
    types: [],
  },
  {
    slug: "pulseras",
    name: "Pulseras",
    intro: "Con broche, regulables o de piedras. Elige la tuya o combínalas.",
    image: foto("227"),
    focus: "50% 70%",
    cut: "oval",
    types: [
      { slug: "clasicas", label: "Pulseras", title: "Pulseras", intro: "Con broche, para ponértelas y olvidarte de ellas." },
      { slug: "regulables", label: "Regulables", title: "Pulseras regulables", intro: "Se ajustan a tu muñeca. Ideales para regalar sin saber la medida." },
      { slug: "moran", label: "Morán", title: "Pulseras Morán", intro: "Una selección que estamos preparando." },
      { slug: "huayruro", label: "Huayruro", title: "Pulseras huayruro", intro: "En rojo y negro, los colores del huayruro." },
    ],
  },
  {
    slug: "aretes",
    name: "Aretes",
    intro: "Argollas, flores y piezas con volumen que siguen cada gesto.",
    image: foto("225"),
    focus: "50% 50%",
    cut: "marquesa",
    types: [
      { slug: "clasicos", label: "Aretes", title: "Aretes", intro: "Argollas, flores y piezas con volumen." },
      { slug: "abridores", label: "Abridores", title: "Aretes abridores para perforar", intro: "Para la primera perforación. Escríbenos y te asesoramos." },
      { slug: "enroscables", label: "Enroscables", title: "Aretes enroscables", intro: "Con cierre de rosca, para que no se suelten." },
    ],
  },
  {
    slug: "collares",
    name: "Collares",
    intro: "Cadenas, dijes y gargantillas para llevar solos o en capas.",
    image: foto("240"),
    focus: "50% 75%",
    cut: "pera",
    types: [
      { slug: "clasicos", label: "Collares", title: "Collares", intro: "Cadenas y dijes para llevar solos o en capas." },
      { slug: "gargantillas", label: "Gargantillas", title: "Gargantillas", intro: "Cerca del cuello, planas o rígidas, con mucho brillo." },
    ],
  },
  {
    slug: "pandora",
    name: "Pandora",
    intro: "Una selección de piezas de la marca.",
    focus: "50% 50%",
    cut: "corazon",
    types: [],
  },
  {
    slug: "sets",
    name: "Sets y conjuntos",
    intro: "Piezas elegidas para ir juntas, listas para regalar.",
    image: foto("248"),
    focus: "50% 80%",
    cut: "esmeralda",
    types: [],
  },
  {
    slug: "varones",
    name: "Varones",
    intro: "Anillos, cadenas y pulseras con carácter.",
    image: foto("214"),
    focus: "60% 25%",
    cut: "brillante",
    types: [
      { slug: "anillos", label: "Anillos", title: "Anillos para varón", intro: "Piezas con presencia, para todos los días." },
      { slug: "cadenas", label: "Cadenas", title: "Cadenas para varón", intro: "Una selección que estamos preparando." },
      { slug: "pulseras", label: "Pulseras", title: "Pulseras para varón", intro: "De eslabones o trenzadas." },
    ],
  },
];

export const getCategory = (slug?: string) => categories.find((c) => c.slug === slug);

export const getType = (category: Category | undefined, slug?: string) => category?.types.find((t) => t.slug === slug);

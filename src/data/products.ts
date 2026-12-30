import type { StaticImageData } from "next/image";
import type { CategorySlug } from "./categories";
import { collares, disenosCollar, type DisenoCollar } from "./collares";
import { disenos, pulseras, type Cierre, type Diseno } from "./pulseras";

import aArgolla from "@/assets/photos/a-argolla.jpg";
import aArgolla2 from "@/assets/photos/a-argolla-2.jpg";
import aGota from "@/assets/photos/a-gota.jpg";
import aGotaD from "@/assets/photos/a-gota-detalle.jpg";
import aEslabon from "@/assets/photos/a-eslabon.jpg";
import aEslabonD from "@/assets/photos/a-eslabon-detalle.jpg";
import rEnlace from "@/assets/photos/r-enlace.jpg";
import rEnlaceD from "@/assets/photos/r-enlace-detalle.jpg";
import rBanda from "@/assets/photos/r-banda.jpg";
import rBandaD from "@/assets/photos/r-banda-detalle.jpg";
import rBrillo from "@/assets/photos/r-brillo.jpg";
import rBrilloD from "@/assets/photos/r-brillo-detalle.jpg";
import sSeda from "@/assets/photos/s-seda.jpg";
import sSedaD from "@/assets/photos/s-seda-detalle.jpg";
import sRosa from "@/assets/photos/s-rosa.jpg";
import sRosaD from "@/assets/photos/s-rosa-detalle.jpg";
import eCorazon from "@/assets/photos/e-corazon.jpg";
import eCorazonD from "@/assets/photos/e-corazon-detalle.jpg";
import eFlor from "@/assets/photos/e-flor-detalle.jpg";
import eFlor2 from "@/assets/photos/e-flor-2.jpg";

/**
 * CATÁLOGO
 * -------------------------------------------------------------------------
 * Las joyas reales están en pulseras.ts y collares.ts. Las piezas de este archivo son de
 * MUESTRA (nombres, textos y fotos de ejemplo): sustitúyelas por las reales.
 * Para añadir una joya, copia un bloque y cambia sus datos.
 *
 *  price         Número en soles (129.9) o `null` para mostrar «Precio a consultar».
 *  availability  "disponible" | "agotado" | "consultar"
 *  badge         "Nuevo" | "Destacado" (opcional)
 *  variants      Tallas, tonos… (opcional): { name: "Talla", options: ["12", "14"] }
 */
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
  /** Código de la foto, para identificar la pieza en la tienda. */
  code?: string;
  /** Solo pulseras: tipo de cierre. */
  fit?: Cierre;
  /** Pulseras y collares: sección en la que aparecen. */
  design?: Diseno | DisenoCollar;
  summary: string;
  description: string;
  price: number | null;
  availability: Availability;
  badge?: "Nuevo" | "Destacado";
  variants?: { name: string; options: string[] };
  images: ProductImage[];
}

const muestra: Product[] = [
  {
    slug: "aretes-lia",
    name: "Aretes Lía",
    category: "aretes",
    summary: "Argollas pequeñas de acabado liso.",
    description:
      "La argolla de todos los días, con volumen suficiente para notarse y un tamaño que no estorba. Van igual de bien con el pelo suelto que recogido.",
    price: null,
    availability: "consultar",
    badge: "Destacado",
    images: [
      { src: aArgolla2, alt: "Par de argollas pequeñas en tono dorado sobre papel blanco" },
      { src: aArgolla, alt: "Aretes Lía vistos de frente" },
    ],
  },
  {
    slug: "anillo-enlace",
    name: "Anillo Enlace",
    category: "anillos",
    summary: "Aro fino con un eslabón de pequeños brillos.",
    description:
      "Un aro delicado interrumpido por un eslabón con brillos. Pensado para llevarse a diario, solo o junto a otros anillos finos.",
    price: null,
    availability: "consultar",
    badge: "Nuevo",
    variants: { name: "Talla", options: ["Necesito asesoría", "12", "14", "16", "18"] },
    images: [
      { src: rEnlace, alt: "Anillo fino en tono dorado con un eslabón de brillos", focus: "50% 38%" },
      { src: rEnlaceD, alt: "Detalle del eslabón del Anillo Enlace" },
    ],
  },
  {
    slug: "set-seda",
    name: "Set Seda",
    category: "sets",
    summary: "Collar, aretes y anillo a juego.",
    description:
      "Tres piezas con el mismo motivo alargado: collar de barra, aretes pequeños y anillo. Un conjunto completo, también para regalar.",
    price: null,
    availability: "consultar",
    badge: "Destacado",
    images: [
      { src: sSeda, alt: "Conjunto de collar, aretes y anillo en tono dorado sobre tela de satén marfil", focus: "50% 45%" },
      { src: sSedaD, alt: "Detalle de los aretes y el colgante del Set Seda" },
    ],
  },
  {
    slug: "colgante-corazon",
    name: "Colgante Corazón",
    category: "especiales",
    summary: "Corazón facetado en azul profundo.",
    description:
      "Un corazón tallado en facetas, como el de nuestro emblema, suspendido de una cadena en tono plateado. Una pieza para decir algo sin palabras.",
    price: null,
    availability: "consultar",
    badge: "Nuevo",
    images: [
      { src: eCorazon, alt: "Colgante de corazón facetado azul sobre tela clara", focus: "47% 50%" },
      { src: eCorazonD, alt: "Detalle de las facetas del Colgante Corazón" },
    ],
  },
  {
    slug: "aretes-mila",
    name: "Aretes Mila",
    category: "aretes",
    summary: "Argolla alargada en forma de gota.",
    description:
      "Una argolla que se afina y cae como una gota. Cercana al rostro, ilumina sin pesar.",
    price: null,
    availability: "consultar",
    images: [
      { src: aGota, alt: "Mujer de perfil con arete en forma de gota en tono dorado" },
      { src: aGotaD, alt: "Detalle del Arete Mila" },
    ],
  },
  {
    slug: "aretes-eslabon",
    name: "Aretes Eslabón",
    category: "aretes",
    summary: "Colgantes articulados con movimiento.",
    description:
      "Eslabones alargados que se balancean con cada paso. Un diseño ligero con un punto geométrico.",
    price: null,
    availability: "consultar",
    images: [
      { src: aEslabon, alt: "Par de aretes colgantes de eslabones sobre fondo blanco" },
      { src: aEslabonD, alt: "Detalle de los eslabones de los Aretes Eslabón" },
    ],
  },
  {
    slug: "anillo-sol",
    name: "Anillo Sol",
    category: "anillos",
    summary: "Banda lisa, limpia y luminosa.",
    description:
      "Una banda sencilla con el ancho justo. Para quien prefiere pocas piezas y bien elegidas.",
    price: null,
    availability: "consultar",
    variants: { name: "Talla", options: ["Necesito asesoría", "12", "14", "16", "18"] },
    images: [
      { src: rBanda, alt: "Mano con anillos de banda lisa en tono dorado", focus: "50% 55%" },
      { src: rBandaD, alt: "Detalle del Anillo Sol" },
    ],
  },
  {
    slug: "anillo-brillo",
    name: "Anillo Brillo",
    category: "anillos",
    summary: "Aro doble con un punto de luz central.",
    description:
      "Dos aros que se unen en el centro para sostener un brillo. Un anillo para celebrar algo, o para celebrarte.",
    price: null,
    availability: "consultar",
    variants: { name: "Talla", options: ["Necesito asesoría", "12", "14", "16", "18"] },
    images: [
      { src: rBrillo, alt: "Mano con anillo de brillo central", focus: "50% 55%" },
      { src: rBrilloD, alt: "Detalle del brillo central del Anillo Brillo" },
    ],
  },
  {
    slug: "set-rubor",
    name: "Set Rubor",
    category: "sets",
    summary: "Aretes y anillo con acentos rosados.",
    description:
      "Aretes redondos y anillo con brillos en tonos rosa intenso. Color en su medida justa, a juego.",
    price: null,
    availability: "consultar",
    images: [
      { src: sRosa, alt: "Conjunto de aretes y anillo con brillos rosados en una caja blanca", focus: "70% 40%" },
      { src: sRosaD, alt: "Detalle de los aretes y el anillo del Set Rubor" },
    ],
  },
  {
    slug: "set-clavel",
    name: "Set Clavel",
    category: "especiales",
    summary: "Brazalete y aretes con brillos rosa pálido.",
    description:
      "Un brazalete rígido y un par de aretes con brillos en rosa pálido. Delicado, femenino y muy nuestro.",
    price: null,
    availability: "consultar",
    badge: "Destacado",
    images: [
      { src: eFlor2, alt: "Brazalete y aretes con brillos rosa pálido junto a un clavel", focus: "62% 50%" },
      { src: eFlor, alt: "Detalle de los aretes del Set Clavel" },
    ],
  },
];

/** Collares y pulseras son piezas reales; el resto sigue siendo de muestra. */
export const products: Product[] = [...collares, ...pulseras, ...muestra];

const nombresDiseno: Record<Diseno | DisenoCollar, string> = { ...disenos, ...disenosCollar };

export const designName = (product: Product) => product.design && nombresDiseno[product.design];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const getRelated = (product: Product, count = 3) => {
  const rest = products.filter((p) => p.slug !== product.slug);
  return [
    ...rest.filter((p) => p.design && p.design === product.design && p.fit === product.fit),
    ...rest.filter((p) => p.category === product.category && !(p.design === product.design && p.fit === product.fit)),
    ...rest.filter((p) => p.category !== product.category && p.badge === "Destacado"),
  ].slice(0, count);
};

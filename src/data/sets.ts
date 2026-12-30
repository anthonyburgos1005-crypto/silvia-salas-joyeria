import type { Product } from "./products";
import { site } from "./site";
import { slugify } from "@/lib/format";

/**
 * SETS DE SILVIA SALAS
 * Una línea por set: [código, nombre, tipo, descripción, precio?]
 *  - código: el número de la foto en public/sets (145.jpg)
 *  - precio: número en soles; sin él se muestra «Precio a consultar»
 * Los colores o modelos a elegir van en `opciones`, con el código del set.
 */
export const disenosSet = {
  duo: "Collar y aretes",
  trio: "Collar, aretes y pulsera",
} as const;

export type DisenoSet = keyof typeof disenosSet;

type Fila = [codigo: string, nombre: string, diseno: DisenoSet, resumen: string, precio?: number];

const filas: Fila[] = [
  ["145", "Stitch", "duo", "Stitch en azul, en el dije y en los aretes. En color plata o rosado."],
  ["152", "Girasol", "duo", "Girasoles de centro dorado, con cadena plana."],
  ["147", "Cerezas", "duo", "Cerezas de brillos rojos con hojas verdes."],
  ["153", "Corazones", "duo", "Dos gotas con volumen que juntas forman un corazón."],
  ["154", "Mariposa Amarilla", "duo", "Mariposa de alas amarillas en collar rígido, con aretes en forma de gota."],
  ["149", "Flor con Perla", "duo", "Flores de pétalos grabados con un centro tipo perla."],
  ["151", "Rosas", "duo", "Rosas en tono envejecido con el centro brillante. Aretes colgantes."],
  ["146", "Girasol y Estrella", "duo", "Girasoles y estrellas con textura: dos dijes y dos pares de aretes."],
  ["150", "Trébol Negro", "trio", "Tréboles negros con borde de bolitas."],
  ["148", "Huayruro", "trio", "Cuadrados en rojo y negro, los colores del huayruro."],
];

const opciones: Record<string, Product["variants"]> = {
  "145": { name: "Color", options: ["Plata", "Rosado"] },
};

const notas: Record<string, string> = {
  "145": "La foto muestra el de color plata.",
};

const destacados = new Set(["145", "152"]);

export const sets: Product[] = filas.map(([codigo, nombre, diseno, resumen, precio]) => ({
  slug: `set-${slugify(nombre)}`,
  code: codigo,
  name: `Set ${nombre}`,
  category: "sets",
  design: diseno,
  summary: resumen,
  description: [resumen, notas[codigo], `El conjunto incluye ${disenosSet[diseno].toLowerCase()}.`]
    .filter(Boolean)
    .join(" "),
  price: precio ?? null,
  availability: "consultar",
  badge: destacados.has(codigo) ? "Destacado" : undefined,
  variants: opciones[codigo],
  images: [
    {
      src: { src: `${site.basePath}/sets/${codigo}.jpg`, width: 1200, height: 1500 },
      alt: `Set ${nombre}: ${disenosSet[diseno].toLowerCase()}. ${resumen}`,
    },
  ],
}));

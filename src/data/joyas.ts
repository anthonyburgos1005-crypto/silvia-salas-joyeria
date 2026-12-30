import type { CategorySlug } from "./categories";
import type { Product } from "./products";
import { site } from "./site";
import { slugify } from "@/lib/format";

/**
 * JOYAS DE SILVIA SALAS
 * Para añadir una joya: copia un bloque, cambia sus datos y pon la foto en public/joyas (250.jpg).
 *  - fotos:    más fotos de la misma joya; si no se pone, usa la de su código
 *  - tipo:     apartado de la categoría (ver categories.ts)
 *  - opciones: modelos o colores a elegir
 *  - precio:   número en soles; sin él se muestra «Precio a consultar»
 *  - marca:    solo si la pieza es original de esa marca (muestra «Pandora original»)
 */
interface Joya {
  codigo: string;
  nombre: string;
  categoria: CategorySlug;
  tipo?: string;
  resumen: string;
  nota?: string;
  fotos?: string[];
  opciones?: { name: string; options: string[] };
  precio?: number;
  marca?: string;
  destacada?: true;
}

const modelos = (...options: string[]) => ({ name: "Modelo", options });

const lista: Joya[] = [
  // Anillos
  { codigo: "212", nombre: "Anillo Tres Margaritas", categoria: "anillos", tipo: "clasicos", resumen: "Tres margaritas con brillitos sobre un aro abierto a la luz." },
  { codigo: "213", nombre: "Anillo Corona de Margaritas", categoria: "anillos", tipo: "clasicos", resumen: "Margaritas con brillitos alrededor de todo el aro." },
  { codigo: "208", nombre: "Anillo Solitario Dorado", categoria: "anillos", tipo: "compromiso", resumen: "Piedra redonda sobre un aro en tono dorado con brillitos.", fotos: ["208", "208b"], destacada: true },
  { codigo: "209", nombre: "Anillo Solitario Oval", categoria: "anillos", tipo: "compromiso", resumen: "Una piedra ovalada y transparente sobre un aro liso.", destacada: true },

  // Charms
  { codigo: "228", nombre: "Pulsera Charms Marinos", categoria: "charms", resumen: "Pulsera de eslabones con caballito, tortuga, delfín, conchas y más vida marina.", destacada: true },

  // Pulseras
  { codigo: "227", nombre: "Pulsera Árbol de Colores", categoria: "pulseras", tipo: "clasicas", resumen: "Mitad bolitas plateadas, mitad cuentas de colores, con dije de árbol de la vida.", destacada: true },
  { codigo: "233", nombre: "Pulsera Cinta con Corazón", categoria: "pulseras", tipo: "clasicas", resumen: "Cadena plana y flexible con un corazón transparente." },
  { codigo: "232", nombre: "Pulseras para Combinar", categoria: "pulseras", tipo: "clasicas", resumen: "Cuatro pulseras que se ven bien solas o juntas: elige la tuya.", opciones: modelos("Medalla de la Virgen", "Corazón calado", "Bolitas", "Eslabones largos") },
  { codigo: "250", nombre: "Pulseras de Piedras", categoria: "pulseras", tipo: "clasicas", resumen: "Cuentas con detalles plateados, en rojo o en tonos oscuros con medalla.", nota: "En la foto también aparece la Pulsera Árbol de Colores.", opciones: modelos("Cuentas rojas", "San Benito") },
  { codigo: "231", nombre: "Pulsera Bolitas Regulable", categoria: "pulseras", tipo: "regulables", resumen: "Una fila de bolitas pulidas con cierre corredizo." },
  { codigo: "229", nombre: "Pulsera Regulable con Dije", categoria: "pulseras", tipo: "regulables", resumen: "Cadena fina con bolitas y el dije que más te guste.", opciones: { name: "Dije", options: ["Estrella de mar", "Gatita", "Concha", "Infinito", "Corazón", "Huellita", "Cola de ballena", "Libélula", "Ojo turco", "Mundo"] } },

  // Aretes
  { codigo: "225", nombre: "Aretes Caracol", categoria: "aretes", tipo: "clasicos", resumen: "Caracoles grandes en espiral con un centro tipo perla. Plata 950.", destacada: true },
  { codigo: "220", nombre: "Aretes Hojas", categoria: "aretes", tipo: "clasicos", resumen: "Cinco hojas pulidas que se abren como un ramo." },
  { codigo: "222", nombre: "Aretes Corazón y Luna", categoria: "aretes", tipo: "clasicos", resumen: "Dos modelos: corazón calado de hojas o luna con centro tipo perla.", opciones: modelos("Corazón de hojas", "Luna con perla") },
  { codigo: "223", nombre: "Aretes Flor de Cinco Pétalos", categoria: "aretes", tipo: "clasicos", resumen: "Flores grandes con la textura de los pétalos grabada." },
  { codigo: "221", nombre: "Aretes Flor y Sol", categoria: "aretes", tipo: "clasicos", resumen: "Dos modelos con centro tipo perla: flor o sol.", opciones: modelos("Flor", "Sol") },
  { codigo: "219", nombre: "Aretes Media Argolla", categoria: "aretes", tipo: "clasicos", resumen: "Media argolla con volumen y surcos pulidos." },
  { codigo: "218", nombre: "Aretes Olas", categoria: "aretes", tipo: "clasicos", resumen: "Cuadrados con relieve de olas y fondo oscurecido." },
  { codigo: "216", nombre: "Argollas con Brillos", categoria: "aretes", tipo: "clasicos", resumen: "Argollas con una fila de brillitos por delante." },
  { codigo: "217", nombre: "Argollitas de Brillos", categoria: "aretes", tipo: "clasicos", resumen: "Argollas pequeñas cubiertas de brillitos." },

  // Collares
  { codigo: "240", nombre: "Collar Gota", categoria: "collares", tipo: "clasicos", resumen: "Una gota transparente en una cadena fina.", destacada: true },
  { codigo: "236", nombre: "Collar Árbol de la Vida Mamá", categoria: "collares", tipo: "clasicos", resumen: "Medalla con árbol y la frase «Nuestro árbol de la vida eres tú, mamá»." },
  { codigo: "238", nombre: "Collar San Benito", categoria: "collares", tipo: "clasicos", resumen: "Medalla de San Benito en tono envejecido." },
  { codigo: "239", nombre: "Collar Punto de Luz", categoria: "collares", tipo: "clasicos", resumen: "Una piedra redonda y transparente sobre cadena fina." },
  { codigo: "241", nombre: "Collar Círculo de Brillos", categoria: "collares", tipo: "clasicos", resumen: "Un círculo pequeño cubierto de brillitos." },
  { codigo: "242", nombre: "Collares de Brillos", categoria: "collares", tipo: "clasicos", resumen: "Uno corrido de brillitos y otro con dije redondo: se ven muy bien juntos.", opciones: modelos("Corrido de brillitos", "Dije redondo") },
  { codigo: "243", nombre: "Collares en Capas", categoria: "collares", tipo: "clasicos", resumen: "Cuatro collares para superponer: elige uno o arma tu combinación.", opciones: modelos("Cadena", "Corrido de brillitos", "Trébol", "Gota") },
  { codigo: "244", nombre: "Cadena Soga", categoria: "collares", tipo: "clasicos", resumen: "Cadena torcida como una soga, que brilla al moverse." },
  { codigo: "237", nombre: "Dijes con Símbolos", categoria: "collares", tipo: "clasicos", resumen: "Dijes grabados con fondo oscuro: ojo redondo, ojo en triángulo o estrella.", opciones: modelos("Ojo redondo", "Ojo en triángulo", "Estrella") },
  { codigo: "245", nombre: "Gargantilla Plana", categoria: "collares", tipo: "gargantillas", resumen: "Cadena plana y lisa que se acomoda al cuello como una cinta.", fotos: ["245", "245b"] },

  // Sets
  { codigo: "248", nombre: "Set Mariposa Amarilla", categoria: "sets", resumen: "Mariposa de alas amarillas en gargantilla plana, con aretes en forma de gota.", nota: "El conjunto incluye collar y aretes.", destacada: true },

  // Varones
  { codigo: "214", nombre: "Anillo San Benito", categoria: "varones", tipo: "anillos", resumen: "Anillo ancho con la medalla de San Benito grabada.", destacada: true },
  { codigo: "234", nombre: "Pulsera de Eslabones", categoria: "varones", tipo: "pulseras", resumen: "Cinco tejidos a elegir. Plata 950, 20 cm de largo.", nota: "En la foto, de arriba abajo: Eslabones, Malla, Cartier, Lomo Corvina y Prisma.", opciones: { name: "Tejido", options: ["Eslabones", "Malla", "Cartier", "Lomo Corvina", "Prisma"] } },
  { codigo: "235", nombre: "Pulsera Trenzada Negra", categoria: "varones", tipo: "pulseras", resumen: "Cordón negro trenzado con una placa curva y pulida." },
];

export const joyas: Product[] = lista.map((j) => ({
  slug: slugify(j.nombre),
  code: j.codigo,
  name: j.nombre,
  category: j.categoria,
  type: j.tipo,
  brand: j.marca,
  summary: j.resumen,
  description: j.nota ? `${j.resumen} ${j.nota}` : j.resumen,
  price: j.precio ?? null,
  availability: "consultar",
  badge: j.destacada && "Destacado",
  variants: j.opciones,
  images: (j.fotos ?? [j.codigo]).map((foto, i) => ({
    src: { src: `${site.basePath}/joyas/${foto}.jpg`, width: 1200, height: 1500 },
    alt: i === 0 ? `${j.nombre}. ${j.resumen}` : `${j.nombre}, foto ${i + 1}`,
  })),
}));

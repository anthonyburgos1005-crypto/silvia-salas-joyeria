import type { Product } from "./products";
import { site } from "./site";
import { slugify } from "@/lib/format";

/**
 * PULSERAS DE SILVIA SALAS
 * Una línea por pulsera: [código, nombre, cierre, diseño, descripción, precio?]
 *  - código: el número de la foto en public/pulseras (001.jpg)
 *  - cierre: "regulable" (corredizo o con nudo) o "normal" (broche)
 *  - precio: número en soles; sin él se muestra «Precio a consultar»
 */
export type Cierre = "regulable" | "normal";

export const disenos = {
  dijes: "Con dijes",
  cadenas: "Cadenas",
  placas: "Placas y esclavas",
  brazaletes: "Brazaletes",
  cordon: "Cordón negro",
  hilo: "Hilo tejido",
  huayruro: "Huayruro",
  ojo: "Ojo turco",
  piedras: "Piedras y cuentas",
} as const;

export type Diseno = keyof typeof disenos;

type Fila = [codigo: string, nombre: string, cierre: Cierre, diseno: Diseno, resumen: string, precio?: number];

const filas: Fila[] = [
  // Regulables
  ["001", "Hebilla", "regulable", "brazaletes", "Brazalete fino con hebilla y cierre corredizo."],
  ["077", "Cruz y Medalla", "regulable", "dijes", "Cruz y medalla juntas, entre bolitas plateadas."],
  ["078", "Medalla Calada", "regulable", "dijes", "Medalla calada en el centro, con bolitas a los lados."],
  ["079", "Mariposa", "regulable", "dijes", "Una mariposa calada sobre cadena fina."],
  ["080", "Estrella de Mar", "regulable", "dijes", "Una estrella de mar pulida sobre cadena fina."],
  ["081", "Cola de Ballena", "regulable", "dijes", "Cola de ballena pulida sobre cadena fina."],
  ["082", "Libélula", "regulable", "dijes", "Una libélula de alas caladas entre bolitas."],
  ["084", "Gatita con Lazo", "regulable", "dijes", "Gatita con lazo y una fila de bolitas."],
  ["085", "Huellita", "regulable", "dijes", "La huella de tu mascota en una medalla calada."],
  ["086", "Corazón", "regulable", "dijes", "Un corazón pequeño entre dos filas de bolitas."],
  ["087", "Patita y Corazón", "regulable", "dijes", "Siluetas de patita y corazón unidas en el centro."],
  ["088", "Nudo de Bruja", "regulable", "dijes", "Nudo de bruja calado sobre cadena fina."],
  ["089", "Concha", "regulable", "dijes", "Una concha calada que cae en el centro."],
  ["090", "Gatita Sentada", "regulable", "dijes", "Gatita con detalles grabados, entre bolitas."],
  ["091", "Elefantito", "regulable", "dijes", "Silueta de elefante entre bolitas plateadas."],
  ["092", "Tres Flores", "regulable", "dijes", "Tres flores con textura en distintos tamaños."],
  ["068", "Placa Negra", "regulable", "hilo", "Hilo negro tejido con placa lisa."],
  ["069", "Love", "regulable", "hilo", "Hilo negro tejido con placa grabada «love»."],
  ["071", "Morada", "regulable", "hilo", "Hilo morado tejido con pieza central de brillos."],
  ["072", "Placa Roja", "regulable", "hilo", "Hilo rojo tejido con placa ovalada."],
  ["073", "Huayruro Corona", "regulable", "huayruro", "Semillas rojas y negras con placa de corona."],
  ["074", "Huayruro Placa", "regulable", "huayruro", "Semillas rojas y negras con placa lisa."],
  ["075", "Huayruro Corazón", "regulable", "huayruro", "Semillas rojas y negras con placa de corazón."],
  ["076", "Huayruro Medallita", "regulable", "huayruro", "Hilo rojo, semillas y una medallita colgante."],
  ["107", "Huayruro Rojo", "regulable", "huayruro", "Hilo rojo con una semilla en el centro."],
  ["109", "Cuatro Huayruros", "regulable", "huayruro", "Hilo rojo con cuatro semillas en fila."],
  ["083", "Protección", "regulable", "ojo", "Mano de Fátima, ojo turco y medalla."],
  ["108", "Ojo Rojo", "regulable", "ojo", "Hilo rojo con ojo turco en el centro."],
  ["070", "Arcoíris", "regulable", "piedras", "Cuentas de muchos colores con cierre corredizo."],
  // Normales
  ["003", "Hoja y Azul", "normal", "dijes", "Charms plateados, esfera con motivos azules y dije de hoja."],
  ["110", "Estrella Turquesa", "normal", "dijes", "Charms plateados, esfera turquesa y dije de estrella."],
  ["021", "Eclipse", "normal", "dijes", "Cadena tejida con luna y estrella en una esfera."],
  ["024", "Viajera", "normal", "dijes", "Avión, llave, elefante, trébol y otros dijes."],
  ["026", "Costura", "normal", "dijes", "Botón, tijeras, aguja y máquina de coser."],
  ["027", "Recuerdos", "normal", "dijes", "Eslabones con dijes variados para coleccionar."],
  ["028", "Flores Antiguas", "normal", "dijes", "Flores con relieve y acabado envejecido."],
  ["038", "Tréboles", "normal", "dijes", "Cadena fina con varios dijes de trébol."],
  ["041", "Medallas Caladas", "normal", "dijes", "Tres medallas caladas, la central en violeta."],
  ["042", "Estrella", "normal", "dijes", "Una estrella calada en el centro de la cadena."],
  ["043", "Círculos", "normal", "dijes", "Aros planos con textura, unidos de dos en dos."],
  ["044", "Gota Negra", "normal", "dijes", "Eslabones alargados con una cuenta negra colgante."],
  ["045", "Elefante de la Suerte", "normal", "dijes", "Elefante y otras figuras sobre cadena."],
  ["046", "Lluvia de Estrellas", "normal", "dijes", "Estrellas y brillos repartidos por la cadena."],
  ["047", "Flor y Luna", "normal", "dijes", "Eslabones amplios con una flor y medias lunas."],
  ["048", "Frase", "normal", "dijes", "Letras caladas que forman «2 sexy 4 u»."],
  ["093", "Florecitas", "normal", "dijes", "Tres flores pequeñas sobre cadena fina."],
  ["094", "Trébol Negro", "normal", "dijes", "Cinco tréboles negros con borde de bolitas."],
  ["095", "Cristal Central", "normal", "dijes", "Pieza cuadrada con brillos sobre cadena fina."],
  ["005", "Trenza", "normal", "cadenas", "Eslabones gruesos trenzados, con mucho cuerpo."],
  ["006", "Óvalos", "normal", "cadenas", "Eslabones ovalados y planos, con cierre de caja."],
  ["007", "Fígaro", "normal", "cadenas", "Eslabones largos y cortos que se alternan."],
  ["008", "Bizantina", "normal", "cadenas", "Tejido de eslabones con relieve oscurecido."],
  ["039", "Doble Aro", "normal", "cadenas", "Cadena doble con dos aros entrelazados."],
  ["050", "Bolitas", "normal", "cadenas", "Cadena lisa con una fila de bolitas."],
  ["096", "Puntos de Color", "normal", "cadenas", "Cadena fina con puntos de colores."],
  ["097", "Clip", "normal", "cadenas", "Eslabones rectangulares, ligeros y modernos."],
  ["098", "Cadenita Fígaro", "normal", "cadenas", "Versión fina de eslabones alternados."],
  ["099", "Eslabón Fino", "normal", "cadenas", "Cadena fina de eslabones planos."],
  ["100", "Cadenita Ligera", "normal", "cadenas", "Cadena muy fina para usar a diario."],
  ["101", "Cadena Redonda", "normal", "cadenas", "Cadena tejida de perfil redondo."],
  ["102", "Cinta", "normal", "cadenas", "Cadena plana y brillante, como una cinta."],
  ["103", "Cadena Cuadrada", "normal", "cadenas", "Pequeños cuadros en línea, flexibles y luminosos."],
  ["104", "Aro de Brillos", "normal", "cadenas", "Cadena tejida con cierre en T y aro de brillos."],
  ["010", "Esclava Fina", "normal", "placas", "Cadena fina con placa lisa y curva."],
  ["011", "Esclava Corazón", "normal", "placas", "Placa alargada con un corazón calado."],
  ["012", "Esclava Clásica", "normal", "placas", "Placa pulida con cadena de eslabones."],
  ["013", "Esclava Ancha", "normal", "placas", "Placa ancha y pulida, con mucha presencia."],
  ["020", "Luna y Estrella", "normal", "brazaletes", "Brazalete con luna y estrella colgantes."],
  ["022", "Luna Corazón", "normal", "brazaletes", "Brazalete fino con luna y un corazón calado."],
  ["105", "Esfera Calada", "normal", "brazaletes", "Brazalete rígido con esfera calada."],
  ["009", "Infinito", "normal", "cordon", "Cordón negro doble con símbolo de infinito."],
  ["014", "San Benito Redonda", "normal", "cordon", "Trenzado negro con medalla redonda de San Benito."],
  ["015", "San Benito Cuadrada", "normal", "cordon", "Trenzado negro con pieza cuadrada de San Benito."],
  ["016", "Arco", "normal", "cordon", "Trenzado negro con pieza central curva y pulida."],
  ["017", "San Benito Ovalada", "normal", "cordon", "Trenzado negro con medalla ovalada de San Benito."],
  ["018", "Banda Negra", "normal", "cordon", "Banda negra ancha con placa lisa."],
  ["019", "Línea Negra", "normal", "cordon", "Banda negra fina con placa alargada."],
  ["032", "Ojos Grandes", "normal", "ojo", "Ojos turcos de colores unidos por eslabones."],
  ["033", "Ojos Finos", "normal", "ojo", "Ojos turcos pequeños en distintos colores."],
  ["053", "Ojitos", "normal", "ojo", "Cuentas de ojo turco en muchos colores."],
  ["063", "Ojo Azul", "normal", "ojo", "Cuentas azules con ojo turco en el centro."],
  ["064", "Ojo Multicolor", "normal", "ojo", "Cuentas de colores con ojo claro en el centro."],
  ["002", "Árbol de la Vida", "normal", "piedras", "Bolitas plateadas, cuentas de colores y árbol de la vida."],
  ["004", "San Benito Natural", "normal", "piedras", "Cuentas oscuras con medalla de San Benito."],
  ["023", "Amuleto Rojo", "normal", "piedras", "Cuentas rojas con una figura a juego en el centro."],
  ["025", "Perla Clara", "normal", "piedras", "Cuentas claras tipo perla con separadores."],
  ["030", "Rojo Intenso", "normal", "piedras", "Cuentas rojas facetadas con discos plateados."],
  ["034", "Lila", "normal", "piedras", "Cuentas lilas facetadas en tamaño creciente."],
  ["035", "Azul Profundo", "normal", "piedras", "Cuentas azules veteadas en tamaño creciente."],
  ["036", "Esferas", "normal", "piedras", "Bolitas pulidas, una junto a otra."],
  ["037", "Espiral", "normal", "piedras", "Bolitas lisas y espirales oscurecidas."],
  ["040", "Gotas de Color", "normal", "piedras", "Cuentas de colores separadas por tubitos plateados."],
  ["049", "Sol", "normal", "piedras", "Cuentas amarillas en pares, muy alegres."],
  ["051", "Frambuesa", "normal", "piedras", "Cuentas rosadas con separadores plateados."],
  ["052", "Pastel", "normal", "piedras", "Cuentas diminutas en tonos pastel."],
  ["054", "Siete Colores", "normal", "piedras", "Cuentas agrupadas por color, del rojo al violeta."],
  ["056", "Noche", "normal", "piedras", "Cuentas negras facetadas, sobrias y brillantes."],
  ["057", "Puntos Rojos", "normal", "piedras", "Cuentas rojas separadas por tubitos plateados."],
  ["058", "Roja Clásica", "normal", "piedras", "Cuentas rojas con separadores plateados."],
  ["059", "Mar", "normal", "piedras", "Cuentas celestes con tramos plateados."],
  ["060", "Retazos", "normal", "piedras", "Tramos de cuentas en rojo, verde y vino."],
  ["061", "Noche Fina", "normal", "piedras", "Cuentas negras con tramos plateados."],
  ["062", "Vino", "normal", "piedras", "Cuentas rojo oscuro con separadores plateados."],
  ["065", "Marfil", "normal", "piedras", "Cuentas claras y alargadas, muy delicadas."],
  ["066", "Uva", "normal", "piedras", "Cuentas color uva con separadores plateados."],
  ["067", "Tierra", "normal", "piedras", "Cuentas en tonos tierra con detalle plateado."],
  ["106", "Perlas y Eslabones", "normal", "piedras", "Mitad cuentas tipo perla, mitad eslabones."],
];

const cierreTexto: Record<Cierre, string> = {
  regulable: "Es regulable: se ajusta a tu muñeca con el cierre corredizo.",
  normal: "Lleva cierre de broche. Si dudas con la medida, te asesoramos por WhatsApp.",
};

const destacadas = new Set(["001", "003", "005", "014", "054", "083", "094", "110"]);

/** Piezas Pandora originales, confirmadas por la tienda. Añade aquí el código de las que lo sean. */
const pandora = new Set(["003", "110"]);

const foto = (archivo: string, width: number, height: number) => ({
  src: `${site.basePath}/pulseras/${archivo}.jpg`,
  width,
  height,
});

export const pulseras: Product[] = filas.map(([codigo, nombre, cierre, diseno, resumen, precio]) => ({
  slug: `pulsera-${slugify(nombre)}`,
  code: codigo,
  name: `Pulsera ${nombre}`,
  category: "pulseras",
  fit: cierre,
  design: diseno,
  summary: resumen,
  brand: pandora.has(codigo) ? "Pandora" : undefined,
  description: `${pandora.has(codigo) ? "Pandora original. " : ""}${resumen} ${cierreTexto[cierre]}`,
  price: precio ?? null,
  availability: "consultar",
  badge: destacadas.has(codigo) ? "Destacado" : undefined,
  images: [{ src: foto(codigo, 1200, 1500), alt: `Pulsera ${nombre}. ${resumen}` }],
}));

export interface CierrePagina {
  slug: "regulables" | "normales";
  fit: Cierre;
  label: string;
  title: string;
  intro: string;
}

/** Los dos apartados de /coleccion/pulseras. */
export const cierres: CierrePagina[] = [
  {
    slug: "regulables",
    fit: "regulable",
    label: "Regulables",
    title: "Pulseras regulables",
    intro: "Se ajustan a tu muñeca con un cierre corredizo o un nudo. Ideales para regalar sin saber la medida.",
  },
  {
    slug: "normales",
    fit: "normal",
    label: "Normales",
    title: "Pulseras normales",
    intro: "Con cierre de broche, para ponértelas y olvidarte de ellas. Si dudas con la medida, te asesoramos.",
  },
];

export const getCierre = (slug?: string) => cierres.find((c) => c.slug === slug);

import type { Product } from "./products";
import { site } from "./site";
import { slugify } from "@/lib/format";

/**
 * COLLARES Y CADENAS DE SILVIA SALAS
 * Una línea por pieza: [código, nombre, diseño, descripción, precio?]
 *  - código: el número de la foto en public/collares (111.jpg)
 *  - precio: número en soles; sin él se muestra «Precio a consultar»
 */
export const disenosCollar = {
  gargantillas: "Gargantillas",
  dije: "Con dije",
  cruces: "Cruces",
  eslabones: "Cadenas de eslabones",
  finas: "Cadenas finas",
  esferas: "Con esferas y cuentas",
} as const;

export type DisenoCollar = keyof typeof disenosCollar;

type Fila = [codigo: string, nombre: string, diseno: DisenoCollar, resumen: string, precio?: number];

const filas: Fila[] = [
  // Gargantillas
  ["159", "Gargantilla Perlada", "gargantillas", "Cuentas alargadas de color marfil con brillo de perla."],
  ["163", "Gargantilla Celeste", "gargantillas", "Cuentas facetadas en tonos celestes que juegan con la luz."],
  ["161", "Gargantilla Tramos de Color", "gargantillas", "Tramos de cuentas rojas, rosadas, blancas y verdes, separados por cuentas doradas."],
  ["160", "Gargantilla Verde y Azul", "gargantillas", "Cuentas facetadas que alternan verde, azul y transparente."],
  ["162", "Gargantilla Lila", "gargantillas", "Una hilera fina de cuentas lilas, muy delicada."],
  ["164", "Gargantilla Pastel", "gargantillas", "Cuentas pequeñas en lila, celeste y tonos durazno."],
  // Con dije
  ["155", "Collar Árbol de la Vida", "dije", "Medalla con árbol y la frase «Nuestro árbol de la vida eres tú, mamá»."],
  ["157", "Collar Mariposas", "dije", "Mariposas a lo largo de la cadena y una más que cae al centro."],
  ["158", "Collar Trébol Negro", "dije", "Tréboles negros con borde de bolitas, unidos por eslabones."],
  ["156", "Collar Estrella de Mar", "dije", "Estrella de mar con volumen y una piedra celeste, en eslabones alargados."],
  ["137", "Collar Estrella Azul", "dije", "Estrella facetada en azul intenso."],
  ["138", "Collar Mamá e Hija", "dije", "Mamá e hija de la mano, con vestido rosa."],
  ["136", "Collar Avión", "dije", "Avión con piedras verdes en las alas."],
  ["143", "Collar Bailarina", "dije", "Bailarina dentro de un aro de reflejos tornasolados."],
  ["141", "Collar Trébol", "dije", "Trébol de cuatro hojas en blanco, con borde de bolitas."],
  ["142", "Collar Infinito", "dije", "Símbolo del infinito dentro de un aro con textura."],
  ["139", "Collar Hada", "dije", "Hada de perfil con alas caladas."],
  ["140", "Collar Espiral", "dije", "Dije redondo con una espiral en relieve."],
  ["135", "Collar Guante de Boxeo", "dije", "Guante de boxeo con volumen, en cadena de cubitos."],
  ["134", "Collar Punto de Luz", "dije", "Piedra ovalada sobre un hilo transparente que casi no se ve."],
  // Cruces
  ["111", "Collar Cruz con Brillos", "cruces", "Cruz de líneas rectas con hileras de brillos, en cadena barbada."],
  ["112", "Collar Crucifijo", "cruces", "Crucifijo en relieve sobre cadena Fígaro."],
  // Cadenas de eslabones
  ["113", "Cadena Corazones", "eslabones", "Eslabones en forma de corazón, uno tras otro."],
  ["117", "Cadena Barbada", "eslabones", "Eslabones planos que reflejan la luz al moverse."],
  ["144", "Cadena Fígaro Ancha", "eslabones", "Eslabones cortos y largos, con mucha presencia."],
  ["115", "Cadena Fígaro", "eslabones", "Tres eslabones cortos y uno largo, el clásico de siempre."],
  ["116", "Cadena Trenzada", "eslabones", "Eslabones dobles que giran como una trenza."],
  ["119", "Cadena Soga", "eslabones", "Eslabones torcidos como una soga."],
  ["120", "Cadena Eslabón S", "eslabones", "Eslabones planos con forma de S."],
  ["121", "Cadena Eslabón Ovalado", "eslabones", "Eslabones ovalados entrelazados, firmes y sencillos."],
  ["131", "Cadena Barbada Doble", "eslabones", "Dos hileras de eslabones pequeños, muy juntas."],
  // Cadenas finas
  ["129", "Cadena Doble", "finas", "Dos cadenas finas a distinta altura."],
  ["122", "Cadena Cinta", "finas", "Plana y lisa, sigue la línea del cuello."],
  ["123", "Cadena Serpiente", "finas", "Flexible y lisa, con reflejos a lo largo."],
  ["124", "Cadena Veneciana", "finas", "Cubitos diminutos, uno junto al otro."],
  ["127", "Cadena Veneciana Fina", "finas", "Muy delgada y brillante, para llevar sola o con un dije."],
  ["114", "Cadena Granulada", "finas", "Superficie de pequeños granos que brilla por igual."],
  ["118", "Cadena Granulada Fina", "finas", "Textura menuda y caída suave."],
  ["130", "Cadena Bolitas", "finas", "Bolitas pequeñas y seguidas."],
  ["125", "Cadena Cordón", "finas", "Fina y torcida, como un cordón."],
  // Con esferas y cuentas
  ["128", "Cadena Cuentas Turquesa", "esferas", "Cadena fina con cuentas de color turquesa."],
  ["133", "Cadena Veneciana con Esferas", "esferas", "Cadena de cubitos con esferas repartidas."],
  ["132", "Cadena con Esferas", "esferas", "Cadena delgada con esferas a cada tramo."],
];

const destacadas = new Set(["111", "129", "137", "138", "159"]);
const nuevas = new Set(["155", "156", "157", "161", "163"]);

const foto = (archivo: string, width: number, height: number) => ({
  src: `${site.basePath}/collares/${archivo}.jpg`,
  width,
  height,
});

export const collares: Product[] = filas.map(([codigo, nombre, diseno, resumen, precio]) => ({
  slug: slugify(nombre),
  code: codigo,
  name: nombre,
  category: "collares",
  design: diseno,
  summary: resumen,
  description: `${resumen} Si quieres saber el largo o cómo combinar esta pieza, te asesoramos por WhatsApp.`,
  price: precio ?? null,
  availability: "consultar",
  badge: nuevas.has(codigo) ? "Nuevo" : destacadas.has(codigo) ? "Destacado" : undefined,
  images: [{ src: foto(codigo, 1200, 1500), alt: `${nombre}. ${resumen}` }],
}));

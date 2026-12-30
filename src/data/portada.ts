/**
 * PORTADA
 * Las joyas que salen primero en la página de inicio, en este orden.
 * Para cambiarlas, pon el final de su dirección: /joyas/collar-gota → "collar-gota".
 *  - grande: la pieza que se ve más grande de cada sección (opcional)
 */
export interface Vitrina {
  id: string;
  titulo: string[];
  texto: string;
  grande?: string;
  piezas: string[];
  enlace: { href: string; label: string };
}

export const portada: Vitrina[] = [
  {
    id: "anillos",
    titulo: ["BRILLOS QUE", "SE LLEVAN PUESTOS."],
    texto: "Anillos para los momentos que no se olvidan.",
    piezas: ["anillo-solitario-oval", "anillo-solitario-dorado", "anillo-tres-margaritas", "anillo-corona-de-margaritas"],
    enlace: { href: "/coleccion/anillos", label: "Ver todos los anillos" },
  },
  {
    id: "aretes",
    titulo: ["ARETES", "CON PRESENCIA."],
    texto: "Caracoles, flores y hojas con volumen, para que se noten.",
    piezas: ["aretes-caracol", "aretes-corazon-y-luna", "aretes-hojas", "aretes-flor-de-cinco-petalos"],
    enlace: { href: "/coleccion/aretes", label: "Ver todos los aretes" },
  },
  {
    id: "novedades",
    titulo: ["LO MÁS", "NUEVO."],
    texto: "Collares, pulseras y conjuntos recién llegados a la colección.",
    grande: "collar-gota",
    piezas: ["set-mariposa-amarilla", "pulsera-arbol-de-colores", "collar-san-benito", "gargantilla-plana"],
    enlace: { href: "/coleccion", label: "Ver toda la colección" },
  },
];

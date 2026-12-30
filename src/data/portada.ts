/**
 * PORTADA
 * Las joyas que salen primero en la página de inicio, en este orden.
 * Para cambiarlas, pon el final de su dirección: /joyas/set-stitch → "set-stitch".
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
    id: "charms",
    titulo: ["CHARMS QUE", "CUENTAN HISTORIAS."],
    texto: "Pandora originales y otras pulseras con dijes, para llevar contigo lo que más quieres.",
    grande: "pulsera-estrella-turquesa",
    piezas: ["pulsera-hoja-y-azul", "pulsera-eclipse", "pulsera-viajera", "pulsera-costura"],
    enlace: { href: "/coleccion/pulseras/normales#dijes", label: "Ver pulseras con dijes" },
  },
  {
    id: "conjuntos",
    titulo: ["CONJUNTOS", "PARA LUCIR JUNTOS."],
    texto: "Collar y aretes a juego, listos para regalar o para regalarte.",
    piezas: ["set-stitch", "set-girasol", "set-cerezas", "set-mariposa-amarilla"],
    enlace: { href: "/coleccion/sets", label: "Ver todos los conjuntos" },
  },
  {
    id: "novedades",
    titulo: ["LO MÁS", "NUEVO."],
    texto: "Gargantillas y collares recién llegados a la colección.",
    grande: "gargantilla-celeste",
    piezas: ["gargantilla-tramos-de-color", "collar-estrella-de-mar", "collar-mariposas", "collar-arbol-de-la-vida"],
    enlace: { href: "/coleccion/collares", label: "Ver collares y gargantillas" },
  },
];

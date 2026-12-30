import type { CategorySlug } from "./categories";

/** Cómo medirse en casa, según el tipo de joya. Se muestra en la página de cada pieza. */
export const medidas: Partial<Record<CategorySlug, string>> = {
  pulseras:
    "Rodea tu muñeca con un hilo o una tira de papel, sin apretar, y mide ese largo con una regla. Suma 1 cm si la prefieres ajustada o 2 cm si te gusta suelta. Escríbenos esa medida y te decimos si esta pulsera te queda.",
  collares:
    "Pasa un hilo por tu cuello hasta la altura donde quieres que caiga el collar y mídelo con una regla. También puedes medir uno tuyo que te guste cómo queda. Escríbenos esa medida y te decimos cuánto mide esta pieza.",
  anillos:
    "Rodea la base del dedo con una tira de papel, marca dónde se cruza y mide el largo en milímetros. Hazlo por la tarde, cuando el dedo está en su tamaño normal, y comprueba que la tira pase por el nudillo. Con esa medida te ayudamos a elegir la talla.",
  charms:
    "Rodea tu muñeca con un hilo o una tira de papel, sin apretar, y mide ese largo con una regla. Suma de 1 a 2 cm para que los charms tengan espacio. Escríbenos esa medida y te decimos si esta pieza te queda.",
  varones:
    "Para una pulsera, rodea la muñeca con un hilo y suma de 1 a 2 cm. Para un anillo, rodea la base del dedo con una tira de papel y mide el largo en milímetros. Escríbenos esa medida y te decimos si esta pieza te queda.",
  sets:
    "Para el collar, pasa un hilo por tu cuello hasta la altura que te guste y mídelo con una regla. Si el set lleva pulsera, mide también tu muñeca y suma de 1 a 2 cm. Escríbenos esas medidas y te decimos cómo te queda.",
};

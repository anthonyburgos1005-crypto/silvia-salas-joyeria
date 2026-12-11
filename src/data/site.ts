/**
 * Datos de la marca. Todo lo que aparece aquí procede del manual de marca.
 * Cambia un dato en este archivo y se actualiza en toda la web.
 */
export const site = {
  /** Con `true`, pide a los buscadores que no muestren la web (mientras el catálogo sea de muestra). */
  preview: process.env.NEXT_PUBLIC_PREVIEW === "true",
  /** Subcarpeta en la que se publica, por ejemplo en GitHub Pages. */
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  name: "Silvia Salas Joyería",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  description:
    "Joyas que iluminan tu esencia y convierten cada momento en algo especial. Descubre collares, aretes, pulseras, anillos y conjuntos, con asesoría por WhatsApp.",
  whatsapp: {
    /** Formato internacional, sin «+» ni espacios. */
    number: "51983839124",
    display: "+51 983 839 124",
  },
  instagram: {
    handle: "@joyeria_silviasalas",
    url: "https://www.instagram.com/joyeria_silviasalas/",
  },
  facebook: {
    handle: "SilviaSalasShowroom",
    url: "https://www.facebook.com/SilviaSalasShowroom",
  },
  currency: { code: "PEN", locale: "es-PE" },
} as const;

import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Colección de joyas",
  description:
    "Collares, aretes, pulseras, anillos y conjuntos de Silvia Salas Joyería. Elige tus piezas y haz tu pedido por WhatsApp.",
  alternates: { canonical: `${site.url}/coleccion` },
};

// El catálogo vive en el layout para conservar su estado entre categorías.
export default function CollectionPage() {
  return null;
}

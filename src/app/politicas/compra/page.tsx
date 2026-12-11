import type { Metadata } from "next";
import { Legal } from "@/components/layout/legal";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Política de compra",
  description: "Cómo se hacen y se confirman los pedidos en Silvia Salas Joyería.",
  alternates: { canonical: `${site.url}/politicas/compra` },
};

// Completa aquí los plazos, medios de pago, entregas y cambios cuando estén definidos.
const sections = [
  {
    title: "Cómo se hace un pedido",
    text: "Añade las piezas a tu bolsa y envía el pedido por WhatsApp. El envío del mensaje no supone un cobro ni cierra la compra: es una solicitud que respondemos personalmente.",
  },
  {
    title: "Confirmación",
    text: "Por WhatsApp te confirmamos la disponibilidad, el precio final, la forma de pago y la entrega. La compra se cierra cuando aceptas esas condiciones.",
  },
  {
    title: "Precios",
    text: "Los precios publicados están en soles peruanos (PEN). Cuando una pieza muestra «Precio a consultar», te lo indicamos por WhatsApp antes de confirmar.",
  },
  {
    title: "Entregas, cambios y devoluciones",
    text: "Las condiciones de entrega, cambio y devolución de tu pedido se acuerdan por escrito en la misma conversación, antes del pago. Esto no limita los derechos que te reconoce la ley.",
  },
  {
    title: "Fotografías",
    text: "El color y el brillo pueden variar ligeramente según la luz de la foto y la pantalla. Si quieres ver más imágenes de una pieza, pídelas por WhatsApp.",
  },
  { title: "Contacto", text: `WhatsApp: ${site.whatsapp.display}. Instagram: ${site.instagram.handle}.` },
];

export default function PurchasePolicy() {
  return (
    <Legal
      title="Política de compra"
      intro="Nuestros pedidos se atienden de persona a persona. Así funciona la compra, desde que eliges una joya hasta que la confirmas."
      sections={sections}
    />
  );
}

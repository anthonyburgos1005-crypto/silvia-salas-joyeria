import { site } from "@/data/site";
import { formatPrice } from "./format";

export const whatsappUrl = (message: string) =>
  `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;

/** Enlace a la ficha en su propia línea; se omite mientras la web no tenga dominio. */
const productLink = (slug: string) =>
  site.url.includes("://localhost") ? "" : `\n${site.url}/joyas/${slug}`;

export interface OrderLine {
  slug: string;
  name: string;
  price: number | null;
  quantity: number;
  variant?: string;
}

export const messages = {
  general: () => "Hola, Silvia Salas Joyería. Me gustaría recibir información sobre sus joyas.",
  product: (name?: string, slug?: string) =>
    name && slug
      ? `Hola, Silvia Salas Joyería. Tengo una consulta sobre ${name}.${productLink(slug)}`
      : "Hola, Silvia Salas Joyería. Tengo una consulta sobre una de sus joyas.",
  availability: (name?: string, slug?: string) =>
    name && slug
      ? `Hola, Silvia Salas Joyería. ¿Tienen disponible ${name}?${productLink(slug)}`
      : "Hola, Silvia Salas Joyería. Quisiera consultar la disponibilidad de una joya.",
  favorites: (items: { name: string; slug: string }[]) =>
    `Hola, Silvia Salas Joyería. Me gustan estas joyas:\n\n${items.map((item) => `• ${item.name}${productLink(item.slug)}`).join("\n")}\n\n¿Me dan precio y disponibilidad?`,
  order: (name?: string, slug?: string) =>
    name && slug
      ? `Hola, Silvia Salas Joyería. Quiero pedir ${name}.${productLink(slug)}`
      : "Hola, Silvia Salas Joyería. Quiero hacer un pedido.",
};

/** Datos opcionales que la clienta puede añadir al pedido. */
export interface OrderNotes {
  name: string;
  place: string;
  gift: boolean;
  note: string;
}

/** Mensaje completo del pedido a partir de la bolsa de compra. */
export function orderMessage(lines: OrderLine[], notes?: OrderNotes) {
  const detail = lines.map((line) => {
    const variant = line.variant ? ` (${line.variant})` : "";
    const price = line.price === null ? formatPrice(null) : formatPrice(line.price * line.quantity);
    return `• ${line.quantity} × ${line.name}${variant}: ${price}${productLink(line.slug)}`;
  });
  const priced = lines.filter((line) => line.price !== null);
  const total = priced.reduce((sum, line) => sum + (line.price ?? 0) * line.quantity, 0);
  const totalLine =
    priced.length === 0
      ? ""
      : `\n\n${priced.length === lines.length ? "Total" : "Subtotal de las piezas con precio"}: ${formatPrice(total)}`;
  const extra = [
    notes?.name.trim() && `Nombre: ${notes.name.trim()}`,
    notes?.place.trim() && `Distrito o ciudad: ${notes.place.trim()}`,
    notes?.gift && "Es para regalo",
    notes?.note.trim() && `Nota: ${notes.note.trim()}`,
  ].filter(Boolean);
  const notesText = extra.length ? `\n\n${extra.join("\n")}` : "";
  return `Hola, Silvia Salas Joyería. Quiero hacer este pedido:\n\n${detail.join("\n")}${totalLine}${notesText}\n\n¿Me confirman disponibilidad, pago y entrega?`;
}

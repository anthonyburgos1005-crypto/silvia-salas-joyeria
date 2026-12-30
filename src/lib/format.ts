import { site } from "@/data/site";
import type { Availability } from "@/data/products";

const money = new Intl.NumberFormat(site.currency.locale, {
  style: "currency",
  currency: site.currency.code,
});

export const formatPrice = (price: number | null) =>
  price === null ? "Precio a consultar" : money.format(price);

export const availabilityLabel: Record<Availability, string> = {
  disponible: "Disponible",
  agotado: "Agotado por el momento",
  consultar: "Disponibilidad a consultar",
};

/** Normaliza texto para buscar sin distinguir tildes ni mayúsculas. */
export const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();

/** «Cadena Fígaro Ancha» → "cadena-figaro-ancha" */
export const slugify = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-");

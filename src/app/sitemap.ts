import type { MetadataRoute } from "next";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { cierres } from "@/data/pulseras";
import { site } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/coleccion",
    ...categories.map((c) => `/coleccion/${c.slug}`),
    ...cierres.map((c) => `/coleccion/pulseras/${c.slug}`),
    ...products.map((p) => `/joyas/${p.slug}`),
    "/nosotros",
    "/contacto",
    "/politicas/compra",
    "/politicas/privacidad",
  ];
  // La exportación estática publica cada página en su carpeta, con barra final.
  const slash = process.env.STATIC_EXPORT === "true" ? "/" : "";
  return paths.map((path) => ({ url: `${site.url}${path}${slash}` }));
}

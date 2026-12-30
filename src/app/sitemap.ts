import type { MetadataRoute } from "next";
import { categories } from "@/data/categories";
import { hasProducts, products } from "@/data/products";
import { site } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/coleccion",
    ...categories.filter((c) => hasProducts(c.slug)).map((c) => `/coleccion/${c.slug}`),
    ...categories.flatMap((c) => c.types.filter((t) => hasProducts(c.slug, t.slug)).map((t) => `/coleccion/${c.slug}/${t.slug}`)),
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

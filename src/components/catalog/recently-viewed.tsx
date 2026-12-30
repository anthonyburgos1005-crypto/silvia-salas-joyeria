"use client";

import { useEffect } from "react";
import { getProduct } from "@/data/products";
import { rememberVisit, useRecent } from "@/lib/store";
import { ProductCard } from "./product-card";

/** Las últimas joyas que esta persona abrió. No aparece en la primera visita. */
export function RecentlyViewed({ slug }: { slug: string }) {
  const items = useRecent()
    .filter((other) => other !== slug)
    .slice(0, 4)
    .flatMap((other) => getProduct(other) ?? []);

  useEffect(() => rememberVisit(slug), [slug]);

  if (items.length === 0) return null;
  return (
    <section className="contenedor pb-28 lg:pb-40" aria-labelledby="vistas">
      <h2 id="vistas" className="titular-md">
        Viste hace poco
      </h2>
      <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8">
        {items.map((item) => (
          <li key={item.slug}>
            <ProductCard product={item} sizes="(min-width: 1024px) 22vw, 48vw" still />
          </li>
        ))}
      </ul>
    </section>
  );
}

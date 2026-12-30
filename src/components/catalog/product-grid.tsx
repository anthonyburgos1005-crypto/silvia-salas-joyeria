"use client";

import { useState, ViewTransition } from "react";
import type { Product } from "@/data/products";
import { ProductCard } from "./product-card";

const PAGE = 24;

/** Cuadrícula escalonada. Las colecciones largas se muestran por tandas. */
export function ProductGrid({ products, eager = 0, paged }: { products: Product[]; eager?: number; paged?: boolean }) {
  const [limit, setLimit] = useState(PAGE);
  const shown = paged ? products.slice(0, limit) : products;
  const rest = products.length - shown.length;

  return (
    <>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-12 pb-8 sm:gap-x-6 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-20 lg:pb-20">
        {shown.map((product, i) => {
          const item = (
            <li className="lg:[&:nth-child(3n+2)]:translate-y-20 max-lg:even:translate-y-8">
              <ProductCard product={product} sizes="(min-width: 1024px) 30vw, 48vw" eager={i < eager} />
            </li>
          );
          // Recolocar muchas piezas a la vez sería pesado: solo se anima en grupos pequeños.
          return products.length > 18 ? (
            <div key={product.slug} className="contents">
              {item}
            </div>
          ) : (
            <ViewTransition key={product.slug} default="pieza">
              {item}
            </ViewTransition>
          );
        })}
      </ul>
      {rest > 0 && (
        <div className="mt-16 text-center lg:mt-24">
          <button type="button" onClick={() => setLimit(limit + PAGE)} className="btn btn-rosa">
            Mostrar más piezas
          </button>
        </div>
      )}
    </>
  );
}

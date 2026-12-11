"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckIcon, PlusIcon } from "@/components/brand/icons";
import type { Product } from "@/data/products";
import { flyToBag } from "@/lib/fly";
import { cart } from "@/lib/store";

const shape =
  "absolute right-3 bottom-3 grid size-11 place-items-center bg-white/90 text-tinta transition-[opacity,translate,background-color] duration-500 ease-seda [clip-path:polygon(22%_0,78%_0,100%_22%,100%_78%,78%_100%,22%_100%,0_78%,0_22%)] focus-visible:bg-rosa focus-visible:outline-none lg:translate-y-2 lg:opacity-0 lg:group-focus-within/joya:translate-y-0 lg:group-focus-within/joya:opacity-100 lg:group-hover/joya:translate-y-0 lg:group-hover/joya:opacity-100 hover:bg-rosa";

export function QuickAdd({ product }: { product: Pick<Product, "slug" | "name" | "variants" | "availability"> }) {
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 1800);
    return () => clearTimeout(timer);
  }, [added]);

  if (product.availability === "agotado") return null;

  if (product.variants) {
    return (
      <Link
        href={`/joyas/${product.slug}`}
        data-cursor="" className={shape}
        aria-label={`Elegir ${product.variants.name.toLowerCase()} de ${product.name}`}
      >
        <PlusIcon className="size-5" />
      </Link>
    );
  }

  return (
    <button
      type="button"
      data-cursor="" className={shape}
      aria-label={`Añadir ${product.name} a la bolsa`}
      onClick={(event) => {
        flyToBag(event.currentTarget);
        cart.add(product.slug);
        setAdded(true);
      }}
    >
      {added ? <CheckIcon className="size-5" /> : <PlusIcon className="size-5" />}
      <span className="sr-only" role="status">
        {added ? "Añadido a la bolsa" : ""}
      </span>
    </button>
  );
}

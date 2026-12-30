"use client";

import { HeartIcon } from "@/components/brand/icons";
import type { Product } from "@/data/products";
import { favorites, useFavorites } from "@/lib/store";

type Props = { product: Pick<Product, "slug" | "name"> };

/** Corazón sobre la foto, en la esquina opuesta al botón de la bolsa. */
export function FavoriteHeart({ product }: Props) {
  const saved = useFavorites().includes(product.slug);
  return (
    <button
      type="button"
      data-cursor=""
      aria-pressed={saved}
      aria-label={`Guardar ${product.name} en favoritos`}
      onClick={() => favorites.toggle(product.slug)}
      className={`absolute bottom-3 left-3 grid size-11 place-items-center bg-white/90 text-rosa-hondo transition-[opacity,translate,background-color] duration-500 ease-seda [clip-path:polygon(22%_0,78%_0,100%_22%,100%_78%,78%_100%,22%_100%,0_78%,0_22%)] hover:bg-rosa-suave focus-visible:bg-rosa-suave focus-visible:outline-none ${
        saved
          ? ""
          : "lg:translate-y-2 lg:opacity-0 lg:group-focus-within/joya:translate-y-0 lg:group-focus-within/joya:opacity-100 lg:group-hover/joya:translate-y-0 lg:group-hover/joya:opacity-100"
      }`}
    >
      <HeartIcon className={`size-5 ${saved ? "fill-current" : ""}`} />
    </button>
  );
}

/** Versión con texto para la página de la joya. */
export function FavoriteToggle({ product }: Props) {
  const saved = useFavorites().includes(product.slug);
  return (
    <button
      type="button"
      aria-pressed={saved}
      onClick={() => favorites.toggle(product.slug)}
      className="flex min-h-11 items-center gap-2 transition-colors duration-300 hover:text-rosa-hondo"
    >
      <HeartIcon className={`size-5 text-rosa-hondo ${saved ? "fill-current" : ""}`} />
      {saved ? "En tus favoritos" : "Guardar en favoritos"}
    </button>
  );
}

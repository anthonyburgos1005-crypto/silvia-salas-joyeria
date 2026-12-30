import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { FavoriteHeart } from "./favorite-button";
import { QuickAdd } from "./quick-add";

/**
 * Pieza del catálogo, sin caja: la fotografía manda y se muestra siempre
 * completa, sin acercamientos. Al pasar el cursor se descubre la descripción.
 */
export function ProductCard({
  product,
  sizes,
  aspect = "aspect-[4/5]",
  large,
  eager,
  still,
}: {
  product: Product;
  sizes: string;
  aspect?: string;
  large?: boolean;
  /** Para las piezas visibles al abrir la página. */
  eager?: boolean;
  /** Sin transición hacia la ficha: para listas que pueden repetir una pieza de la misma página. */
  still?: boolean;
}) {
  const [main] = product.images;
  const label = product.availability === "agotado" ? "Agotado" : product.brand ? `${product.brand} original` : product.badge;
  const photo = (
    <div className="absolute inset-0">
      <Image
        src={main.src}
        alt={main.alt}
        fill
        loading={eager ? "eager" : "lazy"}
        sizes={sizes}
        className="object-cover"
        style={{ objectPosition: main.focus }}
      />
    </div>
  );
  return (
    <article className="group/joya relative">
      <div className={`relative overflow-hidden bg-champagne ${aspect}`}>
        {still ? (
          photo
        ) : (
          <ViewTransition name={`joya-${product.slug}`} share="joya" default="none">
            {photo}
          </ViewTransition>
        )}
        {label && <span className="absolute top-3 left-3 bg-white/90 px-2.5 py-1 text-xs">{label}</span>}
        <Link href={`/joyas/${product.slug}`} className="absolute inset-0 focus-visible:outline-offset-[-6px]" aria-label={product.name} tabIndex={-1} />
        <FavoriteHeart product={{ slug: product.slug, name: product.name }} />
        <QuickAdd product={product} />
      </div>
      <div className="pt-4">
        <h3 className={`leading-tight ${large ? "titular-md" : "text-[1.35rem] lg:text-2xl"}`}>
          <Link href={`/joyas/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="mt-0.5 text-[0.9375rem] text-tinta-suave">{formatPrice(product.price)}</p>
        <div className="grid transition-[grid-template-rows,opacity] duration-700 ease-seda lg:grid-rows-[0fr] lg:opacity-0 lg:group-focus-within/joya:grid-rows-[1fr] lg:group-focus-within/joya:opacity-100 lg:group-hover/joya:grid-rows-[1fr] lg:group-hover/joya:opacity-100">
          <p className="overflow-hidden pt-1 text-[0.9375rem] leading-snug">{product.summary}</p>
        </div>
      </div>
    </article>
  );
}

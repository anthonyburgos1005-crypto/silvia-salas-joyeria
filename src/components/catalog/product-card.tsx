import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { QuickAdd } from "./quick-add";

/**
 * Pieza del catálogo, sin caja: la fotografía manda. Al pasar el cursor se
 * acerca, cambia al plano de detalle y descubre la descripción.
 */
export function ProductCard({
  product,
  sizes,
  aspect = "aspect-[4/5]",
  large,
  eager,
}: {
  product: Product;
  sizes: string;
  aspect?: string;
  large?: boolean;
  /** Para las piezas visibles al abrir la página. */
  eager?: boolean;
}) {
  const [main, detail] = product.images;
  return (
    <article className="group/joya relative">
      <div className={`relative overflow-hidden bg-champagne ${aspect}`} data-cursor="Ver joya">
        <ViewTransition name={`joya-${product.slug}`} share="joya" default="none">
          <div className="absolute inset-0">
            <Image
              src={main.src}
              alt={main.alt}
              fill
              loading={eager ? "eager" : "lazy"}
              sizes={sizes}
              className="object-cover transition-transform duration-[1.6s] ease-seda group-hover/joya:scale-[1.04]"
              style={{ objectPosition: main.focus }}
            />
          </div>
        </ViewTransition>
        {detail && (
          <Image
            src={detail.src}
            alt=""
            fill
            sizes={sizes}
            className="hidden object-cover opacity-0 transition-[opacity,transform] duration-[0.9s] ease-seda group-hover/joya:scale-[1.04] group-hover/joya:opacity-100 lg:block"
            style={{ objectPosition: detail.focus }}
          />
        )}
        {product.badge && (
          <span className="absolute top-3 left-3 bg-white/90 px-2.5 py-1 text-xs">{product.badge}</span>
        )}
        <Link href={`/joyas/${product.slug}`} className="absolute inset-0 focus-visible:outline-offset-[-6px]" aria-label={product.name} tabIndex={-1} />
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

"use client";

import Link from "next/link";
import { motion } from "motion/react";
import type { Category, CategoryType } from "@/data/categories";
import type { Product } from "@/data/products";
import { messages, whatsappUrl } from "@/lib/whatsapp";
import { ProductGrid } from "./product-grid";

const SEDA = [0.22, 1, 0.36, 1] as const;

/** Pestañas con los apartados de una categoría. En el celular se deslizan. */
function Tabs({ category, current }: { category: Category; current?: CategoryType }) {
  const base = `/coleccion/${category.slug}`;
  const tabs = [
    { href: base, label: "Todo", active: !current },
    ...category.types.map((t) => ({ href: `${base}/${t.slug}`, label: t.label, active: t === current })),
  ];
  return (
    <nav aria-label={`Apartados de ${category.name.toLowerCase()}`} className="-mx-5 mt-10 overflow-x-auto px-5 [scrollbar-width:none] lg:mx-0 lg:mt-14 lg:px-0">
      <ul className="inline-flex bg-rubor">
        {tabs.map(({ href, label, active }) => (
          <li key={href}>
            <Link
              href={href}
              scroll={false}
              aria-current={active ? "page" : undefined}
              className="relative grid min-h-12 place-items-center px-5 whitespace-nowrap sm:px-8"
            >
              {active && (
                <motion.span
                  layoutId="apartado"
                  transition={{ duration: 0.6, ease: SEDA }}
                  className="absolute inset-0 bg-rosa [clip-path:polygon(0.5rem_0,calc(100%-0.5rem)_0,100%_0.5rem,100%_calc(100%-0.5rem),calc(100%-0.5rem)_100%,0.5rem_100%,0_calc(100%-0.5rem),0_0.5rem)]"
                />
              )}
              <span className="relative">{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Para las categorías y apartados que todavía no tienen joyas publicadas. */
function ComingSoon({ name }: { name: string }) {
  return (
    <div className="py-20 lg:py-28">
      <p className="titular-md max-w-xl">Muy pronto</p>
      <p className="mt-4 max-w-md text-lg">
        Estamos preparando las fotos de {name}. Escríbenos y te contamos qué piezas tenemos ahora en la tienda.
      </p>
      <a href={whatsappUrl(messages.general())} target="_blank" rel="noopener noreferrer" className="btn btn-rosa mt-8">
        Preguntar por WhatsApp
      </a>
    </div>
  );
}

const lower = (title: string) => (title === "Pandora" ? title : title.charAt(0).toLowerCase() + title.slice(1));

/** Una categoría: sus pestañas y una sección por apartado. */
export function TypeSections({
  category,
  current,
  products,
  gridKey,
}: {
  category: Category;
  current?: CategoryType;
  products: Product[];
  gridKey: string;
}) {
  const groups = current || category.types.length === 0
    ? []
    : category.types
        .map((type) => ({ type, items: products.filter((p) => p.type === type.slug) }))
        .filter((group) => group.items.length > 0);

  return (
    <div>
      {category.types.length > 0 && <Tabs category={category} current={current} />}
      {products.length === 0 ? (
        <ComingSoon name={lower(current?.title ?? category.name)} />
      ) : groups.length > 1 ? (
        groups.map(({ type, items }, i) => (
          <section key={type.slug} id={type.slug} aria-labelledby={`titulo-${type.slug}`} className="scroll-mt-24 pt-16 lg:pt-24">
            <div className="mb-8 flex items-baseline justify-between gap-6 border-t border-tinta/15 pt-6 lg:mb-12">
              <h2 id={`titulo-${type.slug}`} className="titular-md">
                {type.title}
              </h2>
              <p className="shrink-0 text-[0.9375rem] text-tinta-suave">
                {items.length} {items.length === 1 ? "pieza" : "piezas"}
              </p>
            </div>
            <ProductGrid products={items} eager={i === 0 ? 3 : 0} />
          </section>
        ))
      ) : (
        <div className="mt-10 lg:mt-14">
          <h2 className="sr-only">Piezas</h2>
          <ProductGrid key={gridKey} products={products} eager={3} paged />
        </div>
      )}
    </div>
  );
}

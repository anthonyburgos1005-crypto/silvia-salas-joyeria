"use client";

import Link from "next/link";
import { motion } from "motion/react";
import type { Product } from "@/data/products";
import { ProductGrid } from "./product-grid";

const SEDA = [0.22, 1, 0.36, 1] as const;

interface Tab {
  href: string;
  label: string;
  current: boolean;
}

/** Una sección por diseño, con accesos directos y, en las pulseras, pestañas por cierre. */
export function DesignSections({
  products,
  designs,
  noun,
  tabs,
}: {
  products: Product[];
  designs: Record<string, string>;
  /** Singular y plural para contar: ["pulsera", "pulseras"]. */
  noun: [one: string, many: string];
  tabs?: Tab[];
}) {
  const groups = Object.entries(designs)
    .map(([design, name]) => ({ design, name, items: products.filter((p) => p.design === design) }))
    .filter((group) => group.items.length > 0);

  return (
    <div>
      <div className="mt-10 flex flex-col gap-8 lg:mt-14 lg:flex-row lg:items-center lg:justify-between">
        {tabs && (
          <nav aria-label="Tipo de cierre">
            <ul className="grid max-w-md grid-cols-3 bg-rubor sm:inline-grid sm:max-w-none">
              {tabs.map(({ href, label, current }) => (
                <li key={href}>
                  <Link
                    href={href}
                    scroll={false}
                    aria-current={current ? "page" : undefined}
                    className="relative grid min-h-12 place-items-center px-3 text-center sm:px-9"
                  >
                    {current && (
                      <motion.span
                        layoutId="cierre"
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
        )}
        {groups.length > 1 && (
          <nav
            aria-label="Ir a un diseño"
            className={`-mx-5 overflow-x-auto px-5 [scrollbar-width:none] lg:mx-0 lg:px-0 ${tabs ? "lg:max-w-[60%]" : ""}`}
          >
            <ul className={`flex gap-x-6 whitespace-nowrap lg:flex-wrap ${tabs ? "lg:justify-end" : ""}`}>
              {groups.map(({ design, name }) => (
                <li key={design}>
                  <a href={`#${design}`} className="enlace text-[0.9375rem]">
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>

      {groups.map(({ design, name, items }, i) => (
        <section key={design} id={design} aria-labelledby={`titulo-${design}`} className="scroll-mt-24 pt-16 lg:pt-24">
          <div className="mb-8 flex items-baseline justify-between gap-6 border-t border-tinta/15 pt-6 lg:mb-12">
            <h2 id={`titulo-${design}`} className="titular-md">
              {name}
            </h2>
            <p className="shrink-0 text-[0.9375rem] text-tinta-suave">
              {items.length} {items.length === 1 ? noun[0] : noun[1]}
            </p>
          </div>
          <ProductGrid products={items} eager={i === 0 ? 3 : 0} />
        </section>
      ))}
    </div>
  );
}

"use client";

import { useDeferredValue, useState, ViewTransition } from "react";
import Link from "next/link";
import { usePath } from "@/lib/use-path";
import { motion } from "motion/react";
import { SearchIcon } from "@/components/brand/icons";
import { Headline } from "@/components/ui/reveal";
import { categories, getCategory } from "@/data/categories";
import { products } from "@/data/products";
import { searchProducts } from "@/lib/search";
import { messages, whatsappUrl } from "@/lib/whatsapp";
import { ProductCard } from "./product-card";

const filters = [
  { href: "/coleccion", label: "Todas" },
  ...categories.map((c) => ({ href: `/coleccion/${c.slug}`, label: c.name })),
];

/** Vive en el layout de /coleccion: al cambiar de categoría las piezas se recolocan. */
export function Catalog() {
  const pathname = usePath();
  const [query, setQuery] = useState("");
  const deferred = useDeferredValue(query);
  const category = getCategory(pathname.split("/")[2] ?? "");
  const pool = deferred.trim() ? searchProducts(deferred) : products;
  const visible = category ? pool.filter((p) => p.category === category.slug) : pool;

  return (
    <div className="contenedor pt-36 pb-28 lg:pt-48 lg:pb-40">
      <header className="max-w-5xl">
        <Headline
          key={pathname}
          as="h1"
          lines={category ? [category.name] : ["PIEZAS QUE", "CUENTAN HISTORIAS."]}
          className="titular-xl"
        />
        <p className="mt-6 max-w-lg text-lg lg:text-xl">
          {category?.intro ?? "Descubre nuestra selección de joyas diseñadas para acompañarte en cada momento."}
        </p>
      </header>

      <div className="mt-14 flex flex-col gap-6 lg:mt-20 lg:flex-row lg:items-end lg:justify-between">
        <nav aria-label="Filtrar por categoría" className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none] lg:mx-0 lg:px-0">
          <ul className="flex gap-7 whitespace-nowrap">
            {filters.map(({ href, label }) => {
              const current = pathname === href;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    scroll={false}
                    prefetch
                    aria-current={current ? "page" : undefined}
                    className={`relative block py-3 transition-colors duration-300 ${current ? "text-tinta" : "text-tinta-suave hover:text-tinta"}`}
                  >
                    {label}
                    {current && (
                      <motion.span
                        layoutId="filtro"
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-x-0 bottom-1.5 h-0.5 bg-rosa"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <label className="flex items-center gap-3 border-b border-tinta/40 focus-within:border-rosa-hondo lg:w-64">
          <SearchIcon className="size-5 shrink-0" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar en la colección"
            aria-label="Buscar en la colección"
            className="h-12 w-full min-w-0 bg-transparent outline-none placeholder:text-tinta-suave"
          />
        </label>
      </div>

      <h2 className="sr-only">Piezas</h2>
      <p className="sr-only" role="status">
        {visible.length === 1 ? "1 pieza" : `${visible.length} piezas`}
      </p>

      {visible.length === 0 ? (
        <div className="py-28">
          <p className="max-w-xl font-display text-3xl leading-snug">Ninguna pieza coincide con «{deferred}».</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
            <button type="button" onClick={() => setQuery("")} className="btn btn-rosa">
              Borrar la búsqueda
            </button>
            <a href={whatsappUrl(messages.general())} target="_blank" rel="noopener noreferrer" className="enlace">
              Preguntar por WhatsApp
            </a>
          </div>
        </div>
      ) : (
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:mt-14 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-20">
          {visible.map((product, i) => (
            <ViewTransition key={product.slug} default="pieza">
              <li className="lg:[&:nth-child(3n+2)]:translate-y-20 max-lg:even:translate-y-8">
                <ProductCard product={product} sizes="(min-width: 1024px) 30vw, 48vw" eager={i < 3} />
              </li>
            </ViewTransition>
          ))}
        </ul>
      )}
    </div>
  );
}

"use client";

import { useDeferredValue, useState } from "react";
import Link from "next/link";
import { usePath } from "@/lib/use-path";
import { motion } from "motion/react";
import { SearchIcon } from "@/components/brand/icons";
import { Headline } from "@/components/ui/reveal";
import { categories, getCategory } from "@/data/categories";
import { products, type Product } from "@/data/products";
import { disenosCollar } from "@/data/collares";
import { cierres, disenos, getCierre } from "@/data/pulseras";
import { disenosSet } from "@/data/sets";
import { searchProducts } from "@/lib/search";
import { messages, whatsappUrl } from "@/lib/whatsapp";
import { DesignSections } from "./design-sections";
import { ProductGrid } from "./product-grid";

const filters = [
  { href: "/coleccion", label: "Todas" },
  ...categories.map((c) => ({ href: `/coleccion/${c.slug}`, label: c.name })),
];

const byPrice = (a: Product, b: Product, way: 1 | -1) =>
  a.price === null || b.price === null ? Number(a.price === null) - Number(b.price === null) : (a.price - b.price) * way;

const orders = {
  sugerido: { label: "Orden sugerido", compare: undefined },
  nuevas: { label: "Lo más nuevo", compare: (a: Product, b: Product) => Number(b.code ?? 0) - Number(a.code ?? 0) },
  nombre: { label: "Por nombre", compare: (a: Product, b: Product) => a.name.localeCompare(b.name, "es") },
  menor: { label: "Menor precio", compare: (a: Product, b: Product) => byPrice(a, b, 1) },
  mayor: { label: "Mayor precio", compare: (a: Product, b: Product) => byPrice(a, b, -1) },
};
type Order = keyof typeof orders;

// Ordenar por precio solo aparece cuando hay precios que comparar.
const hasPrices = products.filter((p) => p.price !== null).length > 1;
const orderOptions = (Object.keys(orders) as Order[]).filter((key) => hasPrices || (key !== "menor" && key !== "mayor"));

/** Vive en el layout de /coleccion: al cambiar de categoría las piezas se recolocan. */
export function Catalog() {
  const pathname = usePath();
  const [query, setQuery] = useState("");
  const [order, setOrder] = useState<Order>("sugerido");
  const deferred = useDeferredValue(query);
  const [, , slug = "", sub] = pathname.split("/");
  const category = getCategory(slug);
  const cierre = slug === "pulseras" ? getCierre(sub) : undefined;
  const pool = deferred.trim() ? searchProducts(deferred) : products;
  const matching = pool.filter(
    (p) => (!category || p.category === category.slug) && (!cierre || p.fit === cierre.fit),
  );
  const { compare } = orders[order];
  const visible = compare ? [...matching].sort(compare) : matching;

  return (
    <div className="contenedor pt-36 pb-28 lg:pt-48 lg:pb-40">
      <header className="max-w-5xl">
        <Headline
          key={pathname}
          as="h1"
          lines={cierre ? [cierre.title] : category ? [category.name] : ["PIEZAS QUE", "CUENTAN HISTORIAS."]}
          className="titular-xl"
        />
        <p className="mt-6 max-w-lg text-lg lg:text-xl">
          {cierre?.intro ??
            category?.intro ?? "Descubre nuestra selección de joyas diseñadas para acompañarte en cada momento."}
        </p>
      </header>

      <div className="mt-14 flex flex-col gap-6 lg:mt-20 lg:flex-row lg:items-end lg:justify-between">
        <nav aria-label="Filtrar por categoría" className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none] lg:mx-0 lg:px-0">
          <ul className="flex gap-7 whitespace-nowrap">
            {filters.map(({ href, label }) => {
              const current = href === "/coleccion" ? pathname === href : pathname.startsWith(href);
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
        <div className="flex gap-5 lg:shrink-0">
        <label className="flex min-w-0 flex-1 items-center gap-3 border-b border-tinta/40 focus-within:border-rosa-hondo lg:w-56">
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
          <select
            aria-label="Ordenar las piezas"
            value={order}
            onChange={(event) => setOrder(event.target.value as Order)}
            className="h-12 border-b border-tinta/40 bg-transparent outline-none focus:border-rosa-hondo"
          >
            {orderOptions.map((key) => (
              <option key={key} value={key}>
                {orders[key].label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="sr-only" role="status">
        {visible.length === 1 ? "1 pieza" : `${visible.length} piezas`}
      </p>

      {slug === "pulseras" && visible.length > 0 ? (
        <DesignSections
          products={visible}
          designs={disenos}
          noun={["pulsera", "pulseras"]}
          tabs={[
            { href: "/coleccion/pulseras", label: "Todas", current: !cierre },
            ...cierres.map((c) => ({ href: `/coleccion/pulseras/${c.slug}`, label: c.label, current: c === cierre })),
          ]}
        />
      ) : slug === "collares" && visible.length > 0 ? (
        <DesignSections products={visible} designs={disenosCollar} noun={["pieza", "piezas"]} />
      ) : slug === "sets" && visible.length > 0 ? (
        <DesignSections products={visible} designs={disenosSet} noun={["set", "sets"]} />
      ) : visible.length === 0 ? (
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
        <div className="mt-10 lg:mt-14">
          <h2 className="sr-only">Piezas</h2>
          <ProductGrid key={pathname + deferred + order} products={visible} eager={3} paged />
        </div>
      )}
    </div>
  );
}

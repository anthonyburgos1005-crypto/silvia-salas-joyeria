"use client";

import { useDeferredValue, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CloseIcon, SearchIcon } from "@/components/brand/icons";
import { Sheet } from "@/components/ui/sheet";
import { categories, getCategory } from "@/data/categories";
import { searchProducts } from "@/lib/search";
import { closePanel, usePanel } from "@/lib/store";
import { messages, whatsappUrl } from "@/lib/whatsapp";

export function SearchPanel() {
  const open = usePanel() === "busqueda";
  const [query, setQuery] = useState("");
  const deferred = useDeferredValue(query);
  const results = deferred.trim() ? searchProducts(deferred).slice(0, 6) : [];
  const close = () => closePanel("busqueda");

  return (
    <Sheet open={open} onClose={close} side="arriba" label="Buscar joyas">
      <div className="bg-white">
        <div className="contenedor min-h-[19rem] pt-6 pb-12">
          <div className="flex items-center gap-4 border-b border-tinta/40 focus-within:border-rosa-hondo">
            <SearchIcon className="size-6 shrink-0" />
            <input
              type="search"
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Busca un collar, un anillo…"
              aria-label="Buscar joyas"
              className="h-16 w-full min-w-0 bg-transparent font-display text-2xl outline-none placeholder:text-tinta-suave md:text-4xl [&::-webkit-search-cancel-button]:hidden"
            />
            <button type="button" onClick={close} aria-label="Cerrar búsqueda" className="-mr-2.5 grid size-11 shrink-0 place-items-center">
              <CloseIcon className="size-6" />
            </button>
          </div>

          <div aria-live="polite" className="pt-8">
            {deferred.trim() === "" ? (
              <ul className="flex flex-wrap gap-x-8 gap-y-1">
                {categories.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/coleccion/${c.slug}`} onClick={close} className="enlace text-lg">
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : results.length === 0 ? (
              <p className="max-w-xl text-lg">
                No hay piezas que coincidan con «{deferred}». Prueba con otra palabra o{" "}
                <a href={whatsappUrl(messages.general())} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                  cuéntanos qué buscas por WhatsApp
                </a>
                .
              </p>
            ) : (
              <ul className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
                {results.map((product) => (
                  <li key={product.slug}>
                    <Link href={`/joyas/${product.slug}`} onClick={close} className="group block">
                      <span className="relative block aspect-[4/5] overflow-hidden bg-champagne">
                        <Image
                          src={product.images[0].src}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 15vw, 45vw"
                          className="object-cover transition-transform duration-1000 ease-seda group-hover:scale-105"
                          style={{ objectPosition: product.images[0].focus }}
                        />
                      </span>
                      <span className="mt-3 block font-display text-xl leading-tight">{product.name}</span>
                      <span className="text-sm text-tinta-suave">{getCategory(product.category)?.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </Sheet>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { BagIcon, CloseIcon, HeartIcon, WhatsAppIcon } from "@/components/brand/icons";
import { Sheet } from "@/components/ui/sheet";
import { getProduct } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { cart, closePanel, favorites, openPanel, useFavorites, usePanel } from "@/lib/store";
import { messages, whatsappUrl } from "@/lib/whatsapp";

export function FavoritesPanel() {
  const open = usePanel() === "favoritos";
  const items = useFavorites().flatMap((slug) => getProduct(slug) ?? []);
  const close = () => closePanel("favoritos");

  return (
    <Sheet open={open} onClose={close} side="derecha" label="Tus favoritos">
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between px-6 pt-5 pb-4 sm:px-8">
          <h2 className="text-3xl">Tus favoritos</h2>
          <button type="button" onClick={close} aria-label="Cerrar favoritos" className="-mr-2.5 grid size-11 place-items-center">
            <CloseIcon className="size-6" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 pb-20 text-center">
            <HeartIcon className="w-20 text-rosa" strokeWidth={0.7} />
            <p className="mt-6 max-w-[17rem] text-lg">Toca el corazón de las joyas que te gusten y las tendrás aquí cuando vuelvas.</p>
            <Link href="/coleccion" onClick={close} className="btn btn-rosa mt-7">
              Ver la colección
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto overscroll-contain px-6 sm:px-8">
              {items.map((product) => {
                const href = `/joyas/${product.slug}`;
                const [photo] = product.images;
                return (
                  <li key={product.slug} className="flex gap-5 border-t border-tinta/10 py-5">
                    <Link
                      href={href}
                      onClick={close}
                      tabIndex={-1}
                      aria-hidden="true"
                      className="relative aspect-[4/5] w-24 shrink-0 self-start overflow-hidden bg-champagne"
                    >
                      <Image src={photo.src} alt="" fill sizes="96px" className="object-cover" style={{ objectPosition: photo.focus }} />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <Link href={href} onClick={close} className="font-display text-xl leading-tight">
                        {product.name}
                      </Link>
                      <p className="text-sm text-tinta-suave">{formatPrice(product.price)}</p>
                      <div className="mt-auto flex items-center justify-between gap-4 text-sm">
                        {product.variants || product.availability === "agotado" ? (
                          <Link href={href} onClick={close} className="flex min-h-11 items-center underline decoration-rosa underline-offset-4">
                            {product.variants ? `Elegir ${product.variants.name.toLowerCase()}` : "Ver la joya"}
                          </Link>
                        ) : (
                          <button
                            type="button"
                            className="flex min-h-11 items-center gap-2 underline decoration-rosa underline-offset-4"
                            onClick={() => {
                              cart.add(product.slug);
                              openPanel("bolsa");
                            }}
                          >
                            <BagIcon className="size-4" /> A la bolsa<span className="sr-only">: {product.name}</span>
                          </button>
                        )}
                        <button
                          type="button"
                          className="min-h-11 underline decoration-tinta/30 underline-offset-4 hover:decoration-tinta"
                          onClick={() => favorites.toggle(product.slug)}
                        >
                          Quitar<span className="sr-only"> {product.name}</span>
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="bg-rubor px-6 pt-5 pb-7 sm:px-8">
              <p className="text-[0.9375rem] leading-snug">Envíanos tu lista y te respondemos con precio y disponibilidad.</p>
              <a href={whatsappUrl(messages.favorites(items))} target="_blank" rel="noopener noreferrer" className="btn btn-tinta mt-4 w-full">
                <WhatsAppIcon className="size-5" /> Consultar por WhatsApp
              </a>
            </div>
          </>
        )}
      </div>
    </Sheet>
  );
}

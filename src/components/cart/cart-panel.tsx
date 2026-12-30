"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { CloseIcon, MinusIcon, PlusIcon, WhatsAppIcon } from "@/components/brand/icons";
import { HeartMark } from "@/components/brand/logo";
import { Sheet } from "@/components/ui/sheet";
import { formatPrice } from "@/lib/format";
import { cart, closePanel, toLines, useCart, usePanel, type CartLine } from "@/lib/store";
import { orderMessage, whatsappUrl, type OrderNotes } from "@/lib/whatsapp";

const field =
  "h-11 w-full min-w-0 border-b border-tinta/40 bg-transparent outline-none placeholder:text-tinta-suave focus:border-rosa-hondo";

export function CartPanel() {
  // Los datos viven solo mientras la página está abierta: no se guardan.
  const [notes, setNotes] = useState<OrderNotes>({ name: "", place: "", gift: false, note: "" });
  const open = usePanel() === "bolsa";
  const lines = toLines(useCart());
  const close = () => closePanel("bolsa");
  const priced = lines.filter((line) => line.product.price !== null);
  const total = priced.reduce((sum, line) => sum + (line.product.price ?? 0) * line.quantity, 0);
  const order = orderMessage(
    lines.map(({ product, variant, quantity }) => ({
      slug: product.slug,
      name: product.name,
      price: product.price,
      variant: variant ? `${product.variants?.name}: ${variant}` : undefined,
      quantity,
    })),
    notes,
  );

  return (
    <Sheet open={open} onClose={close} side="derecha" label="Tu bolsa">
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between px-6 pt-5 pb-4 sm:px-8">
          <h2 className="text-3xl">Tu bolsa</h2>
          <button type="button" onClick={close} aria-label="Cerrar la bolsa" className="-mr-2.5 grid size-11 place-items-center">
            <CloseIcon className="size-6" />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 pb-20 text-center">
            <HeartMark sparkles className="w-24 text-rosa-suave" />
            <p className="mt-6 max-w-[16rem] text-lg">Elige tus piezas y haz el pedido por WhatsApp desde aquí.</p>
            <Link href="/coleccion" onClick={close} className="btn btn-rosa mt-7">
              Ver la colección
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto overscroll-contain px-6 sm:px-8">
              <AnimatePresence initial={false}>
                {lines.map((line) => (
                  <motion.li
                    key={`${line.slug}-${line.variant ?? ""}`}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <Line line={line} onNavigate={close} />
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>

            <div className="bg-rubor px-6 pt-4 pb-7 sm:px-8">
              <details className="group/datos mb-4 border-b border-tinta/15">
                <summary className="flex min-h-11 list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                  Añadir datos al pedido (opcional)
                  <PlusIcon className="size-5 shrink-0 transition-transform duration-500 ease-seda group-open/datos:rotate-45" />
                </summary>
                <div className="grid grid-cols-2 gap-x-5 gap-y-1 pb-4">
                  <input
                    aria-label="Tu nombre"
                    placeholder="Tu nombre"
                    autoComplete="given-name"
                    maxLength={60}
                    value={notes.name}
                    onChange={(event) => setNotes({ ...notes, name: event.target.value })}
                    className={field}
                  />
                  <input
                    aria-label="Distrito o ciudad"
                    placeholder="Distrito o ciudad"
                    maxLength={60}
                    value={notes.place}
                    onChange={(event) => setNotes({ ...notes, place: event.target.value })}
                    className={field}
                  />
                  <input
                    aria-label="Nota para el pedido"
                    placeholder="Nota: medida, color, fecha…"
                    maxLength={200}
                    value={notes.note}
                    onChange={(event) => setNotes({ ...notes, note: event.target.value })}
                    className={`${field} col-span-2`}
                  />
                  <label className="col-span-2 flex min-h-11 items-center gap-3">
                    <input
                      type="checkbox"
                      checked={notes.gift}
                      onChange={(event) => setNotes({ ...notes, gift: event.target.checked })}
                      className="size-5 accent-rosa-hondo"
                    />
                    Es para regalo
                  </label>
                </div>
              </details>
              {priced.length > 0 && (
                <p className="mb-3 flex items-baseline justify-between gap-4">
                  <span>{priced.length === lines.length ? "Total" : "Subtotal de las piezas con precio"}</span>
                  <span className="font-display text-2xl">{formatPrice(total)}</span>
                </p>
              )}
              <p className="text-[0.9375rem] leading-snug">
                Al continuar se abre WhatsApp con tu pedido ya escrito. Ahí confirmamos disponibilidad, precio y entrega.
              </p>
              <a href={whatsappUrl(order)} target="_blank" rel="noopener noreferrer" className="btn btn-tinta mt-5 w-full">
                <WhatsAppIcon className="size-5" /> Hacer el pedido por WhatsApp
              </a>
            </div>
          </>
        )}
      </div>
    </Sheet>
  );
}

const step = "grid size-11 place-items-center transition-colors duration-300 hover:text-rosa-hondo";

function Line({ line, onNavigate }: { line: CartLine; onNavigate: () => void }) {
  const { product, variant, quantity } = line;
  const set = (value: number) => cart.setQuantity(product.slug, variant, value);
  const href = `/joyas/${product.slug}`;
  return (
    <div className="flex gap-5 border-t border-tinta/10 py-5">
      <Link
        href={href}
        onClick={onNavigate}
        tabIndex={-1}
        aria-hidden="true"
        className="relative aspect-[4/5] w-24 shrink-0 self-start overflow-hidden bg-champagne"
      >
        <Image
          src={product.images[0].src}
          alt=""
          fill
          sizes="96px"
          className="object-cover"
          style={{ objectPosition: product.images[0].focus }}
        />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <Link href={href} onClick={onNavigate} className="font-display text-xl leading-tight">
          {product.name}
        </Link>
        {variant && (
          <p className="text-sm text-tinta-suave">
            {product.variants?.name}: {variant}
          </p>
        )}
        <p className="text-sm text-tinta-suave">{formatPrice(product.price)}</p>
        <div className="mt-auto -ml-3.5 flex items-center">
          <button
            type="button"
            className={step}
            aria-label={quantity === 1 ? `Quitar ${product.name} de la bolsa` : `Una unidad menos de ${product.name}`}
            onClick={() => set(quantity - 1)}
          >
            <MinusIcon className="size-4" />
          </button>
          <span className="w-6 text-center tabular-nums" aria-live="polite">
            {quantity}
          </span>
          <button type="button" className={step} aria-label={`Una unidad más de ${product.name}`} onClick={() => set(quantity + 1)}>
            <PlusIcon className="size-4" />
          </button>
          <button
            type="button"
            className="ml-auto min-h-11 text-sm underline decoration-tinta/30 underline-offset-4 hover:decoration-tinta"
            onClick={() => set(0)}
          >
            Quitar<span className="sr-only"> {product.name}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

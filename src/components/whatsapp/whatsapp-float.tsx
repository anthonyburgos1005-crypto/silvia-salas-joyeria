"use client";

import { useEffect, useRef, useState } from "react";
import { usePath } from "@/lib/use-path";
import { AnimatePresence, motion } from "motion/react";
import { CloseIcon, WhatsAppIcon } from "@/components/brand/icons";
import { getProduct } from "@/data/products";
import { messages, whatsappUrl } from "@/lib/whatsapp";

/** Botón flotante con cuatro consultas. En la ficha de una joya, ya la menciona. */
export function WhatsAppFloat() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const pathname = usePath();
  const product = pathname.startsWith("/joyas/") ? getProduct(pathname.split("/")[2]) : undefined;

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const options = [
    {
      label: product ? `Consultar sobre ${product.name}` : "Consultar sobre un producto",
      text: messages.product(product?.name, product?.slug),
    },
    { label: "Solicitar información", text: messages.general() },
    { label: "Consultar disponibilidad", text: messages.availability(product?.name, product?.slug) },
    { label: "Realizar un pedido", text: messages.order(product?.name, product?.slug) },
  ];

  return (
    <div ref={root} className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 sm:right-7 sm:bottom-7">
      <AnimatePresence>
        {open && (
          <motion.div
            id="whatsapp-opciones"
            initial={{ opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 bottom-full mb-3 w-[min(19rem,calc(100vw-2rem))] origin-bottom-right bg-white p-6 pb-4 shadow-[0_18px_50px_-18px_rgb(58_33_41/0.35)]"
          >
            <p className="font-script text-[2.6rem] leading-none text-rosa-hondo">¡Hola!</p>
            <p className="mt-2 text-[0.9375rem]">¿En qué podemos ayudarte?</p>
            <ul className="mt-3">
              {options.map((option) => (
                <li key={option.label} className="border-t border-tinta/10">
                  <a
                    href={whatsappUrl(option.text)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    className="flex min-h-12 items-center py-2 leading-snug transition-[padding,color] duration-400 ease-seda hover:pl-2 hover:text-rosa-hondo"
                  >
                    {option.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-label={open ? "Cerrar opciones de WhatsApp" : "Abrir opciones de WhatsApp"}
        onClick={() => setOpen((value) => !value)}
        className="ml-auto grid size-[3.25rem] place-items-center rounded-full bg-white text-rosa-hondo shadow-[0_6px_24px_-8px_rgb(58_33_41/0.4)] transition-colors duration-500 hover:bg-rubor"
      >
        {open ? <CloseIcon className="size-5" /> : <WhatsAppIcon className="size-6" />}
      </button>
    </div>
  );
}

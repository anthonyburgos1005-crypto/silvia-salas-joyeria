"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { usePath } from "@/lib/use-path";
import { HeartMark, Logo } from "@/components/brand/logo";
import { CloseIcon, HeartIcon, InstagramIcon, WhatsAppIcon } from "@/components/brand/icons";
import { Sheet } from "@/components/ui/sheet";
import { categories } from "@/data/categories";
import { cierres } from "@/data/pulseras";
import { site } from "@/data/site";
import { closePanel, openPanel, useFavorites, usePanel } from "@/lib/store";
import { messages, whatsappUrl } from "@/lib/whatsapp";

const links = [
  { href: "/", label: "Inicio", nested: false },
  { href: "/coleccion", label: "Colección", nested: false },
  ...categories.flatMap((c) => [
    { href: `/coleccion/${c.slug}`, label: c.name, nested: true },
    ...(c.slug === "collares" ? [{ href: "/coleccion/collares#gargantillas", label: "Gargantillas", nested: true }] : []),
    ...(c.slug === "pulseras"
      ? cierres.map((x) => ({ href: `/coleccion/pulseras/${x.slug}`, label: x.title, nested: true }))
      : []),
  ]),
  { href: "/nosotros", label: "Nosotros", nested: false },
  { href: "/contacto", label: "Contacto", nested: false },
];

const external = { target: "_blank", rel: "noopener noreferrer" };
const order = (i: number) => ({ "--i": i }) as CSSProperties;

export function MobileMenu() {
  const open = usePanel() === "menu";
  const pathname = usePath();
  const saved = useFavorites().length;
  const close = () => closePanel("menu");

  return (
    <Sheet open={open} onClose={close} side="izquierda" label="Menú">
      <div className="relative flex min-h-full flex-col overflow-hidden bg-rubor px-7 pt-5 pb-8">
        <HeartMark className="pointer-events-none absolute -right-28 bottom-16 w-80 text-rosa-suave/45" />
        <div className="flex items-center justify-between">
          <Logo className="w-32 text-rosa-hondo" />
          <button type="button" onClick={close} aria-label="Cerrar menú" className="-mr-2.5 grid size-11 place-items-center">
            <CloseIcon className="size-6" />
          </button>
        </div>
        <nav aria-label="Menú móvil" className="relative mt-8 flex-1">
          <ul>
            {links.map((item, i) => (
              <li key={item.href} className="escalona" style={order(i)}>
                <Link
                  href={item.href}
                  onClick={close}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={`block py-2 aria-[current=page]:text-rosa-hondo ${
                    item.nested ? "pl-5 text-lg" : "font-display text-[2rem] leading-tight"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="escalona relative mt-8 flex flex-wrap gap-x-7 gap-y-1" style={order(links.length)}>
          <button type="button" onClick={() => openPanel("favoritos")} className="flex min-h-11 items-center gap-2">
            <HeartIcon className={`size-5 ${saved > 0 ? "fill-current text-rosa-hondo" : ""}`} /> Favoritos{saved > 0 && ` (${saved})`}
          </button>
          <a href={whatsappUrl(messages.general())} {...external} className="flex min-h-11 items-center gap-2">
            <WhatsAppIcon className="size-5" /> WhatsApp
          </a>
          <a href={site.instagram.url} {...external} className="flex min-h-11 items-center gap-2">
            <InstagramIcon className="size-5" /> Instagram
          </a>
        </div>
      </div>
    </Sheet>
  );
}

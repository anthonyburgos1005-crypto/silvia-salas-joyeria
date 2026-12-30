"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePath } from "@/lib/use-path";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { HeartMark, Logo } from "@/components/brand/logo";
import { BagIcon, HeartIcon, MenuIcon, SearchIcon } from "@/components/brand/icons";
import { categories } from "@/data/categories";
import { navLeft, navRight, type NavItem } from "@/data/nav";
import { openPanel, useCart, useFavorites } from "@/lib/store";

const SEDA = [0.22, 1, 0.36, 1] as const;
const iconButton = "relative grid size-11 place-items-center transition-opacity duration-300 hover:opacity-60";

export function Header() {
  const pathname = usePath();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [megaPath, setMegaPath] = useState<string | null>(null);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 40));

  // El menú desplegado pertenece a la página en la que se abrió: al navegar se cierra.
  const mega = megaPath === pathname;
  const solid = scrolled || mega || pathname !== "/";
  const open = () => setMegaPath(pathname);
  const close = () => setMegaPath(null);

  const link = ({ href, label }: NavItem) => {
    const current = pathname === href || (href.startsWith("/coleccion/") && pathname.startsWith(`${href}/`));
    return (
      <Link
        key={href}
        href={href}
        aria-current={current ? "page" : undefined}
        onMouseEnter={href === "/coleccion" ? open : close}
        className="group/nav relative py-3 text-[0.9375rem] whitespace-nowrap"
      >
        {label}
        <span
          className={`absolute inset-x-0 bottom-2.5 h-px origin-left bg-current transition-transform duration-500 ease-seda group-hover/nav:scale-x-100 ${current ? "scale-x-100" : "scale-x-0"}`}
        />
      </Link>
    );
  };

  const surface = mega
    ? "bg-white text-tinta"
    : solid
      ? "bg-white/75 text-tinta shadow-[0_1px_0_rgb(58_33_41/0.07)] backdrop-blur-xl"
      : "bg-transparent text-white";

  return (
    <header
      onMouseLeave={close}
      onKeyDown={(event) => event.key === "Escape" && close()}
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,color,box-shadow] duration-700 ease-seda ${surface}`}
    >
      <div
        className={`contenedor grid grid-cols-[1fr_auto_1fr] items-center transition-[height] duration-700 ease-seda ${
          scrolled ? "h-[4.25rem]" : "h-[5.25rem] lg:h-24"
        }`}
      >
        <nav aria-label="Principal" className="hidden items-center gap-5 xl:flex 2xl:gap-8">
          {navLeft.map(link)}
          <button
            type="button"
            className="sr-only focus:not-sr-only focus:p-2"
            aria-expanded={mega}
            onClick={() => (mega ? close() : open())}
          >
            Ver categorías
          </button>
        </nav>
        <div className="-ml-2.5 flex items-center xl:hidden">
          <button type="button" className={iconButton} aria-label="Abrir menú" onClick={() => openPanel("menu")}>
            <MenuIcon className="size-6" />
          </button>
        </div>

        <Link href="/" aria-label="Silvia Salas Joyería, inicio" onMouseEnter={close}>
          <Logo
            className={`transition-[width] duration-700 ease-seda ${scrolled ? "w-32 lg:w-36" : "w-36 lg:w-48"}`}
          />
        </Link>

        <div className="-mr-2.5 flex items-center justify-end gap-5 2xl:gap-8" onMouseEnter={close}>
          <nav aria-label="Más secciones" className="hidden items-center gap-5 xl:flex 2xl:gap-8">
            {navRight.map(link)}
          </nav>
          <div className="flex items-center">
            <button type="button" className={iconButton} aria-label="Buscar joyas" onClick={() => openPanel("busqueda")}>
              <SearchIcon className="size-[1.35rem]" />
            </button>
            <FavoritesButton />
            <BagButton />
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mega && (
          <motion.div
            key="mega"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.6, ease: SEDA }}
            className="absolute inset-x-0 top-full hidden bg-white xl:block"
          >
            <ul className="contenedor grid grid-cols-8 gap-5 pt-4 pb-12">
              {categories.map((category, i) => (
                <motion.li
                  key={category.slug}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.08 + i * 0.045, ease: SEDA }}
                >
                  <Link href={`/coleccion/${category.slug}`} className="group block">
                    <span className="relative block aspect-[3/4] overflow-hidden">
                      {category.image ? (
                        <Image
                          src={category.image}
                          alt=""
                          fill
                          sizes="12vw"
                          className="object-cover transition-transform duration-[1.4s] ease-seda group-hover:scale-105"
                          style={{ objectPosition: category.focus }}
                        />
                      ) : (
                        <span className="absolute inset-0 grid place-items-center bg-rubor">
                          <HeartMark className="w-1/2 text-rosa" />
                        </span>
                      )}
                    </span>
                    <span className="mt-4 block font-display text-xl leading-tight">{category.name}</span>
                  </Link>
                  {category.types.length > 0 && (
                    <ul className="mt-2 text-[0.9375rem]">
                      {category.types.map((t) => (
                        <li key={t.slug}>
                          <Link
                            href={`/coleccion/${category.slug}/${t.slug}`}
                            onClick={close}
                            className="block py-1 text-tinta-suave hover:text-tinta hover:underline hover:decoration-rosa hover:underline-offset-4"
                          >
                            {t.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function FavoritesButton() {
  const count = useFavorites().length;
  return (
    <button
      type="button"
      className="relative hidden size-11 place-items-center transition-opacity duration-300 hover:opacity-60 sm:grid"
      aria-label={count === 0 ? "Abrir favoritos" : `Abrir favoritos, ${count} ${count === 1 ? "pieza" : "piezas"}`}
      onClick={() => openPanel("favoritos")}
    >
      <HeartIcon className={`size-[1.35rem] ${count > 0 ? "fill-current" : ""}`} />
    </button>
  );
}

function BagButton() {
  const count = useCart().reduce((sum, item) => sum + item.quantity, 0);
  const label = count === 0 ? "vacía" : `${count} ${count === 1 ? "pieza" : "piezas"}`;
  return (
    <button type="button" data-bolsa className={iconButton} aria-label={`Abrir la bolsa, ${label}`} onClick={() => openPanel("bolsa")}>
      <BagIcon className="size-[1.4rem]" />
      {count > 0 && (
        <motion.span
          key={count}
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: SEDA }}
          className="absolute top-1 right-0.5 grid size-[1.15rem] place-items-center rounded-full bg-rosa text-[0.6875rem] leading-none font-semibold text-tinta"
        >
          {count}
        </motion.span>
      )}
    </button>
  );
}

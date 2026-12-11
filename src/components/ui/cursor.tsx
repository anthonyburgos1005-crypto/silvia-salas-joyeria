"use client";

import { useEffect, useRef } from "react";
import { animate, motion, useMotionValue, useSpring } from "motion/react";
import { Sparkle } from "@/components/brand/logo";

const spring = { stiffness: 260, damping: 28, mass: 0.6 };

/**
 * Destello del logotipo que acompaña al cursor en escritorio. El puntero del
 * sistema se mantiene. Sobre una joya ([data-cursor]) crece y muestra su texto.
 */
export function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);
  const opacity = useMotionValue(0);
  const root = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    let visible = false;
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      x.set(event.clientX);
      y.set(event.clientY);
      if (!visible) {
        visible = true;
        sx.jump(event.clientX);
        sy.jump(event.clientY);
        animate(opacity, 1, { duration: 0.4 });
      }
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-cursor]") : null;
      const text = target?.dataset.cursor ?? "";
      if (label.current && text) label.current.textContent = text;
      root.current?.toggleAttribute("data-activo", text !== "");
    };
    const leave = () => {
      visible = false;
      animate(opacity, 0, { duration: 0.3 });
    };
    const page = document.documentElement;
    window.addEventListener("pointermove", move, { passive: true });
    page.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      page.removeEventListener("pointerleave", leave);
    };
  }, [x, y, sx, sy, opacity]);

  return (
    <motion.div
      ref={root}
      aria-hidden="true"
      style={{ x: sx, y: sy, opacity }}
      className="group/cursor pointer-events-none fixed top-0 left-0 z-50 hidden lg:block"
    >
      <Sparkle className="absolute top-3 left-3 size-3.5 text-rosa transition-[opacity,scale] duration-500 ease-seda group-data-activo/cursor:scale-0 group-data-activo/cursor:opacity-0" />
      <span
        ref={label}
        className="absolute grid size-[4.5rem] -translate-1/2 scale-0 place-items-center rounded-full bg-white/85 text-sm text-tinta opacity-0 backdrop-blur-sm transition-[opacity,scale] duration-500 ease-seda group-data-activo/cursor:scale-100 group-data-activo/cursor:opacity-100"
      />
    </motion.div>
  );
}

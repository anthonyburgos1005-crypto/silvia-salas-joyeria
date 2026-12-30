"use client";

import { useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { ChevronIcon } from "@/components/brand/icons";

/** Aparece en páginas largas, a la izquierda para no tapar WhatsApp. */
export function BackToTop() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > 1800));

  return (
    <button
      type="button"
      aria-label="Volver arriba"
      inert={!visible}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-4 z-30 grid size-[3.25rem] place-items-center rounded-full bg-white text-rosa-hondo shadow-[0_6px_24px_-8px_rgb(58_33_41/0.4)] transition-[opacity,translate,background-color] duration-500 ease-seda hover:bg-rubor sm:bottom-7 sm:left-7 ${
        visible ? "" : "translate-y-4 opacity-0"
      }`}
    >
      <ChevronIcon className="size-5 rotate-180" />
    </button>
  );
}

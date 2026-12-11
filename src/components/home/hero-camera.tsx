"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";

/** Parallax del hero: cede con el scroll y responde apenas al cursor. */
export function HeroCamera({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["0%", "18%"]);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const x = useSpring(px, { stiffness: 40, damping: 18 });
  const rise = useSpring(py, { stiffness: 40, damping: 18 });

  useEffect(() => {
    if (reduced || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const move = (event: PointerEvent) => {
      px.set((0.5 - event.clientX / window.innerWidth) * 22);
      py.set((0.5 - event.clientY / window.innerHeight) * 14);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [px, py, reduced]);

  return (
    <motion.div ref={ref} style={{ y }} className="absolute inset-0">
      <motion.div style={{ x, y: rise }} className="absolute -inset-4">
        {children}
      </motion.div>
    </motion.div>
  );
}

"use client";

import type { ReactNode } from "react";
import { motion, type Variants } from "motion/react";

const SEDA = [0.22, 1, 0.36, 1] as const;
const viewport = { once: true, margin: "0px 0px -12% 0px" } as const;

/** Titular cuyas líneas suben desde su línea base al entrar en pantalla. */
export function Headline({
  lines,
  as = "h2",
  className,
  id,
}: {
  lines: string[];
  as?: "h1" | "h2" | "p";
  className?: string;
  id?: string;
}) {
  const Tag = motion[as];
  return (
    <Tag
      id={id}
      className={className}
      initial="oculto"
      whileInView="visible"
      viewport={viewport}
      transition={{ staggerChildren: 0.1 }}
    >
      {lines.map((line, i) => (
        <span key={line} className="-mt-[0.14em] -mb-[0.2em] block overflow-hidden pt-[0.14em] pb-[0.2em]">
          <motion.span
            data-revela
            className="block"
            variants={{ oculto: { y: "135%" }, visible: { y: "0%" } }}
            transition={{ duration: 1.15, ease: SEDA }}
          >
            {line}
            {i < lines.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

const telon: Variants = {
  oculto: { clipPath: "inset(0% 0% 100% 0%)" },
  visible: { clipPath: "inset(0% 0% 0% 0%)" },
};
const zoom: Variants = { oculto: { scale: 1.18 }, visible: { scale: 1 } };

/** Máscara que descubre una fotografía mientras esta se asienta. */
export function Unveil({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div className={className} initial="oculto" whileInView="visible" viewport={viewport}>
      <motion.div
        data-revela
        className="relative h-full w-full overflow-hidden"
        variants={telon}
        transition={{ duration: 1.3, ease: SEDA, delay }}
      >
        <motion.div
          data-revela
          className="relative h-full w-full"
          variants={zoom}
          transition={{ duration: 1.7, ease: SEDA, delay }}
        >
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

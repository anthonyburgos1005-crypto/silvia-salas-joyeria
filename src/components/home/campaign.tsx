"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import photo from "@/assets/photos/perfil.jpg";
import { HEART_FACETS } from "@/components/brand/logo-paths";

// Centro del zoom: la mesa de la gema, dentro de la faceta principal.
const FOCUS = { x: 294, y: 265 };
const HEART_WIDTH = 502;

// Los trazados separados en letras y números, para escalarlos sin reinterpretarlos en cada fotograma.
const tokens = HEART_FACETS.join("").match(/[A-Z]|-?\d*\.?\d+/g) ?? [];

function heartAt(scale: number, cx: number, cy: number) {
  let out = "";
  let isX = true;
  for (const token of tokens) {
    const n = Number(token);
    if (Number.isNaN(n)) {
      out += token;
      isX = true;
    } else {
      out += `${(isX ? cx + (n - FOCUS.x) * scale : cy + (n - FOCUS.y) * scale).toFixed(1)} `;
      isX = !isX;
    }
  }
  return `path("${out}")`;
}

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/**
 * Campaña: la fotografía se ve a través de las facetas del corazón del
 * logotipo y, al avanzar el scroll, la gema se abre hasta llenar la pantalla.
 */
export function Campaign() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const lens = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });

  // Al principio la perla queda centrada dentro del corazón.
  const photoScale = useTransform(scrollYProgress, [0, 0.8], [1.1, 1]);
  const photoX = useTransform(scrollYProgress, [0, 0.32], ["12%", "0%"]);
  const photoY = useTransform(scrollYProgress, [0, 0.32], ["6%", "0%"]);
  const firstOpacity = useTransform(scrollYProgress, [0.08, 0.3], [1, 0]);
  const left = useTransform(scrollYProgress, [0, 0.35], ["0%", "-14%"]);
  const right = useTransform(scrollYProgress, [0, 0.35], ["0%", "14%"]);
  const lastOpacity = useTransform(scrollYProgress, [0.66, 0.82], [0, 1]);
  const lastY = useTransform(scrollYProgress, [0.66, 0.88], ["40%", "0%"]);

  useEffect(() => {
    const el = lens.current;
    const box = stage.current;
    if (!el || !box) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.clipPath = "none";
      return;
    }
    let w = box.clientWidth;
    let h = box.clientHeight;
    const draw = (progress: number) => {
      const t = clamp(progress / 0.68);
      if (t >= 1) {
        el.style.clipPath = "none";
        return;
      }
      const from = Math.min(w * 0.74, h * 0.62, 560) / HEART_WIDTH;
      // Escala a la que la faceta principal cubre toda la pantalla.
      const to = Math.max((w / 2 + (h / 2) * 1.035) / 105, h / 2 / 68);
      const eased = t * t * (3 - 2 * t);
      el.style.clipPath = heartAt(from * (to / from) ** eased, w / 2, h / 2 + h * 0.02);
    };
    const measure = new ResizeObserver(() => {
      w = box.clientWidth;
      h = box.clientHeight;
      draw(scrollYProgress.get());
    });
    measure.observe(box);
    const stop = scrollYProgress.on("change", draw);
    return () => {
      measure.disconnect();
      stop();
    };
  }, [scrollYProgress]);

  return (
    <section ref={section} className="relative h-[290vh] motion-reduce:h-svh" aria-labelledby="titulo-campana">
      <div ref={stage} className="sticky top-0 h-svh overflow-hidden bg-marfil">
        <h2 id="titulo-campana">
          <motion.span
            style={{ opacity: firstOpacity }}
            className="titular-xl absolute inset-0 flex flex-col items-center justify-between py-[14svh] text-center motion-reduce:hidden lg:flex-row lg:px-[5vw] lg:py-0"
          >
            <motion.span style={{ x: left }} className="lg:text-left">
              NO ES <br className="max-lg:hidden" />
              SOLO
            </motion.span>{" "}
            <motion.span style={{ x: right }} className="lg:text-right">
              UNA <br className="max-lg:hidden" />
              JOYA.
            </motion.span>
          </motion.span>{" "}
          <span ref={lens} className="absolute inset-0 block [clip-path:inset(50%)]">
            <motion.span style={{ scale: photoScale, x: photoX, y: photoY }} className="absolute inset-0 block">
              <Image
                src={photo}
                alt="Perfil de una mujer con el pelo recogido y un arete de perla engastada en tono dorado"
                fill
                sizes="(min-aspect-ratio: 2/3) 100vw, 67vh"
                quality={85}
                className="object-cover object-[35%_34%]"
              />
            </motion.span>
            <motion.span
              style={{ opacity: lastOpacity }}
              className="absolute inset-0 bg-[linear-gradient(to_top,rgb(42_20_20/0.72),transparent_55%)]"
            />
            <motion.span
              style={{ opacity: lastOpacity, y: lastY }}
              className="titular-xl contenedor absolute inset-x-0 bottom-[9svh] block text-white lg:text-[clamp(5rem,10vw,11rem)]"
            >
              ES PARTE DE TI.
            </motion.span>
          </span>
        </h2>
      </div>
    </section>
  );
}

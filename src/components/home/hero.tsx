import type { CSSProperties } from "react";
import { getImageProps } from "next/image";
import Link from "next/link";
import horizontal from "@/assets/photos/hero.jpg";
import vertical from "@/assets/photos/luz-collar.jpg";
import { JoyeriaText, Sparkle, Wordmark } from "@/components/brand/logo";
import { HeroCamera } from "./hero-camera";

const i = (n: number) => ({ "--i": n }) as CSSProperties;

export function Hero() {
  const common = { alt: "Mujer con camisa blanca, luciendo collar, aretes y anillo en tono dorado bajo una luz cálida", sizes: "100vw", quality: 85 };
  const { props: wide } = getImageProps({ ...common, src: horizontal });
  const { props: tall } = getImageProps({ ...common, src: vertical, fetchPriority: "high", loading: "eager" });

  return (
    <>
      <div className="telon" aria-hidden="true">
        <div className="flex w-[min(78vw,44rem)] flex-col items-center">
          <div className="w-full overflow-hidden">
            <Wordmark animated className="w-full" />
          </div>
          <JoyeriaText className="joyeria mt-[5%] w-[34%]" />
        </div>
      </div>

      <section className="relative h-[86svh] min-h-[34rem] overflow-hidden bg-tinta text-white">
        <HeroCamera>
          <div className="hero-foto h-full w-full">
            <picture>
              <source media="(min-aspect-ratio: 1/1)" srcSet={wide.srcSet} sizes="100vw" />
              {/* getImageProps ya entrega las versiones optimizadas */}
              <img
                {...tall}
                alt={common.alt}
                className="hero-camara h-full w-full object-cover object-[45%_50%] [@media(min-aspect-ratio:1/1)]:object-[50%_60%]"
              />
            </picture>
          </div>
        </HeroCamera>
        {/* Luz: oscurece la base para el texto y la parte alta para el menú */}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgb(42_20_20/0.8)_0%,rgb(42_20_20/0.34)_36%,transparent_66%),linear-gradient(to_right,rgb(42_20_20/0.6)_0%,transparent_46%),linear-gradient(to_bottom,rgb(42_20_20/0.55)_0%,transparent_24%)]" />

        <div className="contenedor relative flex h-full items-end justify-between gap-10 pb-[max(2.5rem,6vh)]">
          <div>
            <h1 className="titular-hero">
              <span className="hero-linea">
                <span style={i(0)}>LA BELLEZA </span>
              </span>
              <span className="hero-linea">
                <span style={i(1)}>ESTÁ EN LOS </span>
              </span>
              <span className="hero-linea">
                <span style={i(2)}>DETALLES.</span>
              </span>
            </h1>
            <p className="hero-aparece mt-5 max-w-md text-lg leading-relaxed lg:text-xl">
              Joyas que iluminan tu esencia y convierten cada momento en algo especial.
            </p>
            <div className="hero-aparece mt-8 flex flex-wrap items-center gap-x-8 gap-y-3" style={i(1)}>
              <Link href="/coleccion" className="btn btn-rosa">
                DESCUBRIR COLECCIÓN
              </Link>
              <a href="#joyas" className="enlace text-sm font-medium tracking-[0.06em]">
                EXPLORAR JOYAS
              </a>
            </div>
          </div>
          <a
            href="#joyas"
            aria-label="Bajar para descubrir las joyas"
            className="hero-aparece mr-20 hidden p-4 md:block"
            style={i(2)}
          >
            <span className="hilo block">
              <Sparkle className="size-3" />
            </span>
          </a>
        </div>
      </section>
    </>
  );
}

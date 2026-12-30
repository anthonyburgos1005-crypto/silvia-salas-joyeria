import Image from "next/image";
import Link from "next/link";
import { Headline } from "@/components/ui/reveal";
import { categories, type GemCut } from "@/data/categories";

/**
 * Cada categoría se ve a través de una talla de gema.
 * `outline` recorta la foto (0–1); `facets` son las aristas que se dibujan al pasar el cursor (0–100).
 */
const cuts: Record<GemCut, { outline: string; facets: string; size: string }> = {
  pera: {
    outline: "M.5 0C.61 .2 .95 .42 .95 .68C.95 .87 .75 1 .5 1S.05 .87 .05 .68C.05 .42 .39 .2 .5 0Z",
    facets: "M50 24L73 50L78 70L66 86L50 91L34 86L22 70L27 50ZM50 0V24M73 50L87 48M78 70L95 70M66 86L76 95M50 91V100M34 86L24 95M22 70L5 70M27 50L13 48",
    size: "aspect-[3/4] h-48 max-sm:h-40 lg:h-auto lg:w-[14vw]",
  },
  marquesa: {
    outline: "M.5 0C.8 .2 .96 .36 .96 .5S.8 .8 .5 1C.2 .8 .04 .64 .04 .5S.2 .2 .5 0Z",
    facets: "M50 22L74 38L78 50L74 62L50 78L26 62L22 50L26 38ZM50 0V22M74 38L88 31M78 50L96 50M74 62L88 69M50 78V100M26 62L12 69M22 50L4 50M26 38L12 31",
    size: "aspect-[5/9] h-48 max-sm:h-40 lg:h-auto lg:w-[10.5vw]",
  },
  oval: {
    outline: "M.5 0C.78 0 1 .22 1 .5S.78 1 .5 1S0 .78 0 .5S.22 0 .5 0Z",
    facets: "M36 22H64L80 38V62L64 78H36L20 62V38ZM36 22L30 5M64 22L70 5M80 38L96 30M80 62L96 70M64 78L70 95M36 78L30 95M20 62L4 70M20 38L4 30",
    size: "aspect-[4/3] h-48 max-sm:h-[7.5rem] lg:h-auto lg:w-[18vw]",
  },
  brillante: {
    outline: "M.5 0C.776 0 1 .224 1 .5S.776 1 .5 1S0 .776 0 .5S.224 0 .5 0Z",
    facets: "M50 20L71 29L80 50L71 71L50 80L29 71L20 50L29 29ZM50 20L34 3M50 20L66 3M71 29L66 3M71 29L97 34M80 50L97 34M80 50L97 66M71 71L97 66M71 71L66 97M50 80L66 97M50 80L34 97M29 71L34 97M29 71L3 66M20 50L3 66M20 50L3 34M29 29L3 34M29 29L34 3",
    size: "aspect-square h-48 max-sm:h-36 lg:h-auto lg:w-[14vw]",
  },
  esmeralda: {
    outline: "M.2 0H.8L1 .15V.85L.8 1H.2L0 .85V.15Z",
    facets: "M28 14H72L84 24V76L72 86H28L16 76V24ZM38 28H62L68 34V66L62 72H38L32 66V34ZM20 0L38 28M80 0L62 28M100 15L68 34M100 85L68 66M80 100L62 72M20 100L38 72M0 85L32 66M0 15L32 34",
    size: "aspect-[3/4] h-48 max-sm:h-40 lg:h-auto lg:w-[12.5vw]",
  },
  corazon: {
    outline: "M.5 .17L.39 .06C.28 -.04 .13 .01 .06 .12C-.04 .27 0 .43 .12 .54L.5 1L.88 .54C1 .43 1.04 .27 .94 .12C.87 .01 .72 -.04 .61 .06Z",
    facets: "M50 36L33 20L21 23V45L50 80L79 45V23L67 20ZM50 17V36M33 20L34 2M21 23L6 12M21 45L10 53M50 80V100M79 45L90 53M79 23L94 12M67 20L66 2",
    size: "aspect-[6/5] h-48 max-sm:h-[8.25rem] lg:h-auto lg:w-[16vw]",
  },
};

export function GemCuts() {
  return (
    <section className="bg-white py-28 lg:py-44" aria-labelledby="titulo-categorias">
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          {Object.entries(cuts).map(([name, { outline }]) => (
            <clipPath key={name} id={`talla-${name}`} clipPathUnits="objectBoundingBox">
              <path d={outline} />
            </clipPath>
          ))}
        </defs>
      </svg>
      <div className="contenedor">
        <Headline id="titulo-categorias" lines={["Cada joya tiene su forma de brillar"]} className="titular-lg max-w-3xl" />
        <ul className="mt-16 grid grid-cols-2 items-end gap-x-6 gap-y-14 sm:grid-cols-3 lg:mt-24 lg:flex lg:flex-wrap lg:justify-center lg:gap-x-0 lg:gap-y-20">
          {categories.filter((category) => category.image).map((category) => {
            const cut = cuts[category.cut];
            return (
              <li key={category.slug} className="lg:w-1/4">
                <Link href={`/coleccion/${category.slug}`} className="group flex flex-col items-center text-center">
                  <span
                    className={`relative block transition-transform duration-[1.1s] ease-seda group-hover:scale-[1.05] ${cut.size}`}
                    style={{ clipPath: `url(#talla-${category.cut})` }}
                  >
                    <Image
                      src={category.image!}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 24vw, 60vw"
                      className="object-cover transition-transform duration-[1.6s] ease-seda group-hover:scale-110"
                      style={{ objectPosition: category.focus }}
                    />
                    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
                      <path d={cut.facets} pathLength={1} className="faceta" />
                    </svg>
                  </span>
                  <span className="mt-6 block max-w-[11rem] font-display text-2xl leading-tight">{category.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

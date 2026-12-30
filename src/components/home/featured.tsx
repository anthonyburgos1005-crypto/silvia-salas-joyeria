import Link from "next/link";
import { ProductCard } from "@/components/catalog/product-card";
import { Headline, Unveil } from "@/components/ui/reveal";
import { portada, type Vitrina } from "@/data/portada";
import { getProduct } from "@/data/products";

const HALF = "(min-width: 1024px) 48vw, 92vw";
const QUARTER = "(min-width: 1024px) 23vw, 46vw";
const SLIDE = "(min-width: 1024px) 23vw, 70vw";

const grid = "grid grid-cols-2 items-start gap-x-4 gap-y-10 sm:gap-x-6";
// En el celular, una fila que se desliza: la joya se ve grande y los botones no la tapan.
const slider =
  "items-start max-lg:-mx-5 max-lg:flex max-lg:snap-x max-lg:snap-mandatory max-lg:scroll-px-5 max-lg:gap-4 max-lg:overflow-x-auto max-lg:px-5 [scrollbar-width:none] lg:grid";

function Piece({ slug, sizes, large, className }: { slug: string; sizes: string; large?: boolean; className?: string }) {
  const product = getProduct(slug);
  if (!product) throw new Error(`La portada pide una joya que no existe: ${slug}`);
  return (
    <li className={className}>
      <Unveil>
        <ProductCard product={product} sizes={sizes} large={large} />
      </Unveil>
    </li>
  );
}

/** Una pieza grande con cuatro al lado, o cuatro en fila si no hay pieza grande. */
function Showcase({ vitrina, index }: { vitrina: Vitrina; index: number }) {
  const { id, titulo, texto, grande, piezas, enlace } = vitrina;
  const side = index === 0 ? "lg:col-start-1" : "lg:col-start-3";
  return (
    <section
      id={id}
      aria-labelledby={`titulo-${id}`}
      className={`scroll-mt-16 ${index === 0 ? "pt-12 pb-24 lg:pt-16 lg:pb-36" : "py-24 lg:py-36"} ${index % 2 ? "bg-rubor" : ""}`}
    >
      <div className="contenedor">
        <div className="lg:flex lg:items-end lg:justify-between lg:gap-16">
          <Headline id={`titulo-${id}`} lines={titulo} className="titular-xl" />
          <p className="mt-6 max-w-sm text-lg lg:mb-3">{texto}</p>
        </div>
        <ul className={`mt-12 lg:mt-20 lg:grid-flow-dense lg:grid-cols-4 lg:gap-x-8 lg:gap-y-12 ${grande ? grid : slider}`}>
          {grande && <Piece slug={grande} sizes={HALF} large className={`col-span-2 lg:row-span-2 ${side}`} />}
          {piezas.map((slug) => (
            <Piece
              key={slug}
              slug={slug}
              sizes={grande ? QUARTER : SLIDE}
              className={grande ? undefined : "max-lg:w-[68vw] max-lg:max-w-80 max-lg:shrink-0 max-lg:snap-start lg:even:mt-20"}
            />
          ))}
        </ul>
        <div className="mt-14 text-center lg:mt-20">
          <Link href={enlace.href} className="btn btn-rosa">
            {enlace.label}
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Lo primero que se ve al bajar: las vitrinas de src/data/portada.ts. */
export function Featured() {
  return (
    <div id="joyas" className="scroll-mt-16">
      {portada.map((vitrina, i) => (
        <Showcase key={vitrina.id} vitrina={vitrina} index={i} />
      ))}
    </div>
  );
}

import Link from "next/link";
import { ProductCard } from "@/components/catalog/product-card";
import { Headline, Unveil } from "@/components/ui/reveal";
import { getProduct } from "@/data/products";

/** Composición de seis piezas a distinta escala y altura. */
const layout = [
  { slug: "collar-aurora", cell: "col-span-2 lg:col-span-6", aspect: "aspect-[4/5]", sizes: "(min-width: 1024px) 48vw, 92vw", large: true },
  { slug: "aretes-lia", cell: "lg:col-span-4 lg:col-start-9 lg:mt-56", aspect: "aspect-[4/5]", sizes: "(min-width: 1024px) 32vw, 46vw" },
  { slug: "set-clavel", cell: "max-lg:mt-10 lg:col-span-3 lg:col-start-2 lg:mt-10", aspect: "aspect-[3/4]", sizes: "(min-width: 1024px) 24vw, 46vw" },
  { slug: "brazalete-alba", cell: "col-span-2 lg:col-span-7 lg:col-start-6 lg:mt-32", aspect: "aspect-[4/5] lg:aspect-[5/4]", sizes: "(min-width: 1024px) 56vw, 92vw", large: true },
  { slug: "anillo-enlace", cell: "lg:col-span-4 lg:col-start-1", aspect: "aspect-[4/5]", sizes: "(min-width: 1024px) 32vw, 46vw" },
  { slug: "set-seda", cell: "max-lg:mt-10 lg:col-span-5 lg:col-start-7 lg:mt-36", aspect: "aspect-[4/5]", sizes: "(min-width: 1024px) 40vw, 46vw" },
];

export function Featured() {
  return (
    <section id="joyas" className="scroll-mt-16 py-28 lg:py-44" aria-labelledby="titulo-joyas">
      <div className="contenedor">
        <div className="lg:flex lg:items-end lg:justify-between lg:gap-16">
          <Headline id="titulo-joyas" lines={["PIEZAS QUE", "CUENTAN HISTORIAS."]} className="titular-xl" />
          <p className="mt-6 max-w-sm text-lg lg:mb-3">
            Descubre nuestra selección de joyas diseñadas para acompañarte en cada momento.
          </p>
        </div>
        <ul className="mt-14 grid grid-cols-2 items-start gap-x-4 gap-y-12 sm:gap-x-6 lg:mt-24 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-16">
          {layout.map(({ slug, cell, ...card }) => {
            const product = getProduct(slug);
            return (
              product && (
                <li key={slug} className={cell}>
                  <Unveil>
                    <ProductCard product={product} {...card} />
                  </Unveil>
                </li>
              )
            );
          })}
        </ul>
        <div className="mt-20 text-center lg:mt-28">
          <Link href="/coleccion" className="btn btn-rosa">
            Ver toda la colección
          </Link>
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BuyBox } from "@/components/catalog/buy-box";
import { Gallery } from "@/components/catalog/gallery";
import { FavoriteToggle } from "@/components/catalog/favorite-button";
import { ProductCard } from "@/components/catalog/product-card";
import { RecentlyViewed } from "@/components/catalog/recently-viewed";
import { ShareButton } from "@/components/catalog/share-button";
import { PlusIcon } from "@/components/brand/icons";
import { JsonLd } from "@/components/ui/json-ld";
import { getCategory, getType } from "@/data/categories";
import { medidas } from "@/data/medidas";
import { getNeighbours, getProduct, getRelated, products } from "@/data/products";
import { site } from "@/data/site";
import { availabilityLabel, formatPrice } from "@/lib/format";

export const dynamicParams = false;

export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: PageProps<"/joyas/[slug]">): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) return {};
  const image = product.images[0].src;
  return {
    title: product.name,
    description: `${product.summary} ${product.description}`,
    alternates: { canonical: `${site.url}/joyas/${product.slug}` },
    openGraph: {
      title: product.name,
      description: product.summary,
      images: [{ url: image.src, width: image.width, height: image.height, alt: product.images[0].alt }],
    },
  };
}

const details = [
  {
    title: "Cuidado de tu joya",
    text: "Póntela al final, después del perfume y las cremas. Quítatela para dormir, bañarte o hacer ejercicio. Límpiala con un paño suave y seco, y guárdala por separado para evitar roces.",
  },
  {
    title: "Cómo hacer tu pedido",
    text: "Añade la pieza a tu bolsa y envía el pedido por WhatsApp: el mensaje se escribe solo. Por ahí te confirmamos disponibilidad, precio, forma de pago y entrega antes de cerrar la compra.",
  },
];

const schemaAvailability = {
  disponible: "https://schema.org/InStock",
  agotado: "https://schema.org/OutOfStock",
  consultar: undefined,
} as const;

export default async function ProductPage({ params }: PageProps<"/joyas/[slug]">) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const category = getCategory(product.category);
  const { slug, name, images, variants, availability } = product;
  const { previous, next } = getNeighbours(product);
  const guide = medidas[product.category];
  const sections = guide ? [{ title: "Cómo saber tu medida", text: guide }, ...details] : details;
  const type = getType(category, product.type);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name,
          description: product.description,
          category: category?.name,
          image: images.map((image) => new URL(image.src.src, site.url).href),
          brand: { "@type": "Brand", name: product.brand ?? "Silvia Salas" },
          ...(product.price !== null && {
            offers: {
              "@type": "Offer",
              price: product.price,
              priceCurrency: site.currency.code,
              availability: schemaAvailability[availability],
              url: `${site.url}/joyas/${slug}`,
            },
          }),
        }}
      />
      <div className="pt-[5.25rem] lg:contenedor lg:grid lg:grid-cols-12 lg:gap-x-16 lg:pt-32">
        <div className="lg:col-span-7">
          <Gallery product={{ slug, name, images }} />
        </div>
        <div className="px-[clamp(1.25rem,4vw,4rem)] pt-6 lg:col-span-5 lg:px-0 lg:pt-0">
          <div className="lg:sticky lg:top-32 lg:max-w-md">
            <nav aria-label="Ruta" className="text-[0.9375rem] text-tinta-suave">
              <Link href="/coleccion" className="hover:text-tinta">
                Colección
              </Link>
              <span aria-hidden="true"> / </span>
              <Link href={`/coleccion/${product.category}`} className="hover:text-tinta">
                {category?.name}
              </Link>
              {type && type.title !== category?.name && (
                <>
                  <span aria-hidden="true"> / </span>
                  <Link href={`/coleccion/${product.category}/${type.slug}`} className="hover:text-tinta">
                    {type.title}
                  </Link>
                </>
              )}
            </nav>
            <h1 className="titular-lg mt-4">{name}</h1>
            <p className="mt-4 text-xl">{formatPrice(product.price)}</p>
            <p className="mt-1 flex items-center gap-2 text-[0.9375rem] text-tinta-suave">
              <span
                aria-hidden="true"
                className={`size-1.5 rotate-45 ${availability === "agotado" ? "bg-tinta/40" : "bg-oro"}`}
              />
              {availabilityLabel[availability]}
            </p>
            <p className="mt-1 text-[0.9375rem] text-tinta-suave">Código {product.code}</p>
            <p className="my-8 text-lg">{product.description}</p>
            <BuyBox product={{ slug, name, variants, availability }} />
            <div className="mt-4 flex flex-wrap gap-x-8">
              <FavoriteToggle product={{ slug, name }} />
              <ShareButton name={name} />
            </div>
            <div className="mt-10 border-b border-tinta/15">
              {sections.map(({ title, text }) => (
                <details key={title} className="group/detalle border-t border-tinta/15" name="detalles">
                  <summary className="flex min-h-14 list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                    {title}
                    <PlusIcon className="size-5 shrink-0 transition-transform duration-500 ease-seda group-open/detalle:rotate-45" />
                  </summary>
                  <p className="pb-6 text-tinta-suave">{text}</p>
                </details>
              ))}
            </div>
            <nav aria-label={`Más ${category?.name.toLowerCase()}`} className="mt-6 flex justify-between gap-6">
              {previous ? (
                <Link href={`/joyas/${previous.slug}`} className="min-h-11 max-w-[48%]">
                  <span className="block text-sm text-tinta-suave">Anterior</span>
                  <span className="underline decoration-rosa underline-offset-4">{previous.name}</span>
                </Link>
              ) : (
                <span />
              )}
              {next && (
                <Link href={`/joyas/${next.slug}`} className="min-h-11 max-w-[48%] text-right">
                  <span className="block text-sm text-tinta-suave">Siguiente</span>
                  <span className="underline decoration-rosa underline-offset-4">{next.name}</span>
                </Link>
              )}
            </nav>
          </div>
        </div>
      </div>
      <section className="contenedor py-28 lg:py-40" aria-labelledby="relacionadas">
        <h2 id="relacionadas" className="titular-lg">
          Para llevar juntas
        </h2>
        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-3 lg:gap-x-10">
          {getRelated(product).map((item, i) => (
            <li key={item.slug} className={i === 2 ? "max-lg:hidden" : ""}>
              <ProductCard product={item} sizes="(min-width: 1024px) 30vw, 48vw" />
            </li>
          ))}
        </ul>
      </section>
      <RecentlyViewed slug={slug} />
    </>
  );
}

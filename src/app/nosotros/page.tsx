import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import hombro from "@/assets/photos/luz-hombro.jpg";
import manos from "@/assets/photos/manos.jpg";
import retrato from "@/assets/photos/retrato.jpg";
import { HeartMark } from "@/components/brand/logo";
import { Trust } from "@/components/home/trust";
import { Parallax } from "@/components/ui/parallax";
import { Headline, Unveil } from "@/components/ui/reveal";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Silvia Salas Joyería celebra la feminidad, los detalles y la belleza de cada mujer con joyas seleccionadas con amor y dedicación.",
  alternates: { canonical: `${site.url}/nosotros` },
};

export default function AboutPage() {
  return (
    <>
      <section className="contenedor grid items-end gap-x-12 gap-y-12 pt-36 pb-24 lg:grid-cols-12 lg:pt-44 lg:pb-40">
        <div className="lg:col-span-7 lg:pb-16">
          <Headline as="h1" lines={["EL ARTE DE BRILLAR", "CON ESENCIA PROPIA."]} className="titular-xl lg:text-[clamp(3rem,5.2vw,5.75rem)]" />
          <p className="mt-8 max-w-lg text-lg lg:text-xl">
            Hay gestos que dicen quién eres: una cadena que no te quitas, los aretes de los días importantes, el anillo que
            giras mientras piensas. Silvia Salas nace de ahí, de los detalles.
          </p>
        </div>
        <Unveil className="aspect-[4/5] lg:col-span-5">
          <Image
            src={retrato}
            alt="Mujer con vestido blanco y aretes grandes en tono dorado"
            fill
            loading="eager"
            sizes="(min-width: 1024px) 40vw, 92vw"
            className="object-cover object-[50%_30%]"
          />
        </Unveil>
      </section>

      <section className="relative overflow-hidden bg-rosa py-28 lg:py-44">
        <HeartMark className="absolute top-1/2 -left-[22%] w-[62%] -translate-y-1/2 text-white/15 max-lg:w-[120%]" />
        <div className="contenedor relative lg:pl-[38%]">
          <p className="titular-lg lg:text-[clamp(2.4rem,3.7vw,4rem)]">
            Nuestro emblema es un corazón tallado en facetas. Cada una refleja la luz a su manera, como cada mujer que lleva
            nuestras joyas.
          </p>
        </div>
      </section>

      <section className="contenedor grid gap-x-12 gap-y-16 py-28 lg:grid-cols-12 lg:py-44">
        <div className="lg:col-span-5">
          <Unveil className="aspect-[3/4]">
            <Image
              src={hombro}
              alt="Collar largo sobre la piel, con luz de ventana"
              fill
              sizes="(min-width: 1024px) 40vw, 92vw"
              className="object-cover"
            />
          </Unveil>
        </div>
        <div className="lg:col-span-6 lg:col-start-7 lg:pt-28">
          <h2 className="titular-lg">Elegidas con amor y dedicación</h2>
          <p className="mt-6 max-w-md text-lg">
            Seleccionamos cada accesorio pensando en cómo se lleva, con qué se combina y qué hace sentir. Si dudas entre dos
            piezas o buscas un regalo, escríbenos: te ayudamos a encontrar la tuya.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
            <Link href="/coleccion" className="btn btn-rosa">
              Ver la colección
            </Link>
            <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="enlace">
              Seguirnos en Instagram
            </a>
          </div>
          <Parallax amount={40} className="mt-20 w-[68%] lg:ml-auto">
            <Unveil className="aspect-[4/5]">
              <Image
                src={manos}
                alt="Manos entrelazadas con anillos finos en tono dorado"
                fill
                sizes="(min-width: 1024px) 28vw, 60vw"
                className="object-cover object-[50%_45%]"
              />
            </Unveil>
          </Parallax>
        </div>
      </section>
      <Trust />
    </>
  );
}

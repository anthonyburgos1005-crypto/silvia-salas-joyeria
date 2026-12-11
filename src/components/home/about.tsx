import Image from "next/image";
import Link from "next/link";
import cortina from "@/assets/photos/cortina.jpg";
import cuello from "@/assets/photos/luz-cuello.jpg";
import { HeartMark } from "@/components/brand/logo";
import { Parallax } from "@/components/ui/parallax";
import { Headline, Unveil } from "@/components/ui/reveal";

export function About() {
  return (
    <section className="relative bg-rosa lg:mt-72" aria-labelledby="titulo-nosotros">
      <div className="absolute inset-0 overflow-hidden">
        <HeartMark className="absolute -right-[18%] -bottom-[12%] w-[70%] text-white/15 max-lg:-right-[45%] max-lg:bottom-[2%] max-lg:w-[130%]" />
      </div>
      <div className="contenedor relative grid gap-y-14 pb-28 lg:grid-cols-12 lg:gap-x-12 lg:pb-32">
        <div className="max-lg:order-2 lg:col-span-6 lg:-mt-40">
          <Unveil className="aspect-[4/5] lg:aspect-[3/4]">
            <Image
              src={cortina}
              alt="Mujer con camisa blanca y arete largo, junto a una cortina clara"
              fill
              sizes="(min-width: 1024px) 48vw, 92vw"
              className="object-cover object-[60%_30%]"
            />
          </Unveil>
        </div>
        <div className="pt-24 lg:col-span-5 lg:col-start-8 lg:pt-28">
          <Headline
            id="titulo-nosotros"
            lines={["EL ARTE DE BRILLAR", "CON ESENCIA PROPIA."]}
            className="titular-lg lg:text-[clamp(2.4rem,3.5vw,4rem)]"
          />
          <p className="mt-8 max-w-md text-lg lg:text-xl">
            Silvia Salas celebra la feminidad, los detalles y la belleza de cada mujer. Seleccionamos cada pieza con amor y
            dedicación, para que encuentres la que habla de ti.
          </p>
          <Link href="/nosotros" className="enlace mt-6 text-lg">
            Conocer la marca
          </Link>
          <Parallax amount={36} className="mt-16 ml-auto hidden w-[78%] lg:block">
            <Unveil className="aspect-[4/3]" delay={0.1}>
              <Image
                src={cuello}
                alt="Cadena fina sobre la piel bajo la luz del sol"
                fill
                sizes="30vw"
                className="object-cover"
              />
            </Unveil>
          </Parallax>
        </div>
      </div>
    </section>
  );
}

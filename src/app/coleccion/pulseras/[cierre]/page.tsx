import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cierres, getCierre } from "@/data/pulseras";
import { site } from "@/data/site";

export const dynamicParams = false;

export const generateStaticParams = () => cierres.map((c) => ({ cierre: c.slug }));

export async function generateMetadata({ params }: PageProps<"/coleccion/pulseras/[cierre]">): Promise<Metadata> {
  const cierre = getCierre((await params).cierre);
  if (!cierre) return {};
  return {
    title: cierre.title,
    description: `${cierre.title} de Silvia Salas Joyería. ${cierre.intro}`,
    alternates: { canonical: `${site.url}/coleccion/pulseras/${cierre.slug}` },
  };
}

// El catálogo vive en el layout de /coleccion.
export default async function BraceletFitPage({ params }: PageProps<"/coleccion/pulseras/[cierre]">) {
  if (!getCierre((await params).cierre)) notFound();
  return null;
}

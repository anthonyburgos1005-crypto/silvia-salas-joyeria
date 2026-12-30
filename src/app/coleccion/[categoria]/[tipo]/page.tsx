import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories, getCategory, getType } from "@/data/categories";
import { hasProducts } from "@/data/products";
import { site } from "@/data/site";

type Props = PageProps<"/coleccion/[categoria]/[tipo]">;

export const dynamicParams = false;

export const generateStaticParams = () =>
  categories.flatMap((c) => c.types.map((t) => ({ categoria: c.slug, tipo: t.slug })));

const find = async (params: Props["params"]) => {
  const { categoria, tipo } = await params;
  return getType(getCategory(categoria), tipo);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { categoria, tipo } = await params;
  const type = await find(params);
  if (!type) return {};
  return {
    title: type.title,
    description: `${type.title} de Silvia Salas Joyería. ${type.intro} Pedidos y asesoría por WhatsApp.`,
    alternates: { canonical: `${site.url}/coleccion/${categoria}/${tipo}` },
    ...(!hasProducts(categoria, tipo) && { robots: { index: false } }),
  };
}

// El catálogo vive en el layout de /coleccion.
export default async function TypePage({ params }: Props) {
  if (!(await find(params))) notFound();
  return null;
}

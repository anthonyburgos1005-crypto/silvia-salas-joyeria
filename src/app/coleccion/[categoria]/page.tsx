import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories, getCategory } from "@/data/categories";
import { hasProducts } from "@/data/products";
import { site } from "@/data/site";

export const dynamicParams = false;

export const generateStaticParams = () => categories.map((c) => ({ categoria: c.slug }));

export async function generateMetadata({ params }: PageProps<"/coleccion/[categoria]">): Promise<Metadata> {
  const category = getCategory((await params).categoria);
  if (!category) return {};
  return {
    title: category.name,
    description: `${category.name} de Silvia Salas Joyería. ${category.intro} Pedidos y asesoría por WhatsApp.`,
    alternates: { canonical: `${site.url}/coleccion/${category.slug}` },
    ...(!hasProducts(category.slug) && { robots: { index: false } }),
  };
}

export default async function CategoryPage({ params }: PageProps<"/coleccion/[categoria]">) {
  if (!getCategory((await params).categoria)) notFound();
  return null;
}

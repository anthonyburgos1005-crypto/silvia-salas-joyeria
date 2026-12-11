import { Catalog } from "@/components/catalog/catalog";

export default function CollectionLayout({ children }: LayoutProps<"/coleccion">) {
  return (
    <>
      <Catalog />
      {children}
    </>
  );
}

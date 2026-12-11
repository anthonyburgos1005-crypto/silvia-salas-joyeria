import type { Metadata } from "next";
import Link from "next/link";
import { HeartMark } from "@/components/brand/logo";

export const metadata: Metadata = { title: "Página no encontrada" };

export default function NotFound() {
  return (
    <div className="contenedor flex min-h-[85svh] flex-col items-center justify-center pt-32 pb-20 text-center">
      <HeartMark sparkles className="w-28 text-rosa" />
      <h1 className="titular-lg mt-8">Esta página ya no está aquí</h1>
      <p className="mt-4 max-w-md text-lg">Puede que el enlace haya cambiado o que la pieza ya no forme parte de la colección.</p>
      <Link href="/coleccion" className="btn btn-rosa mt-8">
        Ver la colección
      </Link>
    </div>
  );
}

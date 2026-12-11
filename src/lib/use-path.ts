"use client";

import { usePathname } from "next/navigation";

/** Ruta actual sin barra final, igual en local y en GitHub Pages. */
export const usePath = () => usePathname().replace(/(.)\/$/, "$1");

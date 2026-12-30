"use client";

import { useEffect, useState } from "react";
import { CheckIcon, ShareIcon } from "@/components/brand/icons";

/** Abre el menú de compartir del teléfono; donde no existe, copia el enlace. */
export function ShareButton({ name }: { name: string }) {
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(""), 2600);
    return () => clearTimeout(timer);
  }, [message]);

  async function share() {
    const url = window.location.href.split(/[?#]/)[0];
    if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
      try {
        await navigator.share({ title: name, text: `${name}, de Silvia Salas Joyería`, url });
      } catch {
        // La persona cerró el menú sin compartir.
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setMessage("Enlace copiado");
    } catch {
      setMessage("Copia el enlace desde la barra del navegador");
    }
  }

  return (
    <button
      type="button"
      onClick={share}
      className="flex min-h-11 items-center gap-2 text-left transition-colors duration-300 hover:text-rosa-hondo"
    >
      {message === "Enlace copiado" ? (
        <CheckIcon className="size-5 text-rosa-hondo" />
      ) : (
        <ShareIcon className="size-5 text-rosa-hondo" />
      )}
      {message || "Compartir"}
      <span className="sr-only" role="status">
        {message}
      </span>
    </button>
  );
}

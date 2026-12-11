"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { whatsappUrl } from "@/lib/whatsapp";

const topics = ["Información sobre una joya", "Disponibilidad", "Hacer un pedido", "Ayuda para un regalo", "Otra consulta"];

type Errors = Partial<Record<"nombre" | "mensaje", string>>;

/** Valida en el navegador y abre WhatsApp con el mensaje escrito. No guarda datos. */
export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    const found: Errors = {};
    if (!value("nombre")) found.nombre = "Escribe tu nombre para saber cómo llamarte.";
    if (value("mensaje").length < 5) found.mensaje = "Cuéntanos un poco más sobre lo que buscas.";
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const url = whatsappUrl(
      `Hola, Silvia Salas Joyería. Soy ${value("nombre")}.\n\nMotivo: ${value("motivo")}\n${value("mensaje")}`,
    );
    setSentUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const error = (name: keyof Errors) =>
    errors[name] && (
      <p id={`${name}-error`} className="mt-2 text-[0.9375rem] text-[#a3213f]">
        {errors[name]}
      </p>
    );

  return (
    <form onSubmit={submit} noValidate className="mt-14 max-w-xl space-y-9">
      <div>
        <label htmlFor="nombre" className="font-display text-xl">
          Tu nombre
        </label>
        <input
          id="nombre"
          name="nombre"
          autoComplete="given-name"
          maxLength={80}
          className="campo"
          aria-invalid={Boolean(errors.nombre)}
          aria-describedby={errors.nombre ? "nombre-error" : undefined}
        />
        {error("nombre")}
      </div>
      <div>
        <label htmlFor="motivo" className="font-display text-xl">
          Motivo
        </label>
        <select id="motivo" name="motivo" className="campo min-h-12" defaultValue={topics[0]}>
          {topics.map((topic) => (
            <option key={topic}>{topic}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="mensaje" className="font-display text-xl">
          Tu mensaje
        </label>
        <textarea
          id="mensaje"
          name="mensaje"
          rows={4}
          maxLength={900}
          className="campo resize-y"
          aria-invalid={Boolean(errors.mensaje)}
          aria-describedby={errors.mensaje ? "mensaje-error" : undefined}
        />
        {error("mensaje")}
      </div>
      <div>
        <button type="submit" className="btn btn-rosa">
          Continuar en WhatsApp
        </button>
        <p className="mt-4 text-[0.9375rem] text-tinta-suave">
          Esta web no guarda tu mensaje. Más detalles en la{" "}
          <Link href="/politicas/privacidad" className="underline underline-offset-4 hover:text-tinta">
            política de privacidad
          </Link>
          .
        </p>
        <p role="status" className="mt-4">
          {sentUrl && (
            <>
              Abrimos WhatsApp con tu mensaje. Si no lo ves,{" "}
              <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                ábrelo desde aquí
              </a>
              .
            </>
          )}
        </p>
      </div>
    </form>
  );
}

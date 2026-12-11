import { Sparkle } from "@/components/brand/logo";

const points = [
  { title: "Atención personalizada", text: "Te escuchamos y te ayudamos a elegir según tu estilo." },
  { title: "Selección especial de joyas", text: "Cada pieza se escoge una a una antes de llegar a la colección." },
  { title: "Experiencia de compra sencilla", text: "Arma tu bolsa y envía el pedido en un solo mensaje." },
  { title: "Asesoría por WhatsApp", text: "Resuelve tus dudas con una persona, antes y después de comprar." },
];

export function Trust() {
  return (
    <section className="bg-rubor" aria-label="Cómo te acompañamos">
      <ul className="contenedor grid gap-x-10 gap-y-12 py-20 sm:grid-cols-2 lg:grid-cols-4 lg:py-24">
        {points.map(({ title, text }) => (
          <li key={title}>
            <Sparkle className="size-4 text-oro" />
            <h3 className="mt-4 text-2xl leading-tight">{title}</h3>
            <p className="mt-2 max-w-[18rem]">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

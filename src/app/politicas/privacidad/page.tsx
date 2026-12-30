import type { Metadata } from "next";
import { Legal } from "@/components/layout/legal";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: "Qué datos usa la web de Silvia Salas Joyería y para qué.",
  alternates: { canonical: `${site.url}/politicas/privacidad` },
};

const sections = [
  {
    title: "Qué guarda esta web",
    text: "Las piezas de tu bolsa, tus favoritos y las últimas joyas que viste se guardan solo en tu navegador, para que sigan ahí cuando vuelvas. Puedes borrarlos quitando las piezas o eliminando los datos del sitio. El nombre, la ciudad y la nota que añadas a un pedido no se guardan: solo se escriben en tu mensaje de WhatsApp. También recordamos, durante tu visita, que ya viste la animación de entrada.",
  },
  {
    title: "Formulario de contacto",
    text: "El formulario no envía ni almacena datos en nuestros servidores. Con lo que escribes se prepara un mensaje que se abre en WhatsApp, y tú decides si enviarlo.",
  },
  {
    title: "Conversaciones por WhatsApp",
    text: "Si nos escribes, usamos tu nombre, tu número y lo que nos cuentes únicamente para responderte y gestionar tu pedido. WhatsApp trata esos datos según su propia política de privacidad.",
  },
  {
    title: "Cookies y analítica",
    text: "Esta web no instala cookies publicitarias ni herramientas de seguimiento.",
  },
  {
    title: "Tus derechos",
    text: `Puedes pedirnos acceder a tus datos, corregirlos o eliminarlos escribiendo por WhatsApp al ${site.whatsapp.display}.`,
  },
];

export default function PrivacyPolicy() {
  return (
    <Legal
      title="Política de privacidad"
      intro="Pedimos lo mínimo y lo usamos solo para atenderte. Esto es lo que ocurre con tus datos en esta web."
      sections={sections}
    />
  );
}

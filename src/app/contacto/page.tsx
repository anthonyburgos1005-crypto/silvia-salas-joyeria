import type { Metadata } from "next";
import Image from "next/image";
import capas from "@/assets/photos/capas.jpg";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/brand/icons";
import { Headline, Unveil } from "@/components/ui/reveal";
import { site } from "@/data/site";
import { messages, whatsappUrl } from "@/lib/whatsapp";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Escríbenos por WhatsApp o Instagram. Te asesoramos para elegir tu joya, consultar disponibilidad o hacer un pedido.",
  alternates: { canonical: `${site.url}/contacto` },
};

const channels = [
  { name: "WhatsApp", value: site.whatsapp.display, href: whatsappUrl(messages.general()), Icon: WhatsAppIcon },
  { name: "Instagram", value: site.instagram.handle, href: site.instagram.url, Icon: InstagramIcon },
  { name: "Facebook", value: site.facebook.handle, href: site.facebook.url, Icon: FacebookIcon },
];

export default function ContactPage() {
  return (
    <div className="contenedor grid gap-x-16 gap-y-20 pt-36 pb-28 lg:grid-cols-12 lg:pt-44 lg:pb-40">
      <div className="lg:col-span-7">
        <Headline as="h1" lines={["Cuéntanos", "qué buscas"]} className="titular-xl" />
        <p className="mt-6 max-w-md text-lg">
          Una pieza concreta, un regalo o una duda. Escribe tu mensaje y lo continuamos por WhatsApp.
        </p>
        <ContactForm />
      </div>
      <aside className="lg:col-span-4 lg:col-start-9">
        <Unveil className="aspect-[4/5] max-lg:hidden">
          <Image src={capas} alt="Collares en capas sobre una camisa clara" fill sizes="32vw" className="object-cover" />
        </Unveil>
        <ul className="lg:mt-10">
          {channels.map(({ name, value, href, Icon }) => (
            <li key={name} className="border-t border-tinta/15 last:border-b">
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-16 items-center gap-4 transition-[padding,color] duration-500 ease-seda hover:pl-2 hover:text-rosa-hondo"
              >
                <Icon className="size-6 shrink-0" />
                <span className="font-display text-xl">{name}</span>
                <span className="ml-auto text-right text-[0.9375rem]">{value}</span>
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}

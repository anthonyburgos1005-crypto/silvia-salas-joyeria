import Link from "next/link";
import { JoyeriaText, Sparkle, Wordmark } from "@/components/brand/logo";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/brand/icons";
import { Headline } from "@/components/ui/reveal";
import { categories } from "@/data/categories";
import { site } from "@/data/site";
import { messages, whatsappUrl } from "@/lib/whatsapp";

const sections = [
  { href: "/", label: "Inicio" },
  { href: "/coleccion", label: "Colección" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
  { href: "/politicas/compra", label: "Política de compra" },
  { href: "/politicas/privacidad", label: "Política de privacidad" },
];

const contact = [
  { href: whatsappUrl(messages.general()), label: site.whatsapp.display, Icon: WhatsAppIcon },
  { href: site.instagram.url, label: site.instagram.handle, Icon: InstagramIcon },
  { href: site.facebook.url, label: site.facebook.handle, Icon: FacebookIcon },
];

const item = "inline-flex min-h-9 items-center gap-2.5 transition-colors duration-300 hover:text-rosa-hondo";

export function Footer() {
  return (
    <footer className="overflow-hidden bg-white">
      <div className="contenedor pt-24 lg:pt-36">
        <div className="flex flex-col gap-14 lg:flex-row lg:justify-between">
          <div>
            <Sparkle className="mb-6 size-6 text-oro" />
            <Headline as="p" lines={["LA ELEGANCIA NUNCA", "PASA DE MODA."]} className="titular-md lg:text-[3.25rem]" />
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-3 lg:gap-x-14">
            <nav aria-label="Secciones">
              <h2 className="mb-3 text-2xl">La casa</h2>
              <ul>
                {sections.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={item}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Categorías">
              <h2 className="mb-3 text-2xl">Joyas</h2>
              <ul>
                {categories.map((category) => (
                  <li key={category.slug}>
                    <Link href={`/coleccion/${category.slug}`} className={item}>
                      {category.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="col-span-2 sm:col-span-1">
              <h2 className="mb-3 text-2xl">Hablemos</h2>
              <ul>
                {contact.map(({ href, label, Icon }) => (
                  <li key={href}>
                    <a href={href} target="_blank" rel="noopener noreferrer" className={item}>
                      <Icon className="size-5 shrink-0" /> {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <Wordmark className="mt-20 w-full text-rosa lg:mt-28" />
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-8 pr-16 sm:pr-20">
          <JoyeriaText className="w-28 text-rosa" />
          <p className="text-sm text-tinta-suave">
            © {new Date().getFullYear()} {site.name}
          </p>
        </div>
      </div>
    </footer>
  );
}

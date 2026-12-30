import type { Metadata, Viewport } from "next";
import { Italiana, Mrs_Saint_Delafield, Urbanist } from "next/font/google";
import "./globals.css";
import { CartPanel } from "@/components/cart/cart-panel";
import { FavoritesPanel } from "@/components/catalog/favorites-panel";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { SearchPanel } from "@/components/layout/search-panel";
import { BackToTop } from "@/components/ui/back-to-top";
import { Cursor } from "@/components/ui/cursor";
import { JsonLd } from "@/components/ui/json-ld";
import { WhatsAppFloat } from "@/components/whatsapp/whatsapp-float";
import { site } from "@/data/site";

// Alternativas libres a las tipografías del manual (Qeilab y Cocogoose).
const italiana = Italiana({ weight: "400", subsets: ["latin"], variable: "--font-italiana" });
const urbanist = Urbanist({ subsets: ["latin"], variable: "--font-urbanist" });
const firma = Mrs_Saint_Delafield({ weight: "400", subsets: ["latin"], variable: "--font-firma", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(new URL(site.url).origin),
  title: { default: `${site.name} | Collares, aretes, pulseras y anillos`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { type: "website", locale: "es_PE", siteName: site.name },
  ...(site.preview && { robots: { index: false, follow: false } }),
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#de889d" };

// Antes del primer pintado: si la presentación ya se vio en esta visita, se omite.
const telon = `try{if(sessionStorage.getItem("telon")||location.pathname!=="${site.basePath}/")document.documentElement.dataset.telon="visto";sessionStorage.setItem("telon","1")}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-PE"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${italiana.variable} ${urbanist.variable} ${firma.variable}`}
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: telon }} />
        <noscript>
          <style>{`[data-revela]{transform:none!important;clip-path:none!important;opacity:1!important}`}</style>
        </noscript>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "JewelryStore",
            name: site.name,
            description: site.description,
            url: site.url,
            telephone: `+${site.whatsapp.number}`,
            image: `${site.url}/opengraph-image.jpg`,
            sameAs: [site.instagram.url, site.facebook.url],
          }}
        />
        <a
          href="#contenido"
          className="fixed top-3 left-3 z-[70] -translate-y-20 bg-white px-5 py-3 text-tinta focus:translate-y-0"
        >
          Saltar al contenido
        </a>
        <Header />
        <main id="contenido" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <MobileMenu />
        <SearchPanel />
        <CartPanel />
        <FavoritesPanel />
        <BackToTop />
        <WhatsAppFloat />
        <Cursor />
      </body>
    </html>
  );
}

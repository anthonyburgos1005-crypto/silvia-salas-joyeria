export interface NavItem {
  href: string;
  label: string;
}

export const navLeft: NavItem[] = [
  { href: "/", label: "Inicio" },
  { href: "/coleccion", label: "Colección" },
  { href: "/coleccion/collares", label: "Collares" },
  { href: "/coleccion/aretes", label: "Aretes" },
];

export const navRight: NavItem[] = [
  { href: "/coleccion/pulseras", label: "Pulseras" },
  { href: "/coleccion/anillos", label: "Anillos" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
];

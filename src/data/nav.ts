export interface NavItem {
  href: string;
  label: string;
}

export const navLeft: NavItem[] = [
  { href: "/", label: "Inicio" },
  { href: "/coleccion", label: "Colección" },
  { href: "/coleccion/anillos", label: "Anillos" },
  { href: "/coleccion/aretes", label: "Aretes" },
];

export const navRight: NavItem[] = [
  { href: "/coleccion/pulseras", label: "Pulseras" },
  { href: "/coleccion/collares", label: "Collares" },
  { href: "/coleccion/varones", label: "Varones" },
  { href: "/contacto", label: "Contacto" },
];

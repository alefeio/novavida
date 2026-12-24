import type { NavigationItem } from "@/types/content";

/** Navegação principal do header (desktop) — foco na programação e visita. */
export const primaryNavigation: NavigationItem[] = [
  { label: "Início", href: "/" },
  { label: "Cultos e encontros", href: "/cultos-e-encontros" },
  { label: "Sobre nós", href: "/sobre" },
  { label: "Nossa fé", href: "/nossa-fe" },
  { label: "Comunidade", href: "/comunidade" },
  { label: "Contato", href: "/contato" },
];

/** CTA destacado no header. */
export const visitCta: NavigationItem = {
  label: "Visite-nos",
  href: "/visite-nos",
  description: "Orientações para a primeira visita",
};

/** Links secundários (menu mobile expandido / footer). */
export const secondaryNavigation: NavigationItem[] = [
  { label: "Pedido de oração", href: "/oracao" },
  // A visita já tem CTA destacado no menu.
];

export const footerNavigation: {
  title: string;
  items: NavigationItem[];
}[] = [
  {
    title: "Conheça",
    items: [
      { label: "Sobre nós", href: "/sobre" },
      { label: "Nossa fé", href: "/nossa-fe" },
      { label: "Comunidade", href: "/comunidade" },
      { label: "Nossa inauguração", href: "/inauguracao" },
      { label: "Visite-nos", href: "/visite-nos" },
    ],
  },
  {
    title: "Participe",
    items: [
      { label: "Cultos e encontros", href: "/cultos-e-encontros" },
      { label: "Pedido de oração", href: "/oracao" },
      { label: "Contato", href: "/contato" },
    ],
  },
];

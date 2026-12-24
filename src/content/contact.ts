/**
 * Fonte única de contato e localização da Nova Vida.
 * Não replicar estes dados em outros arquivos.
 */

export const LOCATION = {
  streetAddress: "Av. Bernardo Sayão, nº 4243 A",
  addressLocality: "Belém",
  addressRegion: "PA",
  addressCountry: "BR",
  /** Texto completo para exibição e busca no Maps */
  formatted: "Av. Bernardo Sayão, nº 4243 A, Belém — PA",
  /** Texto curto para UI compacta */
  short: "Av. Bernardo Sayão, 4243 A — Belém/PA",
} as const;

export const WHATSAPP = {
  display: "(91) 92009-0997",
  e164: "+5591920090997",
  /** Digits only for wa.me */
  waMe: "5591920090997",
  baseUrl: "https://wa.me/5591920090997",
  messages: {
    general:
      "Olá! Conheci a Nova Vida pelo site e gostaria de saber mais sobre a igreja.",
    inauguration:
      "Olá! Gostaria de saber mais sobre o 1º Encontro das Famílias com Deus, no dia 6 de dezembro, às 18h.",
    visit:
      "Olá! Gostaria de visitar a Nova Vida. Poderiam me orientar sobre os encontros e a localização?",
    prayer:
      "Olá! Gostaria de conversar sobre um pedido de oração.",
    cells:
      "Olá! Gostaria de saber mais sobre os encontros em células da Nova Vida.",
  },
} as const;

export const INSTAGRAM = {
  handle: "@novavida.belem",
  url: "https://www.instagram.com/novavida.belem/",
} as const;

export function whatsappLink(
  message: keyof typeof WHATSAPP.messages | string = "general",
): string {
  const text =
    message in WHATSAPP.messages
      ? WHATSAPP.messages[message as keyof typeof WHATSAPP.messages]
      : message;
  return `${WHATSAPP.baseUrl}?text=${encodeURIComponent(text)}`;
}

export function googleMapsSearchUrl(
  address: string = LOCATION.formatted,
): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

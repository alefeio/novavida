import { LOCATION } from "@/content/contact";

/**
 * Campanha de inauguração — configuração centralizada.
 * Desative com `enabled: false` ou após a data (ver isInaugurationCampaignActive).
 *
 * Timezone: America/Belem (UTC−3, sem horário de verão).
 */
export const inaugurationCampaign = {
  id: "inauguracao-2026",
  /** Interruptor manual imediato */
  enabled: true,
  name: "1º Encontro das Famílias com Deus",
  eyebrow: "CULTO DE INAUGURAÇÃO · 06 DE DEZEMBRO",
  subtitle: "Um novo começo para você e sua família.",
  description:
    "Venha celebrar conosco o nascimento da Nova Vida — Igreja do Renascimento. Será um momento especial de fé, oração, comunhão e fortalecimento das famílias na presença de Deus.",
  longDescription: [
    "A Nova Vida — Igreja do Renascimento nasce com o propósito de aproximar pessoas de Jesus Cristo, fortalecer famílias e promover uma caminhada de fé fundamentada na Palavra de Deus.",
    "Convidamos você e sua família para nosso primeiro encontro. Será um momento de celebração, oração, comunhão e esperança.",
    "Independentemente da sua história ou de onde você esteja em sua caminhada espiritual, queremos recebê-lo com amor e respeito.",
  ] as const,
  welcome: "Você e sua família são bem-vindos!",
  verse: {
    text: "Eu e a minha casa serviremos ao Senhor.",
    reference: "Josué 24:15",
  },
  /** Data do evento (calendário local Belém) */
  dateLabel: "Domingo, 6 de dezembro de 2026",
  dateShort: "Domingo, 6 de dezembro",
  timeLabel: "18h",
  /** Início do evento em America/Belem */
  startsAtIso: "2026-12-06T18:00:00-03:00",
  /** Fim estimado (não divulgado como programação) — para ICS */
  endsAtIso: "2026-12-06T20:00:00-03:00",
  /**
   * Após este instante a campanha deixa de ser anunciada como futura.
   * Fim do dia 06/12/2026 em Belém.
   */
  campaignEndsAtIso: "2026-12-07T02:59:59.999-03:00",
  location: LOCATION,
  path: "/inauguracao",
  heroImage: {
    src: "/images/home/hero-inauguracao.webp",
    alt: "Arte ilustrativa da inauguração: família contemplando a casa de Deus ao entardecer. Representação artística, não fotografia das instalações.",
  },
  /** Hero institucional a restaurar após a campanha */
  institutionalHero: {
    src: "/images/home/hero-palavra.jpg",
    alt: "Imagem institucional: Bíblia aberta com luz natural suave",
  },
  ogImage: {
    src: "/images/social/inauguracao-2026-og.jpg",
    alt: "Convite: 1º Encontro das Famílias com Deus — 6 de dezembro de 2026, às 18h, Belém",
  },
  share: {
    title: "1º Encontro das Famílias com Deus | Inauguração Nova Vida",
    description:
      "Você e sua família são nossos convidados! Venha celebrar a inauguração da Nova Vida no domingo, 6 de dezembro, às 18h, em Belém.",
  },
  bannerText:
    "Inauguração Nova Vida — Domingo, 6 de dezembro, às 18h. Venha com sua família!",
} as const;

export type InaugurationCampaign = typeof inaugurationCampaign;

/**
 * Campanha ativa apenas se `enabled` e ainda não passou do fim do dia do evento (Belém).
 * Em builds estáticos, combine com revalidação ou desligue `enabled` manualmente após a festa.
 */
export function isInaugurationCampaignActive(now: Date = new Date()): boolean {
  if (!inaugurationCampaign.enabled) return false;
  return now.getTime() <= new Date(inaugurationCampaign.campaignEndsAtIso).getTime();
}

export function isInaugurationPast(now: Date = new Date()): boolean {
  return now.getTime() > new Date(inaugurationCampaign.campaignEndsAtIso).getTime();
}

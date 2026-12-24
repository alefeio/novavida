import type { Meeting, Message } from "@/types/content";
import { LOCATION } from "@/content/contact";

/**
 * Mensagens demonstrativas — estrutura pronta para áudio/vídeo futuros.
 * (Não destacadas na homepage durante a campanha de inauguração.)
 */
export const messages: Message[] = [
  {
    id: "msg-1",
    slug: "uma-nova-manha-na-palavra",
    title: "Uma nova manhã na Palavra",
    summary:
      "Reflexão demonstrativa sobre esperança renovada e confiança cotidiana em Deus.",
    theme: "Esperança",
    scripture: "Lamentações 3:22-23",
    format: "texto",
    durationLabel: "Leitura · 8 min",
    publishedAt: "2026-10-20",
    image: "/images/home/hero-palavra.jpg",
    imageAlt: "Imagem demonstrativa: Bíblia aberta",
    status: "demo",
  },
  {
    id: "msg-2",
    slug: "acolher-como-jesus-acolhe",
    title: "Acolher como Jesus acolhe",
    summary:
      "Sobre hospitalidade, respeito à liberdade do outro e comunhão sem pressão.",
    theme: "Acolhimento",
    scripture: "Romanos 15:7",
    format: "texto",
    durationLabel: "Leitura · 10 min",
    publishedAt: "2026-09-15",
    image: "/images/home/welcome-acolhimento.jpg",
    imageAlt: "Imagem demonstrativa: pessoas em comunhão",
    status: "demo",
  },
  {
    id: "msg-3",
    slug: "familias-que-oram-juntas",
    title: "Famílias que oram juntas",
    summary:
      "Um convite sereno para cultivar oração e diálogo no lar, no ritmo de cada família.",
    theme: "Família",
    scripture: "Josué 24:15",
    format: "texto",
    durationLabel: "Leitura · 7 min",
    publishedAt: "2026-08-02",
    image: "/images/home/family-lar.jpg",
    imageAlt: "Imagem demonstrativa: família reunida",
    status: "demo",
  },
];

/**
 * Programação semanal regular da igreja.
 * Não confundir com o culto especial de 06/12/2026 às 18h.
 */
export const meetings: Meeting[] = [
  {
    id: "meeting-cura-terca",
    title: "Noite de Cura",
    description:
      "Um encontro de oração, escuta da Palavra e esperança em Deus, com acolhimento e cuidado espiritual.",
    day: "Terça-feira",
    time: "19h",
    location: LOCATION.short,
    audience: "Toda a comunidade",
    status: "confirmed",
  },
  {
    id: "meeting-libertacao-sexta",
    title: "Libertação com Deus",
    description:
      "Um encontro de fé, oração e reflexão na Palavra de Deus, dedicado à renovação espiritual e ao fortalecimento da caminhada cristã.",
    day: "Sexta-feira",
    time: "19h",
    location: LOCATION.short,
    audience: "Toda a comunidade",
    status: "confirmed",
  },
  {
    id: "meeting-familias-domingo",
    title: "Encontro das Famílias com Deus",
    description:
      "Um momento de celebração, ensino da Palavra, oração e comunhão, dedicado ao fortalecimento espiritual das pessoas e de suas famílias.",
    day: "Domingo",
    time: "9h e 18h",
    location: LOCATION.short,
    audience: "Toda a família",
    status: "confirmed",
  },
];

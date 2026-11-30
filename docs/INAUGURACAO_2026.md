# Inauguração 2026 — ciclo de vida da campanha

**Evento:** 1º Encontro das Famílias com Deus  
**Data:** domingo, 6 de dezembro de 2026, às 18h (America/Belem)  
**Configuração:** `src/content/inauguration.ts`

## Ativar / desativar

1. Interruptor manual: `inaugurationCampaign.enabled = false`.
2. Expiração automática: após `campaignEndsAtIso` (`2026-12-06T23:59:59.999-03:00`, fim do dia 06/12/2026 em Belém), `isInaugurationCampaignActive()` retorna `false`. A homepage recalcula a campanha e seus metadados a cada renderização/revalidação. ISR pode servir conteúdo anterior até a próxima revalidação bem-sucedida.
3. O calendário ICS e o JSON-LD informam apenas o início confirmado às 18h; não informam duração, horário final ou gratuidade não confirmados.

Com a campanha inativa:

- a faixa promocional some;
- o hero institucional (`hero-palavra.jpg`) volta;
- metadados OG da homepage voltam ao institucional;
- a página `/inauguracao` permanece como registro (estado “evento realizado”).

## Após a inauguração (checklist)

1. Confirmar `enabled: false` (recomendado, mesmo com data expirada).
2. Publicar deploy (ou aguardar revalidação).
3. Revisar homepage, faixa e OG no WhatsApp (cache das plataformas pode atrasar).
4. Manter WhatsApp, endereço e programação regular.

## Assets

- Hero: `public/images/home/hero-inauguracao.webp`
- Fonte da arte: `public/images/home/banner-inauguracao-source.jpg`
- OG: `public/images/social/inauguracao-2026-og.jpg`
- Regenerar OG: `node scripts/compose-inauguration-og.mjs`

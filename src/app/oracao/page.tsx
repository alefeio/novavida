import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { WHATSAPP, whatsappLink } from "@/content/contact";
import { media } from "@/content/media";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Pedido de oração",
  description: "Converse com a Nova Vida pelo WhatsApp para receber acolhimento e apoio espiritual em oração.",
  path: "/oracao",
});

export default function OracaoPage() {
  return (
    <>
      <PageHero
        eyebrow="Oração"
        title="Podemos orar com você"
        description="Um espaço de cuidado espiritual, escuta e acolhimento."
        image={media.hope.src}
        imageAlt={media.hope.alt}
        tone="photo"
        compact
        breadcrumbs={[{ label: "Início", href: "/" }, { label: "Pedido de oração" }]}
      />
      <section className="section-pad">
        <Container narrow>
          <h2 className="font-display text-3xl">Converse com nossa equipe</h2>
          <p className="mt-4 text-[length:var(--text-lg)] text-muted">
            Se desejar compartilhar um pedido de oração, fale conosco pelo WhatsApp.
            Compartilhe somente as informações que se sentir à vontade para comunicar.
          </p>
          <Button href={whatsappLink("prayer")} className="mt-6" target="_blank" rel="noopener noreferrer">
            Pedir oração pelo WhatsApp
          </Button>
          <p className="mt-3 text-sm font-semibold text-ink">{WHATSAPP.display}</p>
          <p className="mt-5 text-sm text-muted">
            A conversa ocorre no WhatsApp, fora do site. A oração não substitui acompanhamento
            médico, psicológico ou assistência social.
          </p>
        </Container>
      </section>
    </>
  );
}

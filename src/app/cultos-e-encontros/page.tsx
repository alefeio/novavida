import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LOCATION, whatsappLink } from "@/content/contact";
import {
  inaugurationCampaign,
  isInaugurationCampaignActive,
} from "@/content/inauguration";
import { media } from "@/content/media";
import { getMeetings } from "@/lib/content";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Cultos e encontros",
  description:
    "Programação da Nova Vida em Belém: Encontro das Famílias com Deus (domingo) e Libertação com Deus (sexta).",
  path: "/cultos-e-encontros",
});

export default function CultosPage() {
  const meetings = getMeetings();
  const campaign = isInaugurationCampaignActive();

  return (
    <>
      <PageHero
        eyebrow="Cultos e encontros"
        title="O que esperar quando nos visitar"
        description="Ambiente acolhedor, Palavra, oração e comunhão — no seu ritmo, sem pressão."
        image={media.culto.src}
        imageAlt={media.culto.alt}
        tone="photo"
        breadcrumbs={[
          { label: "Início", href: "/" },
          { label: "Cultos e encontros" },
        ]}
        actions={
          <>
            <Button href="/visite-nos" variant="onDark">
              Preparar visita
            </Button>
            <Button
              href={whatsappLink("visit")}
              variant="secondary"
              target="_blank"
              rel="noopener noreferrer"
              className="border-ivory/45 text-ivory hover:bg-ivory/10"
            >
              WhatsApp
            </Button>
          </>
        }
      />

      {campaign ? (
        <section className="border-b border-sand bg-olive text-on-brand">
          <Container className="flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-sage">
                Evento especial · 06/12/2026
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl">
                {inaugurationCampaign.name}
              </h2>
              <p className="mt-2 text-on-brand/90">
                Domingo, 6 de dezembro, às {inaugurationCampaign.timeLabel} ·{" "}
                {LOCATION.short}
              </p>
              <p className="mt-2 text-sm text-on-brand/80">
                Este horário é do culto de inauguração e não substitui a
                programação regular abaixo.
              </p>
            </div>
            <Button href={inaugurationCampaign.path} variant="onDark">
              Ver convite
            </Button>
          </Container>
        </section>
      ) : null}

      <section className="section-pad">
        <Container>
          <SectionHeading
            eyebrow="Para visitantes"
            title="Um espaço seguro para conhecer"
            description="Você pode chegar, observar, participar e fazer perguntas. Não há pressão para decisão imediata."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                title: "Chegue com tranquilidade",
                text: "Será bem-vindo independentemente de sua história ou comunidade atual.",
              },
              {
                title: "Participe no seu ritmo",
                text: "Há espaço para escutar a Palavra, orar e simplesmente estar presente.",
              },
              {
                title: "Tire dúvidas depois",
                text: "Fale conosco pelo WhatsApp para orientações sobre os encontros e a localização.",
              },
            ].map((item) => (
              <article
                key={item.title}
                className="rounded-[1.35rem] border border-sand bg-surface-elevated p-6"
              >
                <h3 className="font-display text-2xl">{item.title}</h3>
                <p className="mt-3 text-muted">{item.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="surface-sand section-pad">
        <Container>
          <SectionHeading
            eyebrow="Agenda"
            title="Programação regular"
            description={
              campaign
                ? "Horários da vida comunitária após a inauguração."
                : "Horários confirmados da Nova Vida."
            }
          />
          <div className="mt-8 grid gap-4">
            {meetings.map((meeting) => (
              <article
                key={meeting.id}
                className="rounded-[1.35rem] border border-sand bg-surface-elevated p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    {meeting.day ? (
                      <p className="text-xs font-bold uppercase tracking-wider text-olive">
                        {meeting.day}
                      </p>
                    ) : null}
                    <h3 className="mt-1 font-display text-2xl sm:text-3xl">
                      {meeting.title}
                    </h3>
                    <p className="mt-3 max-w-2xl text-muted">
                      {meeting.description}
                    </p>
                    {meeting.location ? (
                      <p className="mt-3 text-sm font-medium text-ink">
                        {meeting.location}
                      </p>
                    ) : null}
                  </div>
                  {meeting.time ? (
                    <p className="rounded-full bg-sage/40 px-4 py-2 text-sm font-bold text-olive">
                      {meeting.time}
                    </p>
                  ) : null}
                </div>
                <div className="mt-5">
                  <Button
                    href={whatsappLink("visit")}
                    variant="secondary"
                    size="sm"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Informações pelo WhatsApp
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

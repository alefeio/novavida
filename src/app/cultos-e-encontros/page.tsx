import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { googleMapsSearchUrl, LOCATION, whatsappLink } from "@/content/contact";
import {
  inaugurationCampaign,
  isInaugurationCampaignActive,
} from "@/content/inauguration";
import { media } from "@/content/media";
import { meetings } from "@/content/messages";
import { getMeetings } from "@/lib/content";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Cultos e encontros",
  description: `Cultos em Belém: ${meetings.map((meeting) => `${meeting.title} (${meeting.day}, ${meeting.time})`).join("; ")}.`,
  path: "/cultos-e-encontros",
});

export default function CultosPage() {
  const meetings = getMeetings();
  const campaign = isInaugurationCampaignActive();

  return (
    <>
      <PageHero
        eyebrow="Cultos e encontros"
        title="Cultos da semana"
        description="Conheça os dias e horários dos encontros e venha participar conosco."
        compact
        image={media.culto.src}
        imageAlt={media.culto.alt}
        tone="photo"
        breadcrumbs={[
          { label: "Início", href: "/" },
          { label: "Cultos e encontros" },
        ]}
        actions={
          <>
            <Button href={googleMapsSearchUrl()} variant="onDark" target="_blank" rel="noopener noreferrer">
              Como chegar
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

      <section className="surface-sand section-pad">
        <Container>
          <SectionHeading
            eyebrow="Agenda"
            title="Programação semanal"
            description={
              campaign
                ? "Horários da vida comunitária após a inauguração."
                : "Horários confirmados da Nova Vida."
            }
          />
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {meetings.map((meeting) => (
              <article
                key={meeting.id}
                className="flex flex-col justify-between rounded-[1.35rem] border border-sand bg-surface-elevated p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-bold uppercase tracking-wider text-ink">{meeting.day}</p>
                    <p className="rounded-full bg-sage/40 px-3 py-1 text-base font-bold text-ink">{meeting.time}</p>
                  </div>
                  <h3 className="mt-4 font-display text-2xl sm:text-3xl">{meeting.title}</h3>
                  <p className="mt-3 text-muted">{meeting.description}</p>
                </div>
                <div className="mt-5">
                  <Button
                    href={whatsappLink("visit")}
                    variant="secondary"
                    size="sm"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Fale pelo WhatsApp
                  </Button>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-5 text-sm text-muted">Em caso de feriados ou programação especial, confirme os horários pelo WhatsApp.</p>
          <p className="mt-4 text-sm font-semibold text-ink">{LOCATION.formatted}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/visite-nos" variant="secondary">Orientações para visitantes</Button>
            <Button href={googleMapsSearchUrl()} target="_blank" rel="noopener noreferrer">Como chegar</Button>
          </div>
        </Container>
      </section>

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
    </>
  );
}

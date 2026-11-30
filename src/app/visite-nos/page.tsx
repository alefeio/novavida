import { LocationActions } from "@/components/location/LocationActions";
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
  title: "Visite-nos",
  description:
    "Venha conhecer a Nova Vida em Belém. Endereço, horários, WhatsApp e orientações para a primeira visita.",
  path: "/visite-nos",
});

export default function VisiteNosPage() {
  const meetings = getMeetings();
  const campaign = isInaugurationCampaignActive();

  return (
    <>
      <PageHero
        eyebrow="Visite-nos"
        title="Sua primeira visita, com tranquilidade"
        description="Queremos que você se sinta bem-vindo desde o primeiro contato — com clareza, respeito e sem pressão."
        image={media.welcome.src}
        imageAlt={media.welcome.alt}
        tone="photo"
        breadcrumbs={[
          { label: "Início", href: "/" },
          { label: "Visite-nos" },
        ]}
        actions={
          <>
            <Button
              href={whatsappLink("visit")}
              variant="onDark"
              target="_blank"
              rel="noopener noreferrer"
            >
              Falar no WhatsApp
            </Button>
            <Button
              href="/cultos-e-encontros"
              variant="secondary"
              className="border-ivory/45 text-ivory hover:bg-ivory/10"
            >
              Ver encontros
            </Button>
          </>
        }
      />

      {campaign ? (
        <section className="border-b border-sand bg-[color-mix(in_srgb,var(--color-olive)_10%,var(--color-ivory))]">
          <Container className="flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-olive">
                Próximo evento
              </p>
              <h2 className="mt-2 font-display text-2xl">
                {inaugurationCampaign.name}
              </h2>
              <p className="mt-2 text-muted">
                {inaugurationCampaign.dateLabel} · {inaugurationCampaign.timeLabel}
              </p>
            </div>
            <Button href={inaugurationCampaign.path}>Saiba mais</Button>
          </Container>
        </section>
      ) : null}

      <section className="section-pad">
        <Container>
          <SectionHeading
            eyebrow="O que esperar"
            title="Orientações simples para quem chega"
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Acolhimento sem pressão",
                text: "Você é bem-vindo independentemente da sua história ou momento espiritual.",
              },
              {
                title: "Respeito à sua trajetória",
                text: "Honramos sua história e respeitamos a igreja de origem de cada visitante.",
              },
              {
                title: "Participe no seu ritmo",
                text: "Você pode acompanhar, ouvir e observar com liberdade.",
              },
              {
                title: "Liberdade para conhecer",
                text: "Há espaço para perguntas, comunhão e simplesmente estar presente.",
              },
            ].map((item) => (
              <article
                key={item.title}
                className="rounded-[1.35rem] border border-sand bg-surface-elevated p-5"
              >
                <h3 className="font-display text-2xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="surface-sand section-pad">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Local"
              title="Como chegar"
              description={LOCATION.formatted}
            />
            <LocationActions className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap" />
          </div>
          <div>
            <SectionHeading
              eyebrow="Horários"
              title="Programação regular"
              description={
                campaign
                  ? "Após a inauguração, estes serão os horários regulares da igreja."
                  : "Horários confirmados da Nova Vida."
              }
            />
            <ul className="mt-8 space-y-3">
              {meetings.map((meeting) => (
                <li
                  key={meeting.id}
                  className="rounded-xl border border-sand bg-surface-elevated px-4 py-4"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-olive">
                    {meeting.day}
                  </p>
                  <p className="mt-1 font-display text-xl">{meeting.title}</p>
                  <p className="mt-1 font-semibold text-ink">{meeting.time}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
    </>
  );
}

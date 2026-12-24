import Image from "next/image";
import { ShareInviteButton } from "@/components/inauguration/ShareInviteButton";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { googleMapsSearchUrl, LOCATION, whatsappLink } from "@/content/contact";
import {
  inaugurationCampaign,
  isInaugurationPast,
} from "@/content/inauguration";
import { institution } from "@/content/institution";
import { inaugurationIcsDataUri } from "@/lib/links/calendar";
import { createPageMetadata } from "@/lib/seo/metadata";
import {
  churchJsonLd,
  inaugurationEventJsonLd,
} from "@/lib/seo/structured-data";

const event = inaugurationCampaign;

export function generateMetadata() {
  const past = isInaugurationPast();
  return createPageMetadata({
    title: past ? "Nossa inauguração — 6 de dezembro de 2026" : event.share.title,
    description: past
      ? "A Nova Vida iniciou sua caminhada em Belém em 6 de dezembro de 2026. Conheça a programação semanal atual da igreja."
      : event.share.description,
    path: event.path,
    imagePath: past ? undefined : event.ogImage.src,
    imageAlt: past ? undefined : event.ogImage.alt,
  });
}

export default function InauguracaoPage() {
  const past = isInaugurationPast();

  return (
    <>
      <JsonLd data={churchJsonLd()} />
      {!past ? <JsonLd data={inaugurationEventJsonLd()} /> : null}

      <PageHero
        eyebrow={past ? "Evento realizado" : "Inauguração Nova Vida"}
        title={event.name}
        description={
          past
            ? "Registro do primeiro encontro da Nova Vida — Igreja do Renascimento."
            : event.subtitle
        }
        image={event.heroImage.src}
        imageAlt={event.heroImage.alt}
        tone="photo"
        breadcrumbs={[
          { label: "Início", href: "/" },
          { label: "Inauguração" },
        ]}
        actions={
          past ? (
            <Button href="/cultos-e-encontros" variant="onDark">
              Ver programação
            </Button>
          ) : (
            <>
              <Button
                href={googleMapsSearchUrl()}
                variant="onDark"
                target="_blank"
                rel="noopener noreferrer"
              >
                Como chegar
              </Button>
              <Button
                href={whatsappLink("inauguration")}
                variant="secondary"
                target="_blank"
                rel="noopener noreferrer"
                className="border-ivory/45 text-ivory hover:bg-ivory/10"
              >
                WhatsApp
              </Button>
            </>
          )
        }
      />

      <section className="section-pad">
        <Container className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div>
            <p className="font-display text-2xl italic text-olive">
              {institution.name}
            </p>
            <h2 className="mt-4 font-display text-[length:var(--text-3xl)]">
              Um novo começo para nossas famílias
            </h2>
            {(past
              ? [event.longDescription[0], "A inauguração aconteceu em 6 de dezembro de 2026, às 18h. Consulte a programação semanal e venha participar dos próximos encontros."]
              : event.longDescription
            ).map((paragraph) => (
              <p
                key={paragraph.slice(0, 24)}
                className="mt-4 text-[length:var(--text-lg)] leading-relaxed text-muted"
              >
                {paragraph}
              </p>
            ))}
            <p className="mt-6 font-display text-xl italic text-ink">
              {event.welcome}
            </p>

            <blockquote className="mt-8 rounded-2xl border border-sand bg-surface-elevated px-5 py-5">
              <p className="font-display text-2xl italic text-ink">
                “{event.verse.text}”
              </p>
              <footer className="mt-2 text-sm font-semibold text-olive">
                — {event.verse.reference}
              </footer>
            </blockquote>
          </div>

          <aside className="rounded-[1.5rem] border border-sand bg-[color-mix(in_srgb,var(--color-sand)_22%,var(--color-ivory))] p-6 sm:p-8">
            <h2 className="font-display text-2xl">Informações práticas</h2>
            <dl className="mt-5 space-y-4 text-sm sm:text-base">
              <div>
                <dt className="font-bold uppercase tracking-wider text-olive text-xs">
                  Data
                </dt>
                <dd className="mt-1 font-semibold text-ink">{event.dateLabel}</dd>
              </div>
              <div>
                <dt className="font-bold uppercase tracking-wider text-olive text-xs">
                  Horário
                </dt>
                <dd className="mt-1 font-semibold text-ink">{event.timeLabel}</dd>
              </div>
              <div>
                <dt className="font-bold uppercase tracking-wider text-olive text-xs">
                  Local
                </dt>
                <dd className="mt-1 font-semibold text-ink">{LOCATION.formatted}</dd>
              </div>
            </dl>

            {!past ? (
              <div className="mt-7 flex flex-col gap-3">
                <Button
                  href={googleMapsSearchUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Abrir no Google Maps
                </Button>
                <Button
                  href={whatsappLink("inauguration")}
                  variant="secondary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Conversar pelo WhatsApp
                </Button>
                <a
                  href={inaugurationIcsDataUri()}
                  download="nova-vida-inauguracao-2026.ics"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-[color-mix(in_srgb,var(--color-olive)_45%,var(--color-sand))] px-6 py-3 text-base font-semibold text-ink transition hover:bg-[color-mix(in_srgb,var(--color-sage)_22%,transparent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--focus-ring)]"
                >
                  Adicionar ao calendário
                </a>
                <ShareInviteButton />
              </div>
            ) : (
              <div className="mt-6 space-y-3">
                <p className="text-sm text-muted">Este encontro já foi realizado.</p>
                <Button href="/cultos-e-encontros">Ver cultos da semana</Button>
              </div>
            )}
          </aside>
        </Container>
      </section>

      <section className="surface-sand section-pad">
        <Container>
          <div className="relative mx-auto aspect-[16/9] max-w-4xl overflow-hidden rounded-[1.5rem]">
            <Image
              src={event.heroImage.src}
              alt={event.heroImage.alt}
              fill
              className="object-cover object-[70%_center]"
              sizes="(max-width: 896px) 100vw, 896px"
            />
          </div>
          <p className="mx-auto mt-4 max-w-3xl text-center text-sm text-muted">
            Imagem ilustrativa da campanha de inauguração — não representa
            fotografia das instalações físicas.
          </p>
        </Container>
      </section>
    </>
  );
}

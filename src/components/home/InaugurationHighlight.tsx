import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { googleMapsSearchUrl, whatsappLink } from "@/content/contact";
import { inaugurationCampaign } from "@/content/inauguration";

export function InaugurationHighlight() {
  const event = inaugurationCampaign;

  return (
    <section
      id="inauguracao-destaque"
      className="border-b border-sand bg-[linear-gradient(135deg,color-mix(in_srgb,var(--color-olive)_12%,var(--color-ivory)),var(--color-ivory)_55%,color-mix(in_srgb,var(--color-sand)_40%,var(--color-ivory)))]"
    >
      <Container className="section-pad py-12 sm:py-14">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-olive">
              Próximo encontro
            </p>
            <h2 className="mt-3 font-display text-[length:var(--text-3xl)] text-ink sm:text-[length:var(--text-4xl)]">
              {event.name}
            </h2>
            <p className="mt-3 max-w-2xl text-[length:var(--text-lg)] text-muted">
              {event.subtitle} {event.welcome}
            </p>
            <dl className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-surface-elevated/80 px-4 py-3">
                <dt className="text-xs font-bold uppercase tracking-wider text-olive">
                  Quando
                </dt>
                <dd className="mt-1 font-semibold text-ink">{event.dateShort}</dd>
              </div>
              <div className="rounded-xl bg-surface-elevated/80 px-4 py-3">
                <dt className="text-xs font-bold uppercase tracking-wider text-olive">
                  Horário
                </dt>
                <dd className="mt-1 font-semibold text-ink">{event.timeLabel}</dd>
              </div>
              <div className="rounded-xl bg-surface-elevated/80 px-4 py-3">
                <dt className="text-xs font-bold uppercase tracking-wider text-olive">
                  Onde
                </dt>
                <dd className="mt-1 font-semibold text-ink">{event.location.short}</dd>
              </div>
            </dl>
          </div>
          <div className="flex flex-col gap-3">
            <Button href={event.path} size="lg">
              Ver convite completo
            </Button>
            <Button
              href={googleMapsSearchUrl()}
              variant="secondary"
              size="lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              Como chegar
            </Button>
            <Button
              href={whatsappLink("inauguration")}
              variant="ghost"
              size="lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp da inauguração
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

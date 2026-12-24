import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { googleMapsSearchUrl, LOCATION, whatsappLink } from "@/content/contact";
import {
  inaugurationCampaign,
  isInaugurationCampaignActive,
} from "@/content/inauguration";
import { getMeetings } from "@/lib/content";

export function MeetingsSection() {
  const meetings = getMeetings();
  const campaign = isInaugurationCampaignActive();

  return (
    <section id="programacao" className="scroll-mt-[calc(var(--header-height)+1rem)] surface-sand py-12 sm:py-16">
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-[length:var(--text-4xl)]">
              Cultos da semana
            </h2>
            <p className="mt-2 text-muted">
              {campaign ? "Programação regular após a inauguração." : "Venha participar com sua família."}
            </p>
          </div>
          <Button href="/cultos-e-encontros" variant="secondary" size="sm">
            Ver detalhes dos encontros
          </Button>
        </div>

        {campaign ? (
          <div className="mt-6 rounded-xl border border-sand bg-surface-elevated p-5">
            <h3 className="font-display text-2xl">{inaugurationCampaign.name}</h3>
            <p className="mt-2 text-muted">{inaugurationCampaign.dateLabel} · {inaugurationCampaign.timeLabel}</p>
            <Button href={inaugurationCampaign.path} size="sm" className="mt-4">Ver convite</Button>
          </div>
        ) : null}

        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {meetings.map((meeting) => (
            <article
              key={meeting.id}
              className="flex flex-col rounded-[1.25rem] border border-sand border-t-4 border-t-olive bg-surface-elevated p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-bold uppercase tracking-wider text-sm text-ink">{meeting.day}</p>
                <p className="rounded-full bg-sage/35 px-3 py-1 text-base font-bold text-ink">{meeting.time}</p>
              </div>
              <h3 className="mt-4 font-display text-[length:var(--text-2xl)]">{meeting.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{meeting.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-4 rounded-[1.25rem] border border-sand bg-ivory p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-bold text-ink">Onde nos encontrar</p>
            <p className="mt-1 text-muted">{LOCATION.formatted}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href={googleMapsSearchUrl()} size="sm" target="_blank" rel="noopener noreferrer">
              Como chegar
            </Button>
            <Button href={whatsappLink("visit")} variant="secondary" size="sm" target="_blank" rel="noopener noreferrer">
              Falar no WhatsApp
            </Button>
          </div>
        </div>
        <p className="mt-4 text-sm text-muted">Em caso de feriados ou programação especial, confirme os horários pelo WhatsApp.</p>
      </Container>
    </section>
  );
}

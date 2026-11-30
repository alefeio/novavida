import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { whatsappLink } from "@/content/contact";
import {
  inaugurationCampaign,
  isInaugurationCampaignActive,
} from "@/content/inauguration";
import { media } from "@/content/media";
import { getMeetings } from "@/lib/content";

export function MeetingsSection() {
  const meetings = getMeetings();
  const campaign = isInaugurationCampaignActive();

  return (
    <section className="relative isolate overflow-hidden section-pad">
      <Image
        src={media.culto.src}
        alt=""
        fill
        className="object-cover opacity-[0.14]"
        sizes="100vw"
        aria-hidden
      />
      <div className="absolute inset-0 bg-[color-mix(in_srgb,var(--color-sand)_45%,var(--color-ivory))]" />

      <Container className="relative">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-start">
          <div>
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-olive sm:text-xs">
              Cultos e encontros
            </p>
            <h2 className="mt-3 font-display text-[length:var(--text-4xl)]">
              Programação da Nova Vida
            </h2>
            <p className="mt-4 text-[length:var(--text-lg)] text-muted">
              {campaign
                ? "A programação recorrente entra em vigor após a inauguração. Até lá, o destaque é o 1º Encontro das Famílias com Deus."
                : "Horários confirmados para a vida comunitária da igreja."}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="/cultos-e-encontros">Ver agenda completa</Button>
              <Button
                href={whatsappLink("visit")}
                variant="secondary"
                target="_blank"
                rel="noopener noreferrer"
              >
                Tirar dúvidas no WhatsApp
              </Button>
            </div>
          </div>

          <div className="space-y-3">
            {campaign ? (
              <article className="rounded-[1.25rem] border border-olive/35 bg-olive px-5 py-5 text-on-brand">
                <p className="text-xs font-bold uppercase tracking-wider text-sage">
                  Evento especial
                </p>
                <h3 className="mt-2 font-display text-2xl">
                  {inaugurationCampaign.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-on-brand/90">
                  {inaugurationCampaign.dateLabel} · {inaugurationCampaign.timeLabel}
                </p>
                <p className="mt-1 text-sm text-on-brand/85">
                  {inaugurationCampaign.location.short}
                </p>
                <Button
                  href={inaugurationCampaign.path}
                  variant="onDark"
                  size="sm"
                  className="mt-4"
                >
                  Saiba mais
                </Button>
              </article>
            ) : null}

            {meetings.map((meeting) => (
              <article
                key={meeting.id}
                className="rounded-[1.25rem] border border-[color-mix(in_srgb,var(--color-sand)_75%,var(--color-olive))] bg-surface-elevated/95 px-5 py-5 backdrop-blur-sm"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    {meeting.day ? (
                      <p className="text-xs font-bold uppercase tracking-wider text-olive">
                        {meeting.day}
                      </p>
                    ) : null}
                    <h3 className="font-display text-2xl">{meeting.title}</h3>
                  </div>
                  {meeting.time ? (
                    <span className="rounded-full bg-sage/35 px-3 py-1 text-sm font-bold text-olive">
                      {meeting.time}
                    </span>
                  ) : null}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                  {meeting.description}
                </p>
                {meeting.location ? (
                  <p className="mt-3 text-sm text-ink">{meeting.location}</p>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

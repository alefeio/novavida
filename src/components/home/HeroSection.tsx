import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { googleMapsSearchUrl, LOCATION, whatsappLink } from "@/content/contact";
import {
  inaugurationCampaign,
  isInaugurationCampaignActive,
} from "@/content/inauguration";
import { institution } from "@/content/institution";
import { media } from "@/content/media";

export function HeroSection() {
  if (isInaugurationCampaignActive()) {
    return <InaugurationHero />;
  }
  return <InstitutionalHero />;
}

function InaugurationHero() {
  const event = inaugurationCampaign;

  return (
    <section className="relative isolate overflow-hidden">
      {/* Um único H1 acessível; os títulos visuais abaixo são apresentacionais */}
      <h1 className="sr-only">{event.name}</h1>
      <p className="sr-only">
        {event.eyebrow}. {event.dateShort}. Às {event.timeLabel}.{" "}
        {event.location.short}. “{event.verse.text}” — {event.verse.reference}
      </p>

      {/* Desktop / tablet: imagem full-bleed com texto à esquerda */}
      <div className="relative hidden min-h-[min(88vh,52rem)] sm:block sm:min-h-[min(90vh,54rem)]">
        <Image
          src={event.heroImage.src}
          alt=""
          fill
          priority
          className="object-cover object-[72%_center] lg:object-[68%_center]"
          sizes="100vw"
        />
        {/* Overlay leve — contraste só na zona do texto (esquerda) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(100deg,color-mix(in_srgb,var(--color-graphite)_78%,transparent)_0%,color-mix(in_srgb,var(--color-graphite)_48%,transparent)_34%,color-mix(in_srgb,var(--color-olive)_18%,transparent)_58%,transparent_78%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-[min(100%,36rem)] bg-[radial-gradient(ellipse_at_left_center,color-mix(in_srgb,var(--color-graphite)_45%,transparent)_0%,transparent_70%)]"
        />

        <Container className="relative flex min-h-[min(88vh,52rem)] items-center pb-16 pt-[calc(var(--header-height)+1.25rem)] sm:min-h-[min(90vh,54rem)] lg:pb-20">
          <div className="hero-copy max-w-[28rem] animate-fade-up lg:max-w-[34rem]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-6 -inset-y-8 -z-10 rounded-[1.75rem] bg-[linear-gradient(155deg,color-mix(in_srgb,var(--color-graphite)_55%,transparent)_0%,color-mix(in_srgb,var(--color-olive)_28%,transparent)_50%,transparent_100%)]"
            />
            <p
              aria-hidden="true"
              className="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-gold sm:text-[0.7rem] sm:tracking-[0.2em]"
            >
              {event.eyebrow}
            </p>
            <p
              aria-hidden="true"
              className="hero-title mt-4 font-display text-[clamp(2.1rem,5.2vw,3.75rem)] leading-[1.08] text-[#f6f2e8] [text-shadow:0_1px_2px_color-mix(in_srgb,var(--color-graphite)_50%,transparent),0_10px_32px_color-mix(in_srgb,var(--color-graphite)_30%,transparent)]"
            >
              {event.name}
            </p>
            <p className="mt-3 font-display text-[clamp(1.2rem,2.8vw,1.65rem)] italic leading-snug text-[#f6f2e8]/95">
              {event.subtitle}
            </p>
            <p className="mt-4 max-w-xl text-[clamp(0.95rem,2vw,1.1rem)] leading-relaxed text-[#f6f2e8]/92">
              {event.description}
            </p>
            <ul className="mt-6 space-y-1.5 text-sm font-semibold text-[#f6f2e8] sm:text-base">
              <li>{event.dateShort}</li>
              <li>Às {event.timeLabel}</li>
              <li>{event.location.short}</li>
            </ul>
            <p className="mt-4 font-display text-lg italic text-gold">
              {event.welcome}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button
                href={googleMapsSearchUrl()}
                variant="onDark"
                size="lg"
                target="_blank"
                rel="noopener noreferrer"
              >
                Como chegar
              </Button>
              <Button
                href={whatsappLink("inauguration")}
                variant="secondary"
                size="lg"
                target="_blank"
                rel="noopener noreferrer"
                className="border-[#f6f2e8]/55 bg-transparent text-[#f6f2e8] hover:bg-[#f6f2e8]/12"
              >
                Fale conosco pelo WhatsApp
              </Button>
            </div>
          </div>
        </Container>
      </div>

      {/* Mobile: imagem + bloco textual separado para legibilidade */}
      <div className="sm:hidden">
        <div className="relative aspect-[4/5] max-h-[70vh] w-full overflow-hidden">
          <Image
            src={event.heroImage.src}
            alt={event.heroImage.alt}
            fill
            priority
            className="object-cover object-[70%_42%]"
            sizes="100vw"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ivory via-ivory/50 to-transparent"
          />
        </div>
        <div className="bg-[linear-gradient(180deg,color-mix(in_srgb,var(--color-sand)_28%,var(--color-ivory)),var(--color-ivory))] px-4 pb-10 pt-2">
          <p
            aria-hidden="true"
            className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-olive"
          >
            {event.eyebrow}
          </p>
          <p
            aria-hidden="true"
            className="mt-3 font-display text-[clamp(1.85rem,8vw,2.45rem)] leading-[1.1] text-ink"
          >
            {event.name}
          </p>
          <p className="mt-2 font-display text-xl italic text-olive">
            {event.subtitle}
          </p>
          <p className="mt-3 text-base leading-relaxed text-muted">
            {event.description}
          </p>
          <ul className="mt-5 space-y-1 font-semibold text-ink">
            <li>{event.dateShort}</li>
            <li>Às {event.timeLabel}</li>
            <li>{event.location.short}</li>
          </ul>
          <p className="mt-4 font-display text-lg italic text-olive">
            {event.welcome}
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <Button
              href={googleMapsSearchUrl()}
              variant="primary"
              size="lg"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full"
            >
              Como chegar
            </Button>
            <Button
              href={whatsappLink("inauguration")}
              variant="secondary"
              size="lg"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full"
            >
              Fale conosco pelo WhatsApp
            </Button>
          </div>
          <blockquote className="mt-6 border-l-2 border-olive/40 pl-4 font-display text-base italic text-ink">
            “{event.verse.text}”
            <footer className="mt-1 text-sm not-italic text-muted">
              — {event.verse.reference}
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}

function InstitutionalHero() {
  return (
    <section className="relative isolate overflow-hidden">
      <Image
        src={media.hero.src}
        alt={media.hero.alt}
        fill
        priority
        className="object-cover object-[60%_center]"
        sizes="100vw"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(105deg,rgba(24,30,24,0.90)_0%,rgba(30,36,26,0.80)_47%,rgba(33,40,28,0.40)_100%)]" />

      <Container className="relative flex min-h-[25rem] items-center py-12 sm:min-h-[29rem] sm:py-16 lg:min-h-[32rem]">
        <div className="hero-copy-support max-w-[38rem] text-ivory">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-sage sm:tracking-[0.2em]">
            {institution.name}
          </p>
          <h1 className="hero-title mt-4 font-display text-[clamp(2.6rem,7vw,4.5rem)] leading-[1.05]">
            {institution.tagline}
          </h1>
          <p className="mt-5 max-w-xl text-[length:var(--text-lg)] leading-relaxed text-ivory">
            Um lugar para você e sua família crescerem na fé, conhecerem a Palavra de Deus
            e caminharem em comunhão.
          </p>
          <p className="mt-5 text-sm font-semibold text-ivory sm:text-base">
            {LOCATION.short}
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href="#programacao" variant="onDark" size="lg">
              Ver horários dos cultos
            </Button>
            <Button
              href={googleMapsSearchUrl()}
              variant="secondary"
              size="lg"
              target="_blank"
              rel="noopener noreferrer"
              className="border-ivory/65 bg-transparent text-ivory hover:bg-ivory/15"
            >
              Como chegar
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

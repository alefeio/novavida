import { LocationActions } from "@/components/location/LocationActions";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { INSTAGRAM, LOCATION, WHATSAPP, whatsappLink } from "@/content/contact";
import { getInstitution, getMeetings } from "@/lib/content";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Contato",
  description:
    "Fale com a Nova Vida pelo WhatsApp e confira endereço e horários dos encontros em Belém.",
  path: "/contato",
});

export default function ContatoPage() {
  const institution = getInstitution();
  const meetings = getMeetings();

  return (
    <>
      <PageHero
        eyebrow="Contato"
        title="Fale com a Nova Vida"
        description="Entre em contato, acompanhe as novidades e encontre nossa igreja em Belém."
        compact
        breadcrumbs={[
          { label: "Início", href: "/" },
          { label: "Contato" },
        ]}
      />

      <section className="section-pad">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl">Informações institucionais</h2>
            <p className="mt-4 text-[length:var(--text-lg)] text-muted">
              {institution.name}
            </p>
            <p className="mt-2 font-display text-xl italic text-olive">
              {institution.tagline}
            </p>

            <dl className="mt-8 space-y-4">
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-olive">
                  WhatsApp
                </dt>
                <dd className="mt-1 text-lg font-semibold text-ink">
                  <a href={whatsappLink("general")} target="_blank" rel="noopener noreferrer" className="underline decoration-sage underline-offset-4">{WHATSAPP.display}</a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-olive">
                  Endereço
                </dt>
                <dd className="mt-1 text-lg font-semibold text-ink">
                  {LOCATION.formatted}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-olive">Instagram</dt>
                <dd className="mt-1 text-lg font-semibold text-ink">
                  <a href={INSTAGRAM.url} target="_blank" rel="noopener noreferrer" className="underline decoration-sage underline-offset-4">{INSTAGRAM.handle}</a>
                </dd>
              </div>
            </dl>

            <div className="mt-8">
              <LocationActions
                whatsappMessage="general"
                whatsappLabel="Conversar no WhatsApp"
                mapsLabel="Como chegar"
              />
            </div>
          </div>

          <div className="rounded-[1.5rem] border border-sand bg-surface-elevated p-6 sm:p-8">
            <h2 className="font-display text-2xl">Horários dos encontros</h2>
            <ul className="mt-6 space-y-4">
              {meetings.map((meeting) => (
                <li key={meeting.id}>
                  <p className="text-xs font-bold uppercase tracking-wider text-olive">
                    {meeting.day}
                  </p>
                  <p className="mt-1 font-display text-xl">{meeting.title}</p>
                  <p className="font-semibold text-ink">{meeting.time}</p>
                </li>
              ))}
            </ul>
            <Button
              href={whatsappLink("visit")}
              className="mt-8"
              target="_blank"
              rel="noopener noreferrer"
            >
              Pedir orientação no WhatsApp
            </Button>
            <p className="mt-4 text-sm text-muted">
              As conversas pelo WhatsApp não são armazenadas automaticamente
              neste site.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}

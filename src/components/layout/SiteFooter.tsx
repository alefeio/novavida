import Link from "next/link";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { INSTAGRAM, LOCATION, WHATSAPP, googleMapsSearchUrl, whatsappLink } from "@/content/contact";
import { institution } from "@/content/institution";
import { footerNavigation } from "@/content/navigation";
import { getMeetings } from "@/lib/content";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[color-mix(in_srgb,var(--color-sand)_80%,var(--color-olive))] bg-[color-mix(in_srgb,var(--color-sand)_35%,var(--color-ivory))]">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_repeat(3,1fr)]">
          <div>
            <BrandLogo size="footer" />
            <p className="mt-5 max-w-sm font-display text-xl italic text-ink">
              {institution.tagline}
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
              {institution.mission}
            </p>
            <div className="mt-6 space-y-2 text-sm text-ink">
              <p>
                <span className="font-semibold">Endereço:</span>{" "}
                {LOCATION.formatted}
              </p>
              <p>
                <span className="font-semibold">WhatsApp:</span> {WHATSAPP.display}
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <Button
                href={googleMapsSearchUrl()}
                size="sm"
                variant="secondary"
                target="_blank"
                rel="noopener noreferrer"
              >
                Como chegar
              </Button>
              <Button
                href={whatsappLink("general")}
                size="sm"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </Button>
              <Button href={INSTAGRAM.url} variant="secondary" size="sm" target="_blank" rel="noopener noreferrer">
                Instagram
              </Button>
            </div>
          </div>

          {footerNavigation.map((group) => (
            <div key={group.title}>
              <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-olive">
                {group.title}
              </h2>
              <ul className="mt-4 space-y-2">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm font-medium text-ink hover:text-olive"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-olive">Cultos da semana</h2>
            <ul className="mt-4 space-y-3 text-sm text-ink">
              {getMeetings().map((meeting) => (
                <li key={meeting.id}>
                  <p className="font-bold">{meeting.day} · {meeting.time}</p>
                  <p>{meeting.title}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 grid gap-4 border-t border-sand pt-8 sm:grid-cols-[1fr_auto] sm:items-end">
          <p className="text-sm text-muted">
            © {year} {institution.shortName}. Todos os direitos reservados.
          </p>
          <p className="text-sm text-muted">Belém — PA</p>
        </div>
      </Container>
    </footer>
  );
}

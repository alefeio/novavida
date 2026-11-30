import { Button } from "@/components/ui/Button";
import { googleMapsSearchUrl, LOCATION, whatsappLink } from "@/content/contact";

type Props = {
  className?: string;
  whatsappMessage?: "general" | "inauguration" | "visit";
  mapsLabel?: string;
  whatsappLabel?: string;
};

export function LocationActions({
  className,
  whatsappMessage = "visit",
  mapsLabel = "Como chegar",
  whatsappLabel = "WhatsApp",
}: Props) {
  return (
    <div className={className ?? "flex flex-col gap-3 sm:flex-row sm:flex-wrap"}>
      <Button
        href={googleMapsSearchUrl()}
        variant="primary"
        size="lg"
        target="_blank"
        rel="noopener noreferrer"
      >
        {mapsLabel}
      </Button>
      <Button
        href={whatsappLink(whatsappMessage)}
        variant="secondary"
        size="lg"
        target="_blank"
        rel="noopener noreferrer"
      >
        {whatsappLabel}
      </Button>
      <p className="w-full text-sm text-muted sm:basis-full">{LOCATION.formatted}</p>
    </div>
  );
}

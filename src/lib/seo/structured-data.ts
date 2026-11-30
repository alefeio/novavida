import { LOCATION, WHATSAPP } from "@/content/contact";
import { inaugurationCampaign } from "@/content/inauguration";
import { institution } from "@/content/institution";
import { absoluteUrl, PRODUCTION_CANONICAL_ORIGIN } from "@/lib/site/canonical";

export function churchJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Church",
    name: institution.name,
    alternateName: institution.shortName,
    description: institution.mission,
    url: PRODUCTION_CANONICAL_ORIGIN,
    telephone: WHATSAPP.e164,
    address: {
      "@type": "PostalAddress",
      streetAddress: LOCATION.streetAddress,
      addressLocality: LOCATION.addressLocality,
      addressRegion: LOCATION.addressRegion,
      addressCountry: LOCATION.addressCountry,
    },
  };
}

export function inaugurationEventJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: inaugurationCampaign.name,
    description: inaugurationCampaign.share.description,
    startDate: inaugurationCampaign.startsAtIso,
    endDate: inaugurationCampaign.endsAtIso,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    image: [absoluteUrl(inaugurationCampaign.ogImage.src)],
    url: absoluteUrl(inaugurationCampaign.path),
    location: {
      "@type": "Place",
      name: institution.shortName,
      address: {
        "@type": "PostalAddress",
        streetAddress: LOCATION.streetAddress,
        addressLocality: LOCATION.addressLocality,
        addressRegion: LOCATION.addressRegion,
        addressCountry: LOCATION.addressCountry,
      },
    },
    organizer: {
      "@type": "Church",
      name: institution.name,
      url: PRODUCTION_CANONICAL_ORIGIN,
    },
    isAccessibleForFree: true,
  };
}

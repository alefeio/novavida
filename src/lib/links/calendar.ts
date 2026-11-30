import { inaugurationCampaign } from "@/content/inauguration";

function toIcsUtc(isoLocalOffset: string): string {
  const d = new Date(isoLocalOffset);
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}` +
    `T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`
  );
}

/** Gera conteúdo .ics do culto de inauguração (UTC). */
export function buildInaugurationIcs(): string {
  const uid = `${inaugurationCampaign.id}@novavida-navy.vercel.app`;
  const stamp = toIcsUtc(new Date().toISOString());
  const start = toIcsUtc(inaugurationCampaign.startsAtIso);
  const end = toIcsUtc(inaugurationCampaign.endsAtIso);
  const summary = inaugurationCampaign.name;
  const description = `${inaugurationCampaign.subtitle} ${inaugurationCampaign.welcome}`;
  const location = inaugurationCampaign.location.formatted;

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Nova Vida//Inauguracao 2026//PT",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${escapeIcs(summary)}`,
    `DESCRIPTION:${escapeIcs(description)}`,
    `LOCATION:${escapeIcs(location)}`,
    `URL:https://novavida-navy.vercel.app${inaugurationCampaign.path}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

function escapeIcs(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\n/g, "\\n");
}

export function inaugurationIcsDataUri(): string {
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(buildInaugurationIcs())}`;
}

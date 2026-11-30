import Link from "next/link";
import { inaugurationCampaign } from "@/content/inauguration";

export function CampaignBanner() {
  return (
    <div className="relative z-50 border-b border-[color-mix(in_srgb,var(--color-olive)_35%,var(--color-sand))] bg-olive text-on-brand">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-2 px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6">
        <p className="text-sm leading-snug sm:text-[0.9375rem]">
          {inaugurationCampaign.bannerText}
        </p>
        <Link
          href={inaugurationCampaign.path}
          className="shrink-0 rounded-full bg-ivory px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide text-olive transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
        >
          Saiba mais
        </Link>
      </div>
    </div>
  );
}

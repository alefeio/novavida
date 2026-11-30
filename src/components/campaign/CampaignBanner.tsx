import Link from "next/link";
import { inaugurationCampaign } from "@/content/inauguration";

export function CampaignBanner() {
  return (
    <div className="relative z-50 border-b border-[color-mix(in_srgb,var(--color-olive)_35%,var(--color-sand))] bg-olive text-on-brand">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2 sm:gap-4 sm:px-6 sm:py-2.5">
        <p className="min-w-0 text-[0.8125rem] leading-snug sm:text-[0.9375rem]">
          <span className="sm:hidden">
            Inauguração — 6 de dezembro, 18h. Venha com sua família!
          </span>
          <span className="hidden sm:inline">
            {inaugurationCampaign.bannerText}
          </span>
        </p>
        <Link
          href={inaugurationCampaign.path}
          className="shrink-0 rounded-full bg-ivory px-3 py-1.5 text-[0.6875rem] font-bold uppercase tracking-wide text-olive transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] sm:px-3.5 sm:text-xs"
        >
          Saiba mais
        </Link>
      </div>
    </div>
  );
}

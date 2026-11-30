import { CommunitySection } from "@/components/home/CommunitySection";
import { HeroSection } from "@/components/home/HeroSection";
import { InaugurationHighlight } from "@/components/home/InaugurationHighlight";
import { InviteSection } from "@/components/home/InviteSection";
import { MeetingsSection } from "@/components/home/MeetingsSection";
import { MissionSection } from "@/components/home/MissionSection";
import { PrayerSection } from "@/components/home/PrayerSection";
import { WelcomeSection } from "@/components/home/WelcomeSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { SectionDivider } from "@/components/ui/SectionDivider";
import {
  inaugurationCampaign,
  isInaugurationCampaignActive,
} from "@/content/inauguration";
import { institution } from "@/content/institution";
import { createPageMetadata, defaultDescription } from "@/lib/seo/metadata";
import {
  churchJsonLd,
  inaugurationEventJsonLd,
} from "@/lib/seo/structured-data";

const campaign = isInaugurationCampaignActive();

export const metadata = createPageMetadata({
  title: campaign ? inaugurationCampaign.share.title : institution.name,
  description: campaign
    ? inaugurationCampaign.share.description
    : defaultDescription,
  path: "/",
  imagePath: campaign
    ? inaugurationCampaign.ogImage.src
    : undefined,
  imageAlt: campaign ? inaugurationCampaign.ogImage.alt : undefined,
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={churchJsonLd()} />
      {campaign ? <JsonLd data={inaugurationEventJsonLd()} /> : null}
      <HeroSection />
      {campaign ? <InaugurationHighlight /> : null}
      <WelcomeSection />
      <SectionDivider />
      <MissionSection />
      <MeetingsSection />
      <CommunitySection />
      <PrayerSection />
      <InviteSection />
    </>
  );
}

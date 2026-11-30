"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { inaugurationCampaign } from "@/content/inauguration";
import { PRODUCTION_CANONICAL_ORIGIN } from "@/lib/site/canonical";

export function ShareInviteButton() {
  const [status, setStatus] = useState<string | null>(null);
  const url = `${PRODUCTION_CANONICAL_ORIGIN}${inaugurationCampaign.path}`;
  const text = `${inaugurationCampaign.name} — ${inaugurationCampaign.dateShort}, às ${inaugurationCampaign.timeLabel}. ${inaugurationCampaign.welcome}`;

  async function share() {
    setStatus(null);
    try {
      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share({
          title: inaugurationCampaign.share.title,
          text,
          url,
        });
        setStatus("Convite compartilhado.");
        return;
      }
      await navigator.clipboard.writeText(`${text}\n${url}`);
      setStatus("Link do convite copiado.");
    } catch {
      setStatus("Não foi possível compartilhar agora. Copie o link da página.");
    }
  }

  return (
    <div>
      <Button type="button" variant="secondary" size="lg" onClick={share}>
        Compartilhar o convite
      </Button>
      {status ? (
        <p role="status" className="mt-2 text-sm text-muted">
          {status}
        </p>
      ) : null}
    </div>
  );
}

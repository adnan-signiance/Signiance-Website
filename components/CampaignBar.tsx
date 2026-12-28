"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CAMPAIGN } from "@/lib/campaign";
import "../app/campaign.css";

/** One line about the running campaign, above the nav. It scrolls away with the page; the nav stays. */
export default function CampaignBar() {
  const pathname = usePathname();
  if (!CAMPAIGN || pathname === CAMPAIGN.href) return null;
  return (
    <aside className="cbar" aria-label="Current offer">
      <p>
        <span className="cbar-offer">{CAMPAIGN.offer}</span> <span className="cbar-note">{CAMPAIGN.note}</span>
      </p>
      <Link href={CAMPAIGN.href} className="cbar-go">
        {CAMPAIGN.action}
      </Link>
    </aside>
  );
}

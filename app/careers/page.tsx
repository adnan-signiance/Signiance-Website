import type { Metadata } from "next";
import Link from "next/link";
import BoardPage from "@/components/board/BoardPage";
import { Action, BoardHero, BoardSection, Tile } from "@/components/board/kit";
import { HandoverArt, MeetingArt, OnCallArt, ScopeArt } from "@/components/iso/art";
import { contactEmail } from "@/lib/data";

export const metadata: Metadata = {
  title: "Careers",
  description: "We're not hiring publicly yet, but we're always open to hearing from senior cloud and AI engineers.",
  // No open roles listed yet, so this is thin content. Kept out of the index
  // until there is a real vacancy to rank for.
  robots: { index: false, follow: true },
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return (
    <BoardPage>
      <BoardHero
        title="Open roles, when we have them"
        art={OnCallArt}
        tone="volt"
        lead={
          <p>
            We&apos;re not hiring publicly yet, but we&apos;re always open to hearing from senior cloud and AI engineers.
            Write to {contactEmail} with what you&apos;ve shipped. We read every note.
          </p>
        }
      >
        <Action href={`mailto:${contactEmail}?subject=${encodeURIComponent("What I've shipped")}`}>Email us</Action>
        <Link href="/case-studies" className="hv-link hv-link--line">
          See what the team has delivered
        </Link>
      </BoardHero>

      <BoardSection id="how" title="How the team works">
        <div className="bd-row">
          <Tile
            title="Whoever scopes it, builds it"
            body="No pyramid staffing. The people on the first call are the people who do the work."
            tone="pine"
            art={MeetingArt}
            className="bd-c4"
          />
          <Tile
            title="Every job starts with a number"
            body="We write down what better looks like, using a figure the client's team already tracks."
            tone="pale"
            art={ScopeArt}
            i={1}
            className="bd-c4"
          />
          <Tile
            title="We plan our own exit"
            body="Success is the client's team running it without us. We stay available; we don't stay necessary."
            tone="ink"
            art={HandoverArt}
            i={2}
            className="bd-c4"
          />
        </div>
      </BoardSection>
    </BoardPage>
  );
}

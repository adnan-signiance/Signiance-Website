import type { Metadata } from "next";
import Link from "next/link";
import "../readiness.css";
import JsonLd from "@/components/JsonLd";
import BoardPage from "@/components/board/BoardPage";
import { BoardClose, BoardHero, BoardSection, Checks, later, Tile, type Art, type Tone } from "@/components/board/kit";
import { CostsArt, EvalsArt, GuardrailsArt, LampArt, MonitoringArt } from "@/components/iso/art";
import ReadinessProof from "@/components/ReadinessProof";
import ReadinessQuiz from "@/components/ReadinessQuiz";
import { bookingPromise } from "@/lib/data";
import { BANDS, PILLARS } from "@/lib/readiness";
import { breadcrumbSchema, jsonLdGraph, organizationSchema } from "@/lib/schema";

const title = "AI production readiness check";
const description =
  "Ten questions, five minutes. Score your AI system on reliability, evals, observability, cost and security, and see what to fix first. Free, no email needed.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/readiness" },
  openGraph: {
    title: `${title} · Signiance`,
    description,
    url: "/readiness",
    images: [{ url: "/media/og-image.png", width: 1200, height: 630, alt: "Signiance" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} · Signiance`,
    description,
    images: ["/media/og-image.png"],
  },
};

/** One drawing per area, in the order of PILLARS: the same five stops the home page's line runs through. */
const AREA: { art: Art; tone: Tone }[] = [
  { art: LampArt, tone: "pine" },
  { art: EvalsArt, tone: "pale" },
  { art: MonitoringArt, tone: "ink" },
  { art: CostsArt, tone: "volt" },
  { art: GuardrailsArt, tone: "mid" },
];
const BAND: Tone[] = ["pale", "mid", "pine"];

const questions = [
  {
    q: "Is it free?",
    a: "Yes. There is nothing to buy and nothing to sign up for.",
  },
  {
    q: "Do I need to give my email?",
    a: "No. You see your whole score without it. If you want us to look at your answers, you can send them to us afterwards.",
  },
  {
    q: "What happens to my answers?",
    a: "They stay in your browser until you choose to send them. If you do, they go to our team by email and nowhere else.",
  },
  {
    q: "Is this an audit?",
    a: "No. It is ten questions you answer about your own system, so it shows where to look first. An audit looks at the system itself.",
  },
];

export default function ReadinessPage() {
  return (
    <BoardPage>
      <JsonLd
        json={jsonLdGraph(
          organizationSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: title, path: "/readiness" },
          ])
        )}
      />

      <BoardHero
        title="Is your AI ready for production?"
        lead={
          <>
            <p>Ten questions, five minutes. See where your pilot will break, and what to fix first.</p>
            <Checks
              items={[
                "A score out of 100, and one for each of five areas",
                "The two gaps most likely to hurt you, and what to do about each",
                "No email needed, and nothing leaves your browser unless you send it",
              ]}
            />
          </>
        }
        aside={<ReadinessQuiz />}
      />

      <BoardSection
        id="rc-areas"
        title="Five places an AI pilot breaks first"
        note={<p>They decide whether a pilot survives real users, and they are the five we build in when we take one to production.</p>}
      >
        <div className="bd-five">
          {PILLARS.map((p, i) => (
            <Tile key={p.id} title={p.name} body={p.checks} tone={AREA[i % 5].tone} art={AREA[i % 5].art} i={i} />
          ))}
        </div>
      </BoardSection>

      <BoardSection id="rc-score" title="What your score means">
        <div className="bd-row bd-steps3 bd-steps3--up">
          {BANDS.map((b, i) => (
            <div key={b.id} className={`bd-tile bd-band bd-t--${BAND[i % 3]} bd-c4`} data-r style={later(i)}>
              <p className="bd-band-n">{b.range}</p>
              <div className="bd-tile-text">
                <h3 className="hv-h3">{b.title}</h3>
                <p>{b.text}</p>
              </div>
            </div>
          ))}
        </div>
      </BoardSection>

      <ReadinessProof />

      <BoardSection id="rc-faq" title="Before you start">
        <div className="bd-qa">
          {questions.map((item, i) => (
            <Tile key={item.q} title={item.q} body={item.a} i={i % 2}>
              {item.q === "What happens to my answers?" ? (
                <p>
                  <Link href="/privacy" className="hv-link hv-link--line">
                    Privacy policy
                  </Link>
                </p>
              ) : null}
            </Tile>
          ))}
        </div>
      </BoardSection>

      <BoardClose title="Prefer to talk it through?" lead={`${bookingPromise} You leave with a scoped plan either way.`} />
    </BoardPage>
  );
}

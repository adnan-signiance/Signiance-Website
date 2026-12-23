import Image from "next/image";
import Section from "./home/Section";
import HomeFounder from "./home/HomeFounder";
import Figures from "./board/Figures";
import { Action, BoardClose, BoardHero, BoardSection, later, Tile, type Art, type Tone } from "./board/kit";
import { HandoverArt, MeetingArt, ScopeArt } from "./iso/art";
import { aboutClients, bookingPromise } from "@/lib/data";

// Each one is a commitment a client could hold us to, not an abstraction.
const values: { title: string; body: string; tone: Tone; span: string; art?: Art }[] = [
  {
    title: "We scope before we sell",
    body: "Week one is a fixed-fee audit that ends in a go or no-go. If the answer is no, we tell you and you keep the plan.",
    tone: "pine",
    span: "bd-c7",
    art: ScopeArt,
  },
  {
    title: "You own all of it",
    body: "Code, infrastructure, evals and runbook are yours from the first commit. Nothing proprietary you have to keep paying us for.",
    tone: "volt",
    span: "bd-c5",
    art: HandoverArt,
  },
  {
    title: "Whoever scopes it, builds it",
    body: "No pyramid staffing and no handover to a delivery team you have never met. The people on the call do the work.",
    tone: "pale",
    span: "bd-c4",
  },
  {
    title: "We measure against your number",
    body: "Every engagement starts by writing down what better looks like, using a figure your team already tracks.",
    tone: "mid",
    span: "bd-c4",
  },
  {
    title: "We plan our own exit",
    body: "Success is your team running it without us. We stay available; we don't stay necessary.",
    tone: "ink",
    span: "bd-c4",
  },
];

const whyUs: { title: string; body: string }[] = [
  { title: "Deep expertise", body: "Senior engineers only: no bench, no juniors learning on your invoice." },
  {
    title: "Proven approach",
    body: "The Thin Slice Method: one real workflow, scoped and shipped before we talk about anything bigger.",
  },
  {
    title: "Retained by choice, not by lock-in",
    body: "Most clients keep a standing pod once the first outcome lands. Rolling, thirty days' notice, cancel when it stops paying for itself.",
  },
  {
    title: "Cloud and AI, one roof",
    body: "Cloud foundations and agentic AI under one team, not two vendors who don't talk to each other.",
  },
];

/** About: who we are, what it has added up to, for whom, and what a client can hold us to. */
export default function AboutContent() {
  return (
    <>
      <BoardHero
        title="The team that makes AI pilots real"
        art={MeetingArt}
        tone="mid"
        meta="Bengaluru and Rajkot"
        lead={
          <p>
            Senior cloud and AI engineers who believe most AI pilots fail for one reason: too much ceremony before
            anything real ships. We take the hard part off your shoulders and build alongside your team, not instead of
            it.
          </p>
        }
      >
        <Action href="/contact#book">Book a scoping call</Action>
      </BoardHero>

      <Figures />

      <BoardSection id="clients" title="Our teams have delivered inside">
        <ul className="bd-logos">
          {aboutClients.map((c, i) => (
            <li key={c.alt} data-r style={later(i % 3)}>
              <Image
                src={c.src}
                alt={c.alt}
                width={c.intrinsicWidth}
                height={c.intrinsicHeight}
                className={`hv-logo${c.src.includes("revdau") ? " hv-logo--flat" : c.src.includes("1300") ? " hv-logo--grey" : ""}`}
                style={{ "--lh": c.stripHeight / 44 } as React.CSSProperties}
              />
            </li>
          ))}
        </ul>
      </BoardSection>

      <Section board>
        <div className="bd-row">
          <div className="bd-tile bd-say bd-t--pine bd-c7" data-r>
            <h2 className="hv-h2">Our mission</h2>
            <p>
              Move businesses from cloud infrastructure to production AI, with solutions built for how they actually
              work, and a team that stays accountable for the outcome.
            </p>
          </div>
          <div className="bd-tile bd-say bd-t--pale bd-c5" data-r style={later(1)}>
            <h2 className="hv-h2">Our vision</h2>
            <p>To be the partner of choice for businesses turning cloud infrastructure into production AI, worldwide.</p>
          </div>
        </div>
      </Section>

      <HomeFounder />

      <BoardSection id="values" title="What you can hold us to">
        <div className="bd-row">
          {values.map((v, i) => (
            <Tile key={v.title} title={v.title} body={v.body} tone={v.tone} art={v.art} i={i % 3} className={v.span} />
          ))}
        </div>
      </BoardSection>

      <BoardSection id="why" title="Why work with us" tone="ink">
        <ul className="bd-why">
          {whyUs.map((w, i) => (
            <li key={w.title} data-r style={later(i % 2)}>
              <h3 className="hv-h3">{w.title}</h3>
              <p>{w.body}</p>
            </li>
          ))}
        </ul>
        <div className="bd-badges" data-r>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/aws-advanced-tier-partner.webp" alt="AWS Partner: Advanced Tier Services" width={92} height={92} style={{ height: 92, width: "auto" }} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/aws-well-architected-partner.webp" alt="AWS Partner: Well-Architected Partner Program" width={92} height={92} style={{ height: 92, width: "auto" }} />
        </div>
      </BoardSection>

      <BoardClose title="See how we'd scope your workflow" lead={`${bookingPromise} You leave with a scoped plan either way.`} />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { NavArrowRight } from "iconoir-react";
import BoardPage from "@/components/board/BoardPage";
import { Action, BoardClose, BoardHero, BoardSection, CaseTile, Checks, Drawing, later, Tile, type Art, type Tone } from "@/components/board/kit";
import CtaArrow from "@/components/CtaArrow";
import Section from "@/components/home/Section";
import Icon from "@/components/Icon";
import { CloudArt, ScopeArt, ShipArt, SliceArt, HandoverArt, AssistantArt } from "@/components/iso/art";
import JsonLd from "@/components/JsonLd";
import { bookingPromise, caseStudyEntries, services } from "@/lib/data";
import { breadcrumbSchema, faqSchema, jsonLdGraph, organizationSchema } from "@/lib/schema";
import { AWS_LEGAL, BUYER_ASKS, CREDITS, CREDITS_CHECKED, STAGES, STARTUP_CASES, startupDescription, startupFaqs, TROUBLES } from "@/lib/teamPages";
// After the board's own styles, which they add to.
import "../../product.css";
import "../../quick.css";
import "../../solutions.css";

const PATH = "/solutions/startups";

export const metadata: Metadata = {
  title: "AI and AWS help for startups",
  description: startupDescription,
  alternates: { canonical: PATH },
  openGraph: { title: "AI and AWS help for startups · Signiance", description: startupDescription, url: PATH, type: "website" },
};

const STAGE_ART: Record<string, { art: Art; tone: Tone }> = {
  idea: { art: SliceArt, tone: "pale" },
  live: { art: AssistantArt, tone: "volt" },
  growing: { art: CloudArt, tone: "mid" },
};
const CREDIT_TONE: Tone[] = ["volt", "soft", "pale"];

const WAYS = [
  { title: "Scope it", body: "One week, for a fixed fee. You get a plan, and the fee comes off the build if you go on.", art: ScopeArt, tone: "pale" },
  { title: "Build it", body: "Four to nine weeks with three or four senior engineers. You see it working every week.", art: ShipArt, tone: "pine" },
  { title: "Keep it", body: "Take the code and run it yourselves, or have us run it. Either way, you own it.", art: HandoverArt, tone: "volt" },
] as const;

const short = (slug: string) => services.find((s) => s.slug === slug)?.short;

export default function StartupsPage() {
  const cases = STARTUP_CASES.flatMap((slug) => caseStudyEntries.filter((c) => c.slug === slug));
  return (
    <BoardPage>
      <JsonLd
        json={jsonLdGraph(
          organizationSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Startups", path: PATH },
          ]),
          faqSchema(startupFaqs)
        )}
      />

      <BoardHero
        title="Your first AI feature, live"
        lead={<p>For startups: senior engineers who build it with you, set up AWS properly, and help you apply for the credits to pay for it.</p>}
        art={ShipArt}
        className="pr-hero"
      >
        <Link href="/contact#book" className="btn-hero-primary hv-press">
          <CtaArrow>Book a call</CtaArrow>
        </Link>
        <a href="#credits" className="btn-hero-outline btn-hero-soft hv-press">
          <CtaArrow>See the credits</CtaArrow>
        </a>
      </BoardHero>

      <BoardSection id="stage" title="Where are you now?">
        <fieldset className="sl-stage" data-r>
          <legend className="sr-only">Your stage</legend>
          <div className="qc-plans">
            {STAGES.map((s, i) => (
              <label key={s.id} className="qc-plan">
                <input type="radio" name="stage" id={`stage-${s.id}`} defaultChecked={i === 0} />
                <span className="qc-plan-n">{s.pick}</span>
              </label>
            ))}
          </div>
          {STAGES.map((s) => {
            const d = STAGE_ART[s.id];
            return (
              <div key={s.id} className={`sl-panel bd-t--${d.tone}`} data-stage={s.id}>
                <Drawing art={d.art} tone={d.tone} />
                <div className="sl-panel-text">
                  <h3 className="hv-h3">{s.title}</h3>
                  <p>{s.body}</p>
                  <Checks items={[...s.gets]} className="bd-checks--plain" />
                  <p>
                    <strong>To help pay for it:</strong> {s.money}.
                  </p>
                  <Action href={`/services/${s.practice}`} tone={d.tone}>
                    See {short(s.practice)}
                  </Action>
                </div>
              </div>
            );
          })}
        </fieldset>
      </BoardSection>

      <BoardSection id="troubles" title="What slows startups down">
        <ul className="bd-lanes">
          {TROUBLES.map((b, i) => (
            <li key={b.title} data-r style={later(i)}>
              <Link href={`/services/${b.practice}`} className="bd-lane">
                <h3 className="hv-h3">{b.title}</h3>
                <span>{b.body}</span>
                <span className="bd-lane-go">
                  {short(b.practice)}
                  <Icon as={NavArrowRight} size={18} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </BoardSection>

      <BoardSection id="credits" title="Credits you can apply for" note={<p>We help you pick the right one and apply. AWS decides.</p>}>
        <div className="bd-row">
          {CREDITS.map((c, i) => (
            <Tile key={c.title} className="bd-c4 sl-credit" title={c.title} tone={CREDIT_TONE[i]} i={i}>
              <p>
                <strong>{c.amount}</strong> {c.of}
              </p>
              <Checks items={c.points} className="bd-checks--plain" />
              {c.href ? (
                <Action href={c.href} tone={CREDIT_TONE[i]}>
                  {c.action}
                </Action>
              ) : null}
            </Tile>
          ))}
        </div>
        <p className="sl-note">
          Claim Kiro first: once you hold Activate credits, you can&apos;t get it. As an AWS Advanced Tier Partner, we can also ask AWS to fund
          part of some first projects. We checked these offers with AWS on {CREDITS_CHECKED}.
        </p>
      </BoardSection>

      <BoardSection id="big-customer" title="Ready for your first big customer" tone="ink" note={<p>Large companies ask these before they buy. We build so you have the answers.</p>}>
        <dl className="sl-asks">
          {BUYER_ASKS.map((b, i) => (
            <div key={b.ask} data-r style={later(i % 3)}>
              <dt className="hv-h3">{b.ask}</dt>
              <dd>{b.answer}</dd>
            </div>
          ))}
        </dl>
      </BoardSection>

      <BoardSection id="work" title="What we've built">
        <div className="bd-cases" data-count={cases.length}>
          {cases.map((c, i) => (
            <CaseTile key={c.slug} entry={c} i={i} />
          ))}
        </div>
      </BoardSection>

      <BoardSection id="how" title="How it works with us">
        <div className="bd-row">
          {WAYS.map((w, i) => (
            <Tile key={w.title} className="bd-c4" title={w.title} body={w.body} art={w.art} tone={w.tone} i={i} />
          ))}
        </div>
      </BoardSection>

      <BoardSection id="questions" title="Questions founders ask">
        <div className="bd-qa">
          {startupFaqs.map((f, i) => (
            <Tile key={f.question} title={f.question} body={f.answer} i={i % 2} className="pr-qa" />
          ))}
        </div>
      </BoardSection>

      <BoardClose title="What do you need to ship next?" lead={`${bookingPromise} You leave with a clear next step either way.`} />

      <Section className="pr-legal">
        <p>{AWS_LEGAL}</p>
      </Section>
    </BoardPage>
  );
}

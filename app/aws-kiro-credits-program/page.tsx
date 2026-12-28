import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check } from "iconoir-react";
import BoardPage from "@/components/board/BoardPage";
import { BoardClose, BoardHero, BoardSection, Checks, Drawing, later, Tile } from "@/components/board/kit";
import CtaArrow from "@/components/CtaArrow";
import Section from "@/components/home/Section";
import Icon from "@/components/Icon";
import { CloudArt, HandoverArt, OnCallArt, ShipArt } from "@/components/iso/art";
import { LoanArt, PostboxArt, ScreensArt } from "@/components/iso/industries";
import { CreditsArt, MemoryArt, StepsArt } from "@/components/iso/kiro";
import JsonLd from "@/components/JsonLd";
import ClaimForm from "@/components/kiro/ClaimForm";
import KiroRun from "@/components/kiro/KiroRun";
import { FITS, KIRO_LEGAL, KIRO_PATH, kiroDescription, kiroFaqs, NEXT_STEPS, PATH_TO_LIVE, WHO_QUALIFIES } from "@/lib/kiro";
import { breadcrumbSchema, faqSchema, jsonLdGraph, organizationSchema } from "@/lib/schema";
// After the board's own styles, which it adds to.
import "../product.css";
import "../kiro.css";

export const metadata: Metadata = {
  title: "AWS Kiro credits: three months free",
  description: kiroDescription,
  alternates: { canonical: KIRO_PATH },
  openGraph: { title: "Three months of AWS Kiro credits, free · Signiance", description: kiroDescription, url: KIRO_PATH, type: "website" },
};

const AGENTS = [
  { name: "Move sign-in to the new SDK", state: "Done" },
  { name: "Add tests to billing", state: "Step 4 of 6" },
  { name: "Fix the test that fails at random", state: "Checking" },
];

const HELP = [
  { title: "Your application", body: "We check that you qualify and take you through the AWS form.", art: LoanArt, tone: "pale" },
  { title: "Your AWS setup", body: "New to AWS? We create the account and secure sign-in for your team.", art: CloudArt, tone: "pine" },
  { title: "Your real project", body: "One of our engineers gets your team building on your own code, not a demo.", art: HandoverArt, tone: "volt" },
  { title: "Regular check-ins", body: "We keep talking while you build, so the credits turn into shipped features.", art: ShipArt, tone: "ink" },
] as const;

export default function KiroCreditsPage() {
  return (
    <BoardPage>
      <JsonLd
        json={jsonLdGraph(
          organizationSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "AWS Kiro credits", path: KIRO_PATH },
          ]),
          faqSchema(kiroFaqs)
        )}
      />

      <BoardHero
        title="Three months of Kiro credits, free"
        lead={
          <p>
            Kiro is the AI engineering tool from AWS. You describe the goal, and its agents plan it, build it and check it. We help you
            claim the credits and ship with them.
          </p>
        }
        art={CreditsArt}
        className="pr-hero"
      >
        <a href="#claim" className="btn-hero-primary hv-press">
          <CtaArrow>Claim your credits</CtaArrow>
        </a>
        <a href="#how-kiro-works" className="btn-hero-outline btn-hero-soft hv-press">
          <CtaArrow>See how Kiro works</CtaArrow>
        </a>
        <p className="pr-terms">
          For startups up to Series A. Terms apply.{" "}
          <a href="#who-qualifies" className="hv-link hv-link--line">
            See if you qualify
          </a>
        </p>
      </BoardHero>

      <BoardSection id="how-kiro-works" title="Watch it ship a feature" note={<p>One feature, from a sentence to a pull request.</p>}>
        <KiroRun />
      </BoardSection>

      <BoardSection id="kiro-does" title="It plans first and checks last" note={<p>Most AI tools are good at writing code. Kiro also does the work on both sides of it.</p>}>
        <div className="bd-row">
          <Tile className="bd-c7 pr-wide" title="It builds what you meant" body="Kiro writes down what you asked for, finds the gaps before design starts, then tests the result against it.">
            <div className="hv-ui pr-ui" data-ui>
              <p className="hv-ui-title">Let users export reports as PDF</p>
              <p>As a manager, I want to export a report as a PDF so I can share it with my board.</p>
              <ul className="hv-ui-steps">
                {["The PDF matches the report on screen", "An empty report shows a clear message"].map((t) => (
                  <li key={t}>
                    <Icon as={Check} size={16} className="hv-ui-check" />
                    <span>{t}</span>
                    <span className="hv-ui-dim">Tested</span>
                  </li>
                ))}
              </ul>
            </div>
          </Tile>
          <Tile className="bd-c5 pr-wide" tone="pine" i={1} title="It works while you're away" body="Hand long jobs to agents in the cloud, close your laptop and come back to progress.">
            <div className="hv-ui pr-ui" data-ui>
              <ul className="hv-ui-steps pr-list">
                {AGENTS.map((a) => (
                  <li key={a.name}>
                    {a.state === "Done" ? <Icon as={Check} size={16} className="hv-ui-check" /> : <span className="hv-ui-dot" />}
                    <span>{a.name}</span>
                    <span className="hv-ui-dim hv-ui-num">{a.state}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Tile>
          <Tile className="bd-c4" tone="pale" art={MemoryArt} title="Correct it once" body="Kiro remembers the fix, and so does everyone on your team." />
          <Tile className="bd-c4" tone="ink" art={OnCallArt} i={1} title="It finds its own work" body="Agents watch your backlog, your code and your tests, and start when something needs doing." />
          <Tile className="bd-c4" tone="volt" art={ScreensArt} i={2} title="Start it from anywhere" body="Your editor, the command line, the web, your phone or Slack." />
        </div>
      </BoardSection>

      <BoardSection id="kiro-path" title="From a message to live software" tone="ink">
        <ol className="bd-why bd-why--3">
          {PATH_TO_LIVE.map((s, i) => (
            <li key={s.title} data-r style={later(i % 3)}>
              <h3 className="hv-h3">{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </BoardSection>

      <BoardSection id="kiro-fits" title="It fits how you already work">
        <div className="bd-lanes">
          {FITS.map((f, i) => (
            <div key={f.title} className="bd-risk" data-r style={later(i)}>
              <h3 className="hv-h3">{f.title}</h3>
              <p>{f.body}</p>
              <p className="bd-risk-fix">
                <Icon as={Check} size={20} />
                <span>{f.settled}</span>
              </p>
            </div>
          ))}
        </div>
      </BoardSection>

      <BoardSection
        id="our-part"
        title="Credits, plus our engineers"
        note={
          <div className="pr-partner">
            <Image src="/media/aws-advanced-tier-partner.webp" alt="AWS Partner: Advanced Tier Services" width={72} height={72} loading="eager" />
            <p>Signiance is an AWS Advanced Tier Partner, and this help comes with the credits.</p>
          </div>
        }
      >
        <div className="bd-row kc-help">
          {HELP.map((h, i) => (
            <Tile key={h.title} className="bd-c3" title={h.title} body={h.body} art={h.art} tone={h.tone} i={i} />
          ))}
        </div>
      </BoardSection>

      <Section id="claim" className="kc" labelledBy="claim-h">
        <div className="kc-words">
          <div className="kc-top">
            <h2 id="claim-h" className="hv-h2">
              Claim your credits
            </h2>
            <p className="hv-lead">Fill in the form and we email you call times. We reply within one working day.</p>
          </div>
          <div id="who-qualifies" className="bd-tile bd-t--pale kc-who">
            <h3 className="hv-h3">You qualify if</h3>
            <Checks items={WHO_QUALIFIES} />
            <p>Not on AWS yet? Apply anyway and we set it up with you.</p>
          </div>
          <div className="bd-tile bd-t--soft kc-next">
            <h3 className="hv-h3">What happens next</h3>
            <ol>
              {NEXT_STEPS.map((s) => (
                <li key={s.title}>
                  <strong>{s.title}</strong>
                  <span>{s.body}</span>
                </li>
              ))}
            </ol>
            <Drawing art={StepsArt} tone="soft" />
          </div>
        </div>
        <div className="kc-form bd-t--pine">
          <ClaimForm art={<PostboxArt className="iso--dark" />} />
        </div>
      </Section>

      <BoardSection id="kiro-questions" title="Questions founders ask">
        <div className="bd-qa">
          {kiroFaqs.map((f, i) => (
            <Tile key={f.question} title={f.question} body={f.answer} i={i % 2} className="pr-qa" />
          ))}
        </div>
      </BoardSection>

      <BoardClose title="Not sure you qualify?" lead="Book a call. We'll look at it with you, and if the credits aren't for you, we'll say so." />

      <Section className="pr-legal">
        <p>
          {KIRO_LEGAL} See our <Link href="/privacy" className="hv-link hv-link--line">privacy policy</Link> and{" "}
          <Link href="/terms" className="hv-link hv-link--line">terms</Link>.
        </p>
      </Section>
    </BoardPage>
  );
}

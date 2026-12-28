import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { NavArrowRight } from "iconoir-react";
import BoardPage from "@/components/board/BoardPage";
import { BoardClose, BoardHero, BoardSection, Checks, later, Tile } from "@/components/board/kit";
import CtaArrow from "@/components/CtaArrow";
import Section from "@/components/home/Section";
import Icon from "@/components/Icon";
import { AgentsArt, HandoverArt, ScopeArt } from "@/components/iso/art";
import { PiecesArt, PlugArt, QuickArt } from "@/components/iso/quick";
import JsonLd from "@/components/JsonLd";
import CostCalc from "@/components/quick/CostCalc";
import { ACCOUNT_FEE, CHECKED, COMES_OUT, GOES_IN, PARTS, PLANS, QUICK_LEGAL, QUICK_PATH, quickDescription, quickFaqs, REGIONS, REINVENT } from "@/lib/quick";
import { breadcrumbSchema, faqSchema, jsonLdGraph, organizationSchema } from "@/lib/schema";
// After the board's own styles, which they add to.
import "../product.css";
import "../quick.css";

export const metadata: Metadata = {
  title: "AWS Quick: features, pricing and setup",
  description: quickDescription,
  alternates: { canonical: QUICK_PATH },
  openGraph: { title: "AWS Quick, set up for your team · Signiance", description: quickDescription, url: QUICK_PATH, type: "website" },
};

const FEED = [
  { what: "Reply to a client about the new price", from: "Email", act: "Approve" },
  { what: "Update the forecast with Friday's numbers", from: "Spreadsheet", act: "Approve" },
  { what: "Book the review everyone agreed on", from: "Slack", act: "Edit" },
];
const GROWTH = [
  { name: "West", up: 18 },
  { name: "South", up: 11 },
  { name: "North", up: 7 },
  { name: "East", up: 4 },
];
const CONTROLS = ["The IAM and VPC setup your security team knows", "Single sign-on, and permissions for each person", "A limit on what each person can use", "Microsoft Purview rules against data leaks"];

const START = [
  { title: "Pick the first job", body: "We find the weekly work Quick can take on now, and the work it shouldn't.", art: ScopeArt, tone: "pale" },
  { title: "Connect it safely", body: "We join up your tools and set who can see what, before anyone asks it a question.", art: PlugArt, tone: "pine" },
  { title: "Build it and hand it over", body: "We build the first agents with your team, and show them how to make the next ones.", art: HandoverArt, tone: "volt" },
] as const;

function PlanTable({ caption, own }: { caption: string; own: boolean }) {
  const plans = PLANS.filter((p) => p.fee > 0 === own);
  return (
    <div className="bd-t--soft" data-r style={later(own ? 0 : 1)}>
      <table>
        <caption className="hv-h3">{caption}</caption>
        <thead>
          <tr>
            <th scope="col">Plan</th>
            <th scope="col">Each person</th>
            <th scope="col">{own ? "Agent hours" : "People"}</th>
            <th scope="col">Storage</th>
          </tr>
        </thead>
        <tbody>
          {plans.map((p) => (
            <tr key={p.id}>
              <th scope="row">{p.name}</th>
              <td>{p.monthly ? `$${p.price} or $${p.monthly}` : `$${p.price}`}</td>
              <td>{own ? p.hours : p.people === 1 ? "1" : `Up to ${p.people}`}</td>
              <td>{p.storage} GB</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function QuickPage() {
  return (
    <BoardPage>
      <JsonLd
        json={jsonLdGraph(
          organizationSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "AWS Quick", path: QUICK_PATH },
          ]),
          faqSchema(quickFaqs)
        )}
      />

      <BoardHero
        title={"AWS Quick, set\u00a0up for your team"}
        lead={
          <p>
            Quick is the AI assistant for work from AWS. It connects to your apps and data, answers with sources, and hands the repeat
            work to agents.
          </p>
        }
        art={QuickArt}
        className="pr-hero"
      >
        <Link href="/contact#book" className="btn-hero-primary hv-press">
          <CtaArrow>Book a call</CtaArrow>
        </Link>
        <a href="#cost" className="btn-hero-outline btn-hero-soft hv-press">
          <CtaArrow>See what it costs</CtaArrow>
        </a>
        <p className="pr-terms">Free for one person. A business can try it for 30 days with up to 25 people.</p>
      </BoardHero>

      <BoardSection id="quick-fits" title="How it fits together" note={<p>One place for the work, on your desktop, in the browser and on your phone.</p>}>
        <div className="qf">
          <div className="bd-tile bd-t--soft" data-r>
            <div className="qf-head">
              <h3 className="hv-h3">What goes in</h3>
              <Icon as={NavArrowRight} size={20} />
            </div>
            <ul className="qf-list">
              {GOES_IN.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div className="bd-tile bd-t--ink" data-r style={later(1)}>
            <div className="qf-head">
              <h3 className="hv-h3">The five parts of Quick</h3>
              <Icon as={NavArrowRight} size={20} />
            </div>
            <dl className="qf-parts">
              {PARTS.map((p) => (
                <div key={p.name}>
                  <dt>{p.name}</dt>
                  <dd>{p.what}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="bd-tile bd-t--volt" data-r style={later(2)}>
            <h3 className="hv-h3">What you get back</h3>
            <ul className="qf-list">
              {COMES_OUT.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </BoardSection>

      <BoardSection id="quick-does" title="What it does for a team">
        <div className="bd-row">
          <Tile className="bd-c4 pr-wide qd-tall" tone="pine" art={AgentsArt} title="Agents that keep going" body="They run in the cloud with your laptop closed. You decide how much they do alone, from every step approved to only a goal." />
          <Tile className="bd-c8 pr-wide" i={1} title="One list of what needs you" body="Email and Slack in one feed, most important first. Approve or reply without leaving it.">
            <div className="hv-ui pr-ui" data-ui>
              <p className="hv-ui-dim">Example</p>
              <ul className="hv-ui-steps pr-list qd-feed">
                {FEED.map((f) => (
                  <li key={f.what}>
                    <span>
                      <span className="hv-ui-title">{f.what}</span>
                      <span className="hv-ui-dim">{f.from}</span>
                    </span>
                    <span className="hv-ui-pill hv-ui-pill--solid">{f.act}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Tile>
          <Tile className="bd-c7 pr-wide" tone="pale" title="Answers you can check" body="Every answer links to where it came from, down to the files in your own folders.">
            <div className="hv-ui pr-ui" data-ui>
              <p className="hv-ui-dim">Example</p>
              <p className="qd-ask">When does the supplier deliver now?</p>
              <p className="hv-ui-title">On 21 January. It moved from 14 January last week.</p>
              <ul className="qd-from" aria-label="Sources">
                {["Supplier contract, page 4", "Email, 9 December"].map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </Tile>
          <Tile className="bd-c5 pr-wide" tone="ink" i={1} title="Ask your data in plain words" body="One question across several sources. People only see the data they're allowed to.">
            <div className="hv-ui pr-ui" data-ui>
              <p className="hv-ui-dim">Example</p>
              <p className="hv-ui-title">Sales in the West grew fastest last quarter</p>
              <ul className="qd-bars">
                {GROWTH.map((g) => (
                  <li key={g.name}>
                    <span>{g.name}</span>
                    <span className="qd-bar" style={{ "--v": (g.up / GROWTH[0].up) * 100 } as React.CSSProperties} />
                    <span className="hv-ui-num">{g.up}%</span>
                  </li>
                ))}
              </ul>
            </div>
          </Tile>
          <Tile className="bd-c6 qd-half" tone="volt" art={PiecesArt} title="Apps without code" body="Describe a form, a tracker or a calculator and Quick builds it, for the team or as a public site. AWS still calls this a preview." />
          <Tile className="bd-c6 qd-half pr-wide" i={1} title="Controls your security team wants" body="AWS says it doesn't train models on your data. You decide who can use what.">
            <Checks items={CONTROLS} className="bd-checks--plain qd-checks" />
          </Tile>
        </div>
      </BoardSection>

      <BoardSection id="quick-reinvent" title="New from re:Invent 2026" note={<p>AWS announced these on 29 and 30 November. They&apos;re still in preview, so dates can move.</p>}>
        <div className="bd-lanes qn">
          {REINVENT.map((r, i) => (
            <div key={r.title} className="bd-risk" data-r style={later(i % 3)}>
              <h3 className="hv-h3">{r.title}</h3>
              <p>
                {r.body}{" "}
                {r.link ? (
                  <Link href={r.link.href} className="hv-link hv-link--line">
                    {r.link.label}
                  </Link>
                ) : null}
              </p>
              <p className="qn-when">{r.when}</p>
            </div>
          ))}
        </div>
      </BoardSection>

      <BoardSection
        id="quick-start"
        title="How we get you started"
        note={
          <div className="pr-partner">
            <Image src="/media/aws-advanced-tier-partner.webp" alt="AWS Partner: Advanced Tier Services" width={72} height={72} loading="eager" />
            <p>Signiance is an AWS Advanced Tier Partner.</p>
          </div>
        }
      >
        <div className="bd-row">
          {START.map((s, i) => (
            <Tile key={s.title} className="bd-c4" title={s.title} body={s.body} art={s.art} tone={s.tone} i={i} />
          ))}
        </div>
      </BoardSection>

      <Section id="cost" className="bd-sec" labelledBy="cost-h">
        <div className="bd-head">
          <h2 id="cost-h" className="hv-h2" data-r>
            What it would cost you
          </h2>
          <div className="bd-head-note" data-r>
            <p>These are AWS&apos;s prices, in US dollars. We checked them on {CHECKED}.</p>
          </div>
        </div>
        <CostCalc />
        <div className="qt">
          <PlanTable caption="With an AWS account" own />
          <PlanTable caption="With just an email" own={false} />
        </div>
        <p className="qt-note">
          Prices are for each month. Plans with an AWS account add ${ACCOUNT_FEE} per account. Essentials has 3 agent hours until 31 January
          2027, then 1. For Plus and Max, the lower price is billed once a year.
        </p>
      </Section>

      <BoardSection id="quick-regions" title="Where its agents run" tone="ink">
        <div className="qr">
          <div className="qr-words" data-r>
            <p className="hv-lead">13 AWS Regions run the agent features, Mumbai among them.</p>
            <p>
              Your data is stored in the Region you choose, but the AI work can happen in another. From Mumbai, Singapore and São Paulo, that
              can be outside your part of the world. If your data has to stay in one country, check this with us first.
            </p>
          </div>
          {REGIONS.map((r, i) => (
            <div key={r.area} data-r style={later(i + 1)}>
              <h3 className="hv-h3">{r.area}</h3>
              <ul>
                {r.places.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </BoardSection>

      <BoardSection id="quick-questions" title="Questions teams ask">
        <div className="bd-qa">
          {quickFaqs.map((f, i) => (
            <Tile key={f.question} title={f.question} body={f.answer} i={i % 2} className="pr-qa" />
          ))}
        </div>
      </BoardSection>

      <BoardClose title="Start with one team" lead="Tell us which work comes back every week. We'll say what Quick can take on, and what it can't." />

      <Section className="pr-legal">
        <p>{QUICK_LEGAL}</p>
      </Section>
    </BoardPage>
  );
}

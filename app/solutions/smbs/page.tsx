import type { Metadata } from "next";
import Link from "next/link";
import BoardPage from "@/components/board/BoardPage";
import { Action, BoardClose, BoardHero, BoardSection, CaseTile, Checks, later, Tile, type Tone } from "@/components/board/kit";
import CtaArrow from "@/components/CtaArrow";
import Section from "@/components/home/Section";
import { SafeArt } from "@/components/iso/art";
import { ShopArt } from "@/components/iso/industries";
import JsonLd from "@/components/JsonLd";
import HoursCalc from "@/components/solutions/HoursCalc";
import { bookingPromise, caseStudyEntries } from "@/lib/data";
import { breadcrumbSchema, faqSchema, jsonLdGraph, organizationSchema } from "@/lib/schema";
import { AWS_LEGAL, CLOUD, IN_CHARGE, NEXT, SMB_CASES, smbDescription, smbFaqs, TWO_WAYS } from "@/lib/teamPages";
// After the board's own styles, which they add to.
import "../../product.css";
import "../../quick.css";
import "../../solutions.css";

const PATH = "/solutions/smbs";

export const metadata: Metadata = {
  title: "AI for small and medium businesses",
  description: smbDescription,
  alternates: { canonical: PATH },
  openGraph: { title: "AI for small and medium businesses · Signiance", description: smbDescription, url: PATH, type: "website" },
};

const LATE = [
  { what: "Invoice 214, 12 days late", from: "Reminder written", act: "Send" },
  { what: "Invoice 209, 20 days late", from: "Second reminder written", act: "Send" },
  { what: "Invoice 201, 41 days late", from: "Better to call them", act: "Call" },
];
const MONDAY = [
  { what: "Sales last week", n: "Up 6%" },
  { what: "Orders waiting", n: "9" },
  { what: "Low on stock", n: "2 items" },
];
const NEXT_TONE: Tone[] = ["soft", "pale", "volt", "pine"];

export default function SmbsPage() {
  const cases = SMB_CASES.flatMap((slug) => caseStudyEntries.filter((c) => c.slug === slug));
  return (
    <BoardPage>
      <JsonLd
        json={jsonLdGraph(
          organizationSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "SMBs", path: PATH },
          ]),
          faqSchema(smbFaqs)
        )}
      />

      <BoardHero
        title="Less busywork for your team"
        lead={<p>For small and medium businesses: AI that takes on the work you repeat every week, in the tools you already use. You approve what goes out.</p>}
        art={ShopArt}
        tone="volt"
        className="pr-hero"
      >
        <Link href="/contact#book" className="btn-hero-primary hv-press">
          <CtaArrow>Book a call</CtaArrow>
        </Link>
        <a href="#hours" className="btn-hero-outline btn-hero-soft hv-press">
          <CtaArrow>Count your hours</CtaArrow>
        </a>
      </BoardHero>

      <BoardSection id="hours" title="Where does the time go?">
        <HoursCalc />
      </BoardSection>

      <BoardSection id="does" title="What it can take on">
        <div className="bd-row">
          <Tile className="bd-c7 pr-wide" tone="pale" title="A reply while you sleep" body="An enquiry at nine in the evening gets a draft with the right details, ready for you in the morning.">
            <div className="hv-ui pr-ui" data-ui>
              <p className="hv-ui-dim">Example</p>
              <p className="qd-ask">Can you deliver 40 boxes to Pune by Friday?</p>
              <p className="hv-ui-title">Yes, we can. They would arrive on Thursday. Shall I send the quote?</p>
              <ul className="qd-from" aria-label="Checked against">
                {["Stock list", "Delivery times"].map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </Tile>
          <Tile className="bd-c5 pr-wide" tone="ink" i={1} title="Monday, in one glance" body="The numbers that matter, waiting before the week starts.">
            <div className="hv-ui pr-ui" data-ui>
              <p className="hv-ui-dim">Example</p>
              <ul className="hv-ui-steps pr-list qd-feed">
                {MONDAY.map((m) => (
                  <li key={m.what}>
                    <span>
                      <span>{m.what}</span>
                    </span>
                    <span className="hv-ui-num">{m.n}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Tile>
          <Tile className="bd-c12 pr-wide sl-late" title="Late invoices, chased politely" body="It spots what's overdue and writes the reminder. When a call would work better, it says so.">
            <div className="hv-ui pr-ui" data-ui>
              <p className="hv-ui-dim">Example</p>
              <ul className="hv-ui-steps pr-list qd-feed">
                {LATE.map((f) => (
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
        </div>
      </BoardSection>

      <BoardSection id="ways" title="Ready-made, or made for you">
        <div className="bd-row">
          {TWO_WAYS.map((w, i) => (
            <Tile key={w.title} className="bd-c6 sl-way" title={w.title} body={w.body} tone={i ? "pine" : "volt"} i={i}>
              <Checks items={w.points} className="bd-checks--plain" />
              <Action href={w.href} tone={i ? "pine" : "volt"}>
                {w.action}
              </Action>
            </Tile>
          ))}
        </div>
      </BoardSection>

      <BoardSection id="in-charge" title="You stay in charge">
        <div className="sl-charge">
          <div className="bd-tile bd-t--soft" data-r>
            <Checks items={IN_CHARGE} className="bd-checks--plain" />
          </div>
          <div className="bd-art iso-hover bd-t--mid" aria-hidden="true" data-r style={later(1)}>
            <SafeArt className="iso--dark" />
          </div>
        </div>
      </BoardSection>

      <BoardSection id="cloud" title="Your cloud, without an IT team" tone="ink" note={<p>We set it up on AWS and look after it, so nobody on your team has to.</p>}>
        <dl className="sl-asks">
          {CLOUD.map((c, i) => (
            <div key={c.title} data-r style={later(i % 3)}>
              <dt className="hv-h3">{c.title}</dt>
              <dd>{c.body}</dd>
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

      <BoardSection id="next" title="What happens next">
        <ol className="sl-next">
          {NEXT.map((n, i) => (
            <li key={n.title} className={`bd-t--${NEXT_TONE[i]}`} data-r style={later(i)}>
              <h3 className="hv-h3">{n.title}</h3>
              <p>{n.body}</p>
            </li>
          ))}
        </ol>
      </BoardSection>

      <BoardSection id="questions" title="Questions owners ask">
        <div className="bd-qa">
          {smbFaqs.map((f, i) => (
            <Tile key={f.question} title={f.question} body={f.answer} i={i % 2} className="pr-qa" />
          ))}
        </div>
      </BoardSection>

      <BoardClose title="Which job comes back every week?" lead={`${bookingPromise} Bring the one you'd most like to be rid of.`} />

      <Section className="pr-legal">
        <p>{AWS_LEGAL}</p>
      </Section>
    </BoardPage>
  );
}

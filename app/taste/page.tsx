import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import "./taste.css";
import TasteRoot from "./TasteRoot";
import LiveBoard from "./LiveBoard";
import { Mark } from "./Logo";
import { AgentTrace, CitedAnswer, DraftReply, OnCall, Pipeline, ReadOut } from "./Fragments";
import {
  booking,
  caseStudyEntries,
  clients,
  contactEmail,
  faqs,
  GUARANTEE_APPROVED,
  metrics,
  READINESS_HREF,
  services,
  socialLinks,
  steps,
  subhead,
  testimonials,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "Taste redesign",
  robots: { index: false, follow: false },
};

const BOOK = booking.url;

/* ------------------------------------------------------------------ content mapped from lib/data */

const FRAGMENTS: Record<string, () => React.ReactElement> = {
  "agentic-ai-development": AgentTrace,
  "gen-ai-rag-solutions": CitedAnswer,
  "ai-poc-mvp-development": ReadOut,
  "copilots-conversational-ai": DraftReply,
  "cloud-architecture-devops": Pipeline,
};

const FAILURES = [
  {
    title: "It breaks on real data.",
    body: "Worked perfectly on the test set. Falls apart on the messy inputs real users send.",
    fix: "We build the evaluation set from your real traffic and run it before every release.",
  },
  {
    title: "Every change is a gamble.",
    body: "No evals, no regression tests. Nobody knows if the new prompt made things better or worse.",
    fix: "A regression suite gates every prompt and model change, so better or worse is a number.",
  },
  {
    title: "Failures are invisible.",
    body: "When it gives a bad answer, nobody can see why, or even that it happened.",
    fix: "Every answer is traced and monitored, with alerts that reach a person who owns them.",
  },
  {
    title: "The inference bill keeps climbing.",
    body: "Model costs grew faster than usage, and nobody owns the line item.",
    fix: "Cost per answer goes on a dashboard with a budget, and the spend is tuned to what you actually run.",
  },
  {
    title: "Security review stopped it cold.",
    body: "An enterprise customer sent a questionnaire your team can't answer yet.",
    fix: "Auth, audit trails and guardrails go in from day one, and we help you answer the questionnaire.",
  },
];

const metricTone = ["tx-st--accent", "tx-st--ink", "tx-st--mid", "tx-st--pale"];

// Case studies on the wall: four with photographs, five with their figure set large.
const PHOTO: Record<string, { src: string; alt: string }> = {
  c1: { src: "/media/case-healthcare.webp", alt: "A clinical team reviewing analytics on a wall screen beside a monitoring station" },
  c2: { src: "/media/case-sales.webp", alt: "A sales team at their desks with call analytics on the screens" },
  c3: { src: "/media/case-food.webp", alt: "Engineers on a gallery above a food production line with robotic arms" },
  c4: { src: "/media/case-engineering.webp", alt: "An engineering team at monitors, with server racks behind glass" },
};
const WALL: { id: string; grow: number; row: number }[][] = [
  [
    { id: "c1", grow: 17, row: 0 },
    { id: "c5", grow: 8, row: 0 },
    { id: "c2", grow: 17, row: 0 },
  ],
  [
    { id: "c6", grow: 9, row: 1 },
    { id: "c3", grow: 17, row: 1 },
    { id: "c7", grow: 9, row: 1 },
  ],
  [
    { id: "c4", grow: 19, row: 2 },
    { id: "c8", grow: 9, row: 2 },
    { id: "c9", grow: 9, row: 2 },
  ],
];
const FIG_TONE: Record<string, string> = { c5: "accent", c6: "mid", c7: "pale", c8: "paper", c9: "accent" };

const STRIP = [
  { src: "/media/case-engineering.webp", w: 1600, h: 893, alt: "An engineering team at monitors beside server racks", r: "w" },
  { src: "/taste/ict-1301-gothenburg-1962.jpg", w: 1920, h: 1039, alt: "A computer operator at the console of an ICT 1301, Gothenburg, 1962", r: "s" },
  { src: "/media/case-sales.webp", w: 1600, h: 893, alt: "A team at their desks with analytics on the wall screen", r: "t" },
  { src: "/taste/overall-view-of-mission-control-on-first.jpg", w: 1920, h: 1266, alt: "Mission Control, Houston, on the first day of Apollo 7, 1968", r: "w" },
  { src: "/media/case-healthcare.webp", w: 1600, h: 893, alt: "A clinical team reviewing a dashboard on a wall screen", r: "s" },
  { src: "/taste/computer-operator-1992-bls.png", w: 1045, h: 701, alt: "A computer operator at a terminal in a machine room, 1992", r: "t" },
  { src: "/media/case-food.webp", w: 1600, h: 893, alt: "Engineers watching a food production line", r: "w" },
  { src: "/taste/eugene-f-kranz-at-his-console-at.jpg", w: 1920, h: 1520, alt: "Flight director Eugene Kranz at his console in Mission Control, 1965", r: "t" },
  { src: "/taste/activity-in-the-mission-control-center-during.jpg", w: 1920, h: 1290, alt: "Controllers at their consoles during Apollo 14, 1971", r: "s" },
];

const CREDITS = [
  { t: "ICT 1301, Gothenburg, 1962", by: "unknown photographer", lic: "public domain", href: "https://commons.wikimedia.org/wiki/File:ICT_1301_Gothenburg_1962.jpg" },
  { t: "Computer operator, 1992", by: "Bureau of Labor Statistics", lic: "public domain", href: "https://commons.wikimedia.org/wiki/File:Computer_Operator_-_1992_-_BLS.png" },
  { t: "Eugene F. Kranz at his console, 1965", by: "NASA", lic: "public domain", href: "https://commons.wikimedia.org/wiki/File:Eugene_F._Kranz_at_his_console_at_the_NASA_Mission_Control_Center.jpg" },
  { t: "Mission Control, Apollo 7, 1968", by: "NASA Johnson Space Center", lic: "public domain", href: "https://commons.wikimedia.org/wiki/File:Overall_view_of_Mission_Control_on_first_day_of_Apollo_7_space_mission_(S68-49301).jpg" },
  { t: "Mission Control, Apollo 14, 1971", by: "NASA Johnson Space Center", lic: "public domain", href: "https://commons.wikimedia.org/wiki/File:Activity_in_the_Mission_Control_Center_during_Apollo_14_(S71-17610).jpg" },
];

const WORD = "Signiance".split("");
const WORD_H = [100, 78, 88, 64, 94, 70, 84, 60, 90];
const WORD_TONE = ["accent", "deep", "mid", "ink", "accent", "pale", "deep", "mid", "ink"];

const GUARANTEE = GUARANTEE_APPROVED
  ? {
      title: "30% off your inference bill in 30 days",
      body: "Measured against your current baseline. If we don't hit it, you don't pay.",
      cta: "See how the guarantee works",
      href: "/guarantee",
    }
  : {
      title: "Fixed-fee scoping, credited to the build",
      body: "If the numbers say don't build it, we'll tell you.",
      cta: "Book a scoping call",
      href: BOOK,
    };

const quoteOf = (t: (typeof testimonials)[number]) => `${t.quoteBefore} ${t.quoteHighlight}${t.quoteAfter}`.replace(/\s+([,.])/g, "$1");

const NAV = [
  { href: "#build", label: "Services" },
  { href: "#how", label: "How it works" },
  { href: "#work", label: "Work" },
  { href: "#faq", label: "Questions" },
];

export default function TastePage() {
  const byId = Object.fromEntries(caseStudyEntries.map((c) => [c.id, c]));

  return (
    <TasteRoot>
      {/* ---------------------------------------------------------------- hero: the board */}
      <header className="tx-hero" id="top">
        <nav className="tx-bar" aria-label="Main">
          <Link href="/taste" className="tx-bar-mark" aria-label="Signiance, home">
            <Mark className="tx-mark" />
          </Link>
          <div className="tx-bar-links">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="tx-link">
                {n.label}
              </a>
            ))}
          </div>
          <details className="tx-menu">
            <summary>Menu</summary>
            <div className="tx-menu-panel">
              {NAV.map((n) => (
                <a key={n.href} href={n.href}>
                  {n.label}
                </a>
              ))}
              <a href={READINESS_HREF}>Readiness check</a>
            </div>
          </details>
          <a href={BOOK} className="tx-bar-cta tx-btn-press">
            <span className="tx-wide">Book a scoping call</span>
            <span className="tx-narrow">Book a call</span>
          </a>
        </nav>

        <div className="tx-hero-grid">
          <div className="tx-t tx-t-name">
            <h1 className="tx-h1">
              <span className="tx-line">
                <span style={{ "--i": 0 } as React.CSSProperties}>From AI pilot</span>
              </span>
              <span className="tx-line">
                <span style={{ "--i": 1 } as React.CSSProperties}>to production</span>
              </span>
            </h1>
            <p className="tx-sub tx-load" style={{ "--d": "420ms" } as React.CSSProperties}>
              {subhead.split(". ")[0]}.
            </p>
          </div>

          <div className="tx-t tx-t-board">
            <LiveBoard />
          </div>

          <figure className="tx-t tx-t-photo tx-shutter">
            <Image
              src="/media/case-engineering.webp"
              alt="An engineering team at their monitors, with server racks behind glass"
              width={1600}
              height={893}
              priority
              sizes="(max-width: 1023px) 100vw, 58vw"
              className="tx-crop"
            />
          </figure>

          <div className="tx-t tx-t-dark">
            <p className="tx-statement">Twelve years running cloud production on AWS, now applied to AI.</p>
            <a href={READINESS_HREF} className="tx-link tx-link--line">
              Not ready for a call? Take the readiness check
            </a>
          </div>

          <a href={BOOK} className="tx-t tx-t-act tx-btn-press">
            <span className="tx-statement">Book a scoping call</span>
            <span className="tx-act-note">
              {booking.durationMinutes} minutes with the people who&apos;d do the work.
              <svg className="tx-arrow" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
                <path d="M3 10h13M11 4.5 16.5 10 11 15.5" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
            </span>
          </a>
        </div>
      </header>

      <main>
        {/* ---------------------------------------------------------------- proof: marks on tiles */}
        <section className="tx-sec tx-proof" aria-labelledby="proof-h">
          <div className="tx-proof-head" data-r>
            <h2 id="proof-h" className="tx-h2">
              Teams we&apos;ve shipped for
            </h2>
            <p className="tx-proof-note">Some of the 20+ startups and teams we&apos;ve shipped for, and the AWS tier we hold.</p>
          </div>
          {clients.map((c, i) => (
            <div key={c.alt} className="tx-proof-tile" data-r style={{ "--d": `${(i % 4) * 70}ms` } as React.CSSProperties}>
              <Image
                src={c.src}
                alt={c.alt}
                width={c.intrinsicWidth}
                height={c.intrinsicHeight}
                className={c.src.includes("revdau") ? "tx-logo tx-logo--flat" : c.src.includes("1300") ? "tx-logo tx-logo--grey" : "tx-logo"}
                style={{ "--lh": c.stripHeight / 50 } as React.CSSProperties}
              />
            </div>
          ))}
          <div className="tx-proof-tile tx-proof-tile--aws" data-r>
            <Image src="/media/aws-advanced-tier-partner.webp" alt="AWS Partner, Advanced Tier Services" width={1000} height={1000} className="tx-aws" />
          </div>
        </section>

        {/* ---------------------------------------------------------------- stuck: why pilots stall */}
        <section className="tx-sec tx-gap" aria-labelledby="gap-h">
          <div className="tx-gap-main">
            <h2 id="gap-h" className="tx-giant" data-r>
              Stuck
            </h2>
            <p className="tx-gap-lead" data-r>
              Most AI never makes it past the demo. These are the five reasons we see most, and what we do about each.
            </p>
            <div className="tx-bars">
              {FAILURES.map((f, i) => (
                <details key={f.title} className="tx-barrow" open={i === 0} data-r style={{ "--d": `${i * 60}ms` } as React.CSSProperties}>
                  <summary>
                    <span>{f.title}</span>
                    <span className="tx-plus" aria-hidden="true" />
                  </summary>
                  <div className="tx-barrow-body">
                    <p>{f.body}</p>
                    <p className="tx-fix">
                      <strong>What we do:</strong> {f.fix}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </div>
          <div className="tx-gap-side">
            <figure className="tx-gap-photo" data-r>
              <Image
                src="/taste/eugene-f-kranz-at-his-console-at.jpg"
                alt="Flight director Eugene Kranz at his console in Mission Control, 1965"
                width={1920}
                height={1520}
                sizes="(max-width: 1023px) 100vw, 40vw"
              />
              <figcaption>Somebody watching the board. Mission Control, Houston, 1965.</figcaption>
            </figure>
            <p className="tx-gap-close" data-r>
              That list is what we fix.
            </p>
          </div>
        </section>

        {/* ---------------------------------------------------------------- what we build: fragment cells */}
        <section id="build" className="tx-sec tx-build" aria-labelledby="build-h">
          <h2 id="build-h" className="tx-h2 tx-build-h" data-r>
            What we build
          </h2>
          <div className="tx-cells">
            {services.slice(0, 5).map((s, i) => {
              const Frag = FRAGMENTS[s.slug];
              const flip = (i < 3 ? i % 2 === 1 : i % 2 === 0) ? " tx-cell--flip" : "";
              return (
                <article key={s.id} className={`tx-cell${flip}`} data-r style={{ "--d": `${(i % 3) * 80}ms` } as React.CSSProperties}>
                  <div className="tx-cell-text">
                    <h3 className="tx-h3">
                      <Link href={`/services/${s.slug}`} className="tx-cell-link">
                        {s.homeTitle ?? s.title}
                      </Link>
                    </h3>
                    <p>{s.body}</p>
                  </div>
                  <div className="tx-cell-frag">{Frag ? <Frag /> : null}</div>
                </article>
              );
            })}
            <article className="tx-cell tx-cell--flip" data-r style={{ "--d": "160ms" } as React.CSSProperties}>
              <div className="tx-cell-text">
                <h3 className="tx-h3">
                  <Link href="/how-we-work" className="tx-cell-link">
                    Running it for you
                  </Link>
                </h3>
                <p>Monitoring, eval regression, model upgrades, cost tuning and on-call, on a monthly plan. Or take the code and runbook and run it yourselves.</p>
              </div>
              <div className="tx-cell-frag">
                <OnCall />
              </div>
            </article>
          </div>
        </section>

        {/* ---------------------------------------------------------------- about: twelve years on call */}
        <section className="tx-sec tx-about" aria-labelledby="about-h">
          <div className="tx-about-top">
            <h2 id="about-h" className="tx-h2" data-r>
              Twelve years on call
            </h2>
            <p className="tx-lead" data-r>
              Most AI shops have never run production. We have spent over a decade keeping cloud systems up, and we bring the same discipline to AI: evals instead of vibes, dashboards instead of guesswork, an owner when something breaks.
            </p>
          </div>
          <div className="tx-about-tiles">
            <figure className="tx-about-photo" data-r>
              <Image
                src="/taste/activity-in-the-mission-control-center-during.jpg"
                alt="Flight controllers at their consoles in Mission Control during Apollo 14, 1971"
                width={1920}
                height={1290}
                sizes="(max-width: 1023px) 100vw, 66vw"
              />
              <p className="tx-about-over">
                AI prototype shops build impressive demos and move on. Large consultancies arrive in six months with a staffing pyramid. We are a senior pod that ships one workflow in weeks.
              </p>
              <figcaption className="tx-cap">Running production is an old discipline. Mission Control during Apollo 14, 1971.</figcaption>
            </figure>
            <div className="tx-about-side">
              <div className="tx-about-badge" data-r>
                <Image src="/media/aws-well-architected-partner.webp" alt="AWS Well-Architected Partner Program" width={1000} height={1000} />
              </div>
              <dl className="tx-facts" data-r>
                <div>
                  <dt>Running production</dt>
                  <dd>12 years</dd>
                </div>
                <div>
                  <dt>AWS partner</dt>
                  <dd>Advanced Tier Services</dd>
                </div>
                <div>
                  <dt>Also</dt>
                  <dd>Well-Architected Partner</dd>
                </div>
                <div>
                  <dt>Every pod</dt>
                  <dd>3–4 senior engineers</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- how: stages as one bar */}
        <section id="how" className="tx-sec tx-how" aria-labelledby="how-h">
          <h2 id="how-h" className="tx-hbig" data-r>
            One workflow at a time
          </h2>
          <ol className="tx-stages">
            {steps.map((s, i) => (
              <li
                key={s.n}
                className={`tx-stage tx-stage--${i}`}
                data-r
                style={{ "--grow": i < 3 ? 1 : 2.3, "--d": `${i * 110}ms` } as React.CSSProperties}
              >
                <div className="tx-stage-fill">
                  <span className="tx-stage-dur">{["The first week", "The second week", "The third week", "Then, for as long as it runs"][i]}</span>
                </div>
                <div className="tx-stage-note">
                  <h3 className="tx-h3">{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ---------------------------------------------------------------- stats: stepped figure tiles */}
        <section className="tx-sec tx-stats" aria-labelledby="stats-h">
          {metrics.map((m, i) => (
            <div key={m.label} className={`tx-st tx-st--${i} ${metricTone[i]}`} data-r style={{ "--d": `${i * 80}ms` } as React.CSSProperties}>
              <p className="tx-st-fig">{m.value}</p>
              <p className="tx-st-cap">{m.label}</p>
            </div>
          ))}
          <h2 id="stats-h" className="tx-h2 tx-stats-h" data-r>
            What it adds up to
          </h2>
        </section>

        {/* ---------------------------------------------------------------- work: giant title, uneven wall */}
        <section id="work" className="tx-sec tx-work" aria-labelledby="work-h">
          <div className="tx-work-head">
            <h2 id="work-h" className="tx-hbig" data-r>
              Shipped
            </h2>
            <Link href="/case-studies" className="tx-link tx-link--line" data-r>
              All case studies
            </Link>
          </div>
          <div className="tx-wall">
            {WALL.map((row, ri) => (
              <div key={ri} className={`tx-wall-row tx-wall-row--${ri}`}>
                {row.map(({ id, grow }, ci) => {
                  const c = byId[id];
                  const photo = PHOTO[id];
                  return (
                    <Link
                      key={id}
                      href={`/case-studies/${c.slug}`}
                      className={`tx-wk tx-wk--${id}${photo ? "" : " tx-wk--fig"}`}
                      data-r
                      style={{ "--gr": grow, "--d": `${ci * 80}ms` } as React.CSSProperties}
                    >
                      {photo ? (
                        <span className="tx-wk-pic">
                          <Image src={photo.src} alt={photo.alt} width={1600} height={893} sizes="(max-width: 699px) 100vw, 45vw" className="tx-crop" />
                        </span>
                      ) : (
                        <span className={`tx-wk-pic tx-wk-fig tx-wk-fig--${FIG_TONE[id]}`}>
                          <span className="tx-wk-figv">{c.statValue}</span>
                          <span className="tx-wk-figl">{c.statLabel}</span>
                        </span>
                      )}
                      <span className="tx-wk-cap">
                        <span className="tx-wk-title">{c.title}</span>
                        <span className="tx-wk-meta">
                          {photo ? `${c.statValue} ${c.statLabel}` : c.industry}
                          {photo ? `, ${c.industry.toLowerCase()}` : `, ${c.engagementLength}`}
                        </span>
                      </span>
                    </Link>
                  );
                })}
              </div>
            ))}
          </div>
        </section>

        {/* ---------------------------------------------------------------- testimonials: shallow frames */}
        <section className="tx-sec tx-say" aria-labelledby="say-h">
          <h2 id="say-h" className="tx-h2 tx-say-h" data-r>
            In their words
          </h2>
          <div className="tx-say-grid">
            {testimonials.map((t, i) => (
              <figure key={t.name} className={`tx-q tx-q--${i}`} data-r style={{ "--d": `${(i % 3) * 80}ms` } as React.CSSProperties}>
                <div className="tx-q-frame">
                  {t.photo ? (
                    <Image src={t.photo} alt={`${t.name}, ${t.role}, ${t.company}`} width={128} height={128} className="tx-q-face" />
                  ) : (
                    <span className="tx-q-face tx-q-initials" aria-hidden="true">
                      {t.initials}
                    </span>
                  )}
                  <span className="tx-q-co">
                    {t.logo ? (
                      <Image src={t.logo} alt={t.company} width={200} height={90} className="tx-q-logo" />
                    ) : (
                      <span className="tx-q-coname">{t.company}</span>
                    )}
                  </span>
                </div>
                <figcaption className="tx-q-who">
                  <strong>{t.name}</strong> {t.role}, {t.company}
                </figcaption>
                <blockquote className="tx-q-text">
                  <p>{quoteOf(t)}</p>
                </blockquote>
              </figure>
            ))}
          </div>
        </section>

        {/* ---------------------------------------------------------------- guarantee: the action tile */}
        <section className="tx-sec tx-cta" aria-labelledby="cta-h">
          <div className="tx-cta-row">
          <figure className="tx-cta-flank tx-cta-flank--photo" data-r>
            <Image src="/taste/ict-1301-gothenburg-1962.jpg" alt="A computer operator at the console of an ICT 1301, Gothenburg, 1962" width={1920} height={1039} sizes="20vw" />
          </figure>
          <div className="tx-cta-main" data-r>
            <h2 id="cta-h" className="tx-h2">
              {GUARANTEE.title}
            </h2>
            <div className="tx-cta-terms">
              <p className="tx-statement">{GUARANTEE.body}</p>
              <Link href={GUARANTEE.href} className="tx-btn tx-btn--paper tx-btn-press">
                {GUARANTEE.cta}
              </Link>
            </div>
          </div>
          <div className="tx-cta-flank tx-cta-flank--flat" data-r aria-hidden="true" />
          </div>
        </section>

        {/* ---------------------------------------------------------------- faq: a band per question */}
        <section id="faq" className="tx-sec tx-faq" aria-labelledby="faq-h">
          <div className="tx-faq-head">
            <h2 id="faq-h" className="tx-hbig" data-r>
              Questions
            </h2>
          </div>
          {faqs.map((f) => (
            <div key={f.question} className="tx-faq-band">
              <h3 className="tx-faq-q">
                {f.question}
              </h3>
              <div className="tx-faq-a">
                <p>{f.answer}</p>
                {f.link ? (
                  <Link href={f.link.href} className="tx-link tx-link--line">
                    {f.link.label}
                  </Link>
                ) : null}
              </div>
            </div>
          ))}
        </section>

        {/* ---------------------------------------------------------------- founder */}
        <section className="tx-sec tx-founder" aria-labelledby="founder-h">
          <figure className="tx-founder-photo">
            <Image src="/media/founder-brijesh.webp" alt="Brijesh, founder and CEO of Signiance" width={840} height={916} sizes="(max-width: 699px) 100vw, 34vw" />
          </figure>
          <div className="tx-founder-note">
            <h2 id="founder-h" className="tx-h2">
              At the table, not the boardroom
            </h2>
            <p className="tx-lead">
              I started Signiance after watching too many AI pilots die in a slide deck instead of shipping. We don&apos;t hand you a roadmap and disappear for a quarter. We sit with your team, scope one real workflow, and build it. That&apos;s still how I run every engagement today, at the table with the people doing the work.
            </p>
            <p className="tx-sign">
              <strong>Brijesh</strong> Founder and CEO, Signiance
            </p>
          </div>
        </section>

        {/* ---------------------------------------------------------------- contact: photo strip, three cells */}
        <section id="contact" className="tx-sec tx-contact" aria-labelledby="contact-h">
          <div className="tx-strip" aria-hidden="true" data-loop>
            <div className="tx-strip-track">
              {[...STRIP, ...STRIP].map((p, i) => (
                <span key={i} className={`tx-strip-pic tx-strip-pic--${p.r}`}>
                  <Image src={p.src} alt="" width={p.w} height={p.h} sizes="240px" loading="eager" />
                </span>
              ))}
            </div>
          </div>
          <h2 id="contact-h" className="tx-h2 tx-contact-h">
            Tell us the workflow that keeps breaking
          </h2>
          <div className="tx-cells3">
            <a href={BOOK} className="tx-c3 tx-c3--go tx-btn-press">
              <span className="tx-c3-t">Book a scoping call</span>
              <span className="tx-c3-n">{booking.durationMinutes} minutes with the people who&apos;d do the work.</span>
            </a>
            <a href={`mailto:${contactEmail}?subject=${encodeURIComponent("A workflow that keeps breaking")}`} className="tx-c3 tx-btn-press">
              <span className="tx-c3-t">{contactEmail}</span>
              <span className="tx-c3-n">Prefer to write? We reply within a business day.</span>
            </a>
            <Link href={READINESS_HREF} className="tx-c3 tx-btn-press">
              <span className="tx-c3-t">Take the readiness check</span>
              <span className="tx-c3-n">Score reliability, evals, observability, cost and security in 5 minutes. No call or email needed.</span>
            </Link>
          </div>
        </section>
      </main>

      {/* ---------------------------------------------------------------- footer: the mark, built large */}
      <footer className="tx-foot">
        <p className="tx-foot-word" aria-label="Signiance">
          {WORD.map((l, i) => (
            <span key={i} className={`tx-fl tx-fl--${WORD_TONE[i]}`} style={{ "--h": `${WORD_H[i]}%`, "--d": `${i * 50}ms` } as React.CSSProperties} aria-hidden="true">
              <span>{l}</span>
            </span>
          ))}
        </p>
        <div className="tx-foot-cols">
          <nav aria-label="Services">
            <h2 className="tx-foot-h">Services</h2>
            <ul>
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="tx-link">
                    {s.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Company">
            <h2 className="tx-foot-h">Company</h2>
            <ul>
              <li><Link href="/about" className="tx-link">About</Link></li>
              <li><Link href="/how-we-work" className="tx-link">How we work</Link></li>
              <li><Link href="/case-studies" className="tx-link">Case studies</Link></li>
              <li><Link href="/blog" className="tx-link">Blog</Link></li>
              <li><Link href="/careers" className="tx-link">Careers</Link></li>
            </ul>
          </nav>
          <nav aria-label="Follow">
            <h2 className="tx-foot-h">Follow</h2>
            <ul>
              <li><a href={socialLinks.linkedin} className="tx-link">LinkedIn</a></li>
              <li><a href={socialLinks.x} className="tx-link">X</a></li>
              <li><a href={socialLinks.youtube} className="tx-link">YouTube</a></li>
              <li><a href={socialLinks.instagram} className="tx-link">Instagram</a></li>
            </ul>
          </nav>
          <nav aria-label="Legal">
            <h2 className="tx-foot-h">Legal</h2>
            <ul>
              <li><Link href="/privacy" className="tx-link">Privacy</Link></li>
              <li><Link href="/terms" className="tx-link">Terms</Link></li>
              <li><Link href="/security" className="tx-link">Security</Link></li>
            </ul>
          </nav>
          <div className="tx-foot-contact">
            <a href={`mailto:${contactEmail}`} className="tx-link tx-foot-mail">
              {contactEmail}
            </a>
            <p>AWS Advanced Tier Services Partner and Well-Architected Partner.</p>
          </div>
        </div>
        <p className="tx-credits">
          Archive photographs:{" "}
          {CREDITS.map((c, i) => (
            <span key={c.href}>
              <a href={c.href} className="tx-link">
                {c.t}
              </a>
              , {c.by}, {c.lic}
              {i < CREDITS.length - 1 ? "; " : ". Via Wikimedia Commons."}
            </span>
          ))}
        </p>
        <div className="tx-foot-last">
          <p>© 2026 Signiance Technologies LLP</p>
          <a href="#top" className="tx-btn tx-btn--ink tx-btn-press">
            Back to top
          </a>
        </div>
      </footer>
    </TasteRoot>
  );
}

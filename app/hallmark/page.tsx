import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Atkinson_Hyperlegible_Mono, Host_Grotesk } from "next/font/google";
import "./hallmark.css";
import HmContact from "./HmContact";
import HmMenu from "./HmMenu";
import CookieSettingsButton from "@/components/CookieSettingsButton";
import JsonLd from "@/components/JsonLd";
import { faqSchema, jsonLdGraph, organizationSchema, websiteSchema } from "@/lib/schema";
import { getCaseStudies } from "@/lib/content/caseStudies";
import {
  GUARANTEE_APPROVED,
  READINESS_HREF,
  bookingPromise,
  brand,
  clients,
  contactEmail,
  faqs,
  footerColumns,
  metrics,
  socialLinks,
  services,
  steps,
  testimonials,
} from "@/lib/data";

const grotesk = Host_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-hm-grotesk",
  display: "swap",
});

const mono = Atkinson_Hyperlegible_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-hm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hallmark redesign",
  description: "Your AI pilot works but won't ship. We take AI from demo to production in weeks.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/hallmark" },
};

/** The five failure modes from the home page's gap section, each beside what replaces it in production. */
const GAP: { key: string; pilot: string; production: string }[] = [
  { key: "Data", pilot: "It breaks on real data.", production: "Built against your actual data from day one." },
  { key: "Evals", pilot: "Every change is a gamble.", production: "An evaluation suite your risk team can sign off." },
  { key: "Monitoring", pilot: "Failures are invisible.", production: "Every conversation monitored end to end." },
  { key: "Cost", pilot: "The inference bill keeps climbing.", production: "Cost per answer on a dashboard, with cost controls." },
  { key: "Security", pilot: "Security review stopped it cold.", production: "Guardrails, and an audit trail of every action." },
];

/** Marks drawn in a pale grey in their own files; they take a darker step so the row reads as one ink. */
const FAINT = new Set(["/media/client-themagic5.webp", "/media/client-dfw.webp"]);

const POINTS = ["Evals instead of vibes", "Dashboards instead of guesswork", "An owner when something breaks"];

const GUARANTEE = GUARANTEE_APPROVED
  ? {
      title: "We'll cut your AI inference bill by 30% in 30 days.",
      body: "Measured against your current baseline. If we don't hit it, you don't pay.",
      cta: "See how the guarantee works",
      href: "/guarantee",
    }
  : {
      title: "Fixed-fee scoping, credited to the build.",
      body: "If the numbers say don't build it, we'll tell you.",
      cta: "Book a scoping call",
      href: "#contact",
    };

/** "WEEK 01" reads as "Week 1"; "AFTER" as "After launch". */
const weekLabel = (week: string) => {
  const m = week.match(/^WEEK\s*0*(\d+)$/i);
  return m ? `Week ${m[1]}` : "After launch";
};

/** The case opened under the index: the demo that had to pass a security review. */
const SOCIAL = [
  { key: "linkedin", label: "LinkedIn" },
  { key: "x", label: "X" },
  { key: "instagram", label: "Instagram" },
  { key: "facebook", label: "Facebook" },
  { key: "youtube", label: "YouTube" },
] as const;

const OPENED_SLUG ="a-conversational-ai-agent-built-to-scale";

export default async function HallmarkHome() {
  const cases = await getCaseStudies();
  const opened = cases.find((c) => c.slug === OPENED_SLUG) ?? cases[0];

  return (
    <div className={`hm ${grotesk.variable} ${mono.variable}`}>
      <JsonLd json={jsonLdGraph(organizationSchema(), websiteSchema(), faqSchema())} />
      <a className="hm-skip" href="#main">
        Skip to content
      </a>

      <header className="hm-nav">
        <div className="container">
          <div className="hm-nav-panel">
            <Link href="/" className="hm-logo" aria-label={`${brand} home`}>
              <Image src="/media/logo_2_blue.svg" alt="" width={538} height={125} priority />
            </Link>
            <nav aria-label="On this page" className="hm-nav-links">
              <a href="#work">Work</a>
              <a href="#method">Method</a>
              <a href="#questions">Questions</a>
            </nav>
            <HmMenu />
            <div className="hm-nav-cta">
              <a href="#contact" className="hm-btn hm-btn--quiet">
                <span>
                  Book a <span className="hm-long">scoping </span>call
                </span>
              </a>
            </div>
          </div>
        </div>
      </header>

      <main id="main">
        {/* Hero: Banner posture, the statement set at poster scale across the container. */}
        <section className="hm-hero" aria-labelledby="hm-title">
          <div className="container">
            <h1 id="hm-title" className="hm-poster">
              Your AI pilot works.
              <br />
              Still a pilot.
            </h1>
            <div className="hm-hero-foot">
              <p className="lead">We take AI from demo to production in weeks.</p>
              <div className="hm-actions">
                <a href="#contact" className="hm-btn hm-btn--primary">
                  Book a scoping call
                </a>
                <Link href={READINESS_HREF} className="hm-link">
                  Check your AI production readiness
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* The signature: the pilot and the production system as one diff. */}
        <section id="gap" className="hm-sec hm-gap" aria-labelledby="gap-title">
          <div className="container">
            <div className="hm-panel hm-diff">
              <div className="hm-diff-top">
                <h2 id="gap-title">Most AI stalls at the demo.</h2>
                <p>The evals, monitoring, cost controls and guardrails that keep it running under real users.</p>
              </div>
              <table className="hm-diff-table">
                <caption className="visually-hidden">One workflow, from pilot to production</caption>
                <thead>
                  <tr>
                    <th scope="col">
                      <span className="visually-hidden">Area</span>
                    </th>
                    <th scope="col">In the pilot</th>
                    <th scope="col">In production</th>
                  </tr>
                </thead>
                <tbody>
                  {GAP.map((row) => (
                    <tr key={row.key}>
                      <th scope="row">{row.key}</th>
                      <td className="hm-minus" data-label="In the pilot">
                        <span className="hm-sign" aria-hidden="true">
                          −
                        </span>
                        <span className="hm-struck">{row.pilot}</span>
                      </td>
                      <td className="hm-plus" data-label="In production">
                        <span className="hm-sign" aria-hidden="true">
                          +
                        </span>
                        {row.production}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <th scope="row">After launch</th>
                    <td colSpan={2}>
                      We hand it over, or we run it for you.
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
            <ul className="hm-logos" aria-label="Clients">
              {clients.map((c) => (
                <li key={c.src}>
                  <Image
                    src={c.src}
                    alt={c.alt}
                    width={c.intrinsicWidth}
                    height={c.intrinsicHeight}
                    className={[c.invert ? "is-invert" : "", FAINT.has(c.src) ? "is-faint" : ""].join(" ").trim() || undefined}
                    style={{ height: Math.round(c.stripHeight * 0.72), width: "auto" }}
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* What we ship: rows beside the claim and the partner badge. */}
        <section id="services" className="hm-sec hm-services" aria-labelledby="services-title">
          <div className="container hm-aside-grid">
            <div className="hm-head hm-aside">
              <h2 id="services-title">Five systems we ship to production</h2>
              <p className="lead">We&apos;ve been running production for twelve years. Most AI shops have never run production.</p>
              <Image
                src="/media/aws-advanced-tier-partner.webp"
                alt="AWS Advanced Tier Services Partner"
                width={120}
                height={120}
                className="hm-badge"
              />
            </div>
            <ol className="hm-rows">
              {services.slice(0, 5).map((sv) => (
                <li key={sv.id} className="hm-row">
                  <h3>
                    <Link href={`/services/${sv.slug}`}>{sv.homeTitle ?? sv.title}</Link>
                  </h3>
                  <p>{sv.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* The work: four figures, the index of every case study, one opened. */}
        <section id="work" className="hm-sec hm-work" aria-labelledby="work-title">
          <div className="container">
            <div className="hm-head hm-head--split">
              <h2 id="work-title">Outcomes, not case‑study theatre.</h2>
              <Link href="/case-studies" className="hm-link hm-head-link">
                See all case studies
              </Link>
            </div>

            <dl className="hm-figures">
              {metrics.map((m) => (
                <div key={m.label}>
                  <dt>{m.label}</dt>
                  <dd className="hm-measured hm-figure-value">{m.value}</dd>
                </div>
              ))}
            </dl>

            <div className="hm-index-wrap">
              <table className="hm-index">
                <caption className="visually-hidden">Case studies</caption>
                <thead>
                  <tr>
                    <th scope="col">Project</th>
                    <th scope="col">Industry</th>
                    <th scope="col">Engagement</th>
                    <th scope="col">Result</th>
                  </tr>
                </thead>
                <tbody>
                  {cases.map((c) => (
                    <tr key={c.id} className={c.slug === opened?.slug ? "is-opened" : undefined}>
                      <th scope="row">
                        <Link href={`/case-studies/${c.slug}`}>{c.title}</Link>
                      </th>
                      <td data-label="Industry">{c.industry}</td>
                      <td data-label="Engagement">{c.engagementLength}</td>
                      <td data-label="Result">
                        {c.statValue ? <span className="hm-measured">{c.statValue}</span> : null} {c.statLabel}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {opened ? (
              <article className="hm-case" aria-labelledby="case-title">
                <div className="hm-case-reading">
                  {opened.statValue ? <p className="hm-reading hm-measured">{opened.statValue}</p> : null}
                  {opened.statLabel ? <p className="hm-reading-label">{opened.statLabel}</p> : null}
                  <h3 id="case-title">{opened.title}</h3>
                  <p className="hm-case-meta">
                    {opened.client.replace(" · ", ", ")}
                    <br />
                    {opened.engagementLength}
                  </p>
                </div>
                <dl className="hm-panel hm-case-record">
                  <div>
                    <dt>Challenge</dt>
                    <dd>{opened.challenge}</dd>
                  </div>
                  <div>
                    <dt>Approach</dt>
                    <dd>{opened.approach}</dd>
                  </div>
                  <div className="hm-case-result">
                    <dt>Result</dt>
                    <dd>{opened.result}</dd>
                  </div>
                  <div className="hm-case-more">
                    <Link href={`/case-studies/${opened.slug}`} className="hm-link">
                      Read the case study
                    </Link>
                  </div>
                </dl>
              </article>
            ) : null}
          </div>
        </section>

        {/* The method, on the deepest paper, ending on the guarantee. */}
        <section id="method" className="hm-sec hm-band hm-method" aria-labelledby="method-title">
          <div className="container">
            <div className="hm-head">
              <h2 id="method-title">The thin slice method</h2>
            </div>
            <ol className="hm-trail">
              {steps.map((st) => (
                <li key={st.n} className="hm-trail-step">
                  <p className="hm-when">{weekLabel(st.week)}</p>
                  <div className="hm-trail-body">
                    <h3>{st.title}</h3>
                    <p>{st.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div id="guarantee" className="hm-guarantee">
              <p className="hm-statement">{GUARANTEE.title}</p>
              <div className="hm-guarantee-side">
                <p>{GUARANTEE.body}</p>
                <Link href={GUARANTEE.href} className="hm-link">
                  {GUARANTEE.cta}
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* The people: the founder's note, then clients in their own words, then their marks. */}
        <section id="voices" className="hm-sec hm-voices" aria-labelledby="voices-title">
          <div className="container">
            <div className="hm-founder">
              <figure
                className="hm-photo"
                data-slot="founder"
                data-alt="Brijesh, founder of Signiance, a portrait in black and white"
              >
                <Image
                  src="/media/founder-brijesh.webp"
                  alt="Brijesh, Founder and CEO of Signiance"
                  width={840}
                  height={916}
                  sizes="(max-width: 60rem) 90vw, 520px"
                />
              </figure>
              <div className="hm-founder-text">
                <h2 id="voices-title">Twelve years of running production</h2>
                <blockquote className="hm-note">
                  <p>
                    I started Signiance after watching too many AI pilots die in a slide deck instead of shipping. We
                    don&apos;t hand you a roadmap and disappear for a quarter, we sit with your team, scope one real
                    workflow, and build it. That&apos;s still how I run every engagement today, at the table with the
                    people doing the work, not from a boardroom.
                  </p>
                </blockquote>
                <p className="hm-byline">
                  <span className="hm-person">Brijesh</span>
                  <br />
                  Founder and CEO, Signiance
                </p>
                <ul className="hm-points">
                  {POINTS.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </div>

            <h3 className="hm-voices-title">What clients say after we ship</h3>
          </div>

          <ul className="hm-rail" tabIndex={0} aria-label="Client quotes">
            {testimonials.map((t) => (
              <li key={t.name}>
                <figure className="hm-quote">
                  <blockquote>
                    <p>
                      &ldquo;{t.quoteBefore} <strong>{t.quoteHighlight}</strong>
                      {t.quoteAfter}&rdquo;
                    </p>
                  </blockquote>
                  <figcaption>
                    <span className="hm-quote-name">{t.name}</span>
                    <br />
                    {t.role}, {t.company}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>

        </section>

        {/* Questions, answered on demand. */}
        <section id="questions" className="hm-sec hm-faq" aria-labelledby="faq-title">
          <div className="container hm-aside-grid">
            <div className="hm-head hm-aside">
              <h2 id="faq-title">Questions from the first call</h2>
            </div>
            <div className="hm-faq-list">
              {faqs.map((f) => (
                <details key={f.question} className="hm-faq-item">
                  <summary>{f.question}</summary>
                  <div className="hm-faq-answer">
                    <p>{f.answer}</p>
                    {f.link ? (
                      <Link href={f.link.href} className="hm-link">
                        {f.link.label}
                      </Link>
                    ) : null}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* The close: the booking itself. */}
        <section id="contact" className="hm-sec hm-band hm-band--panel hm-contact" aria-labelledby="contact-title">
          <div className="container hm-contact-grid">
            <div className="hm-contact-side">
              <h2 id="contact-title">Tell us what keeps breaking</h2>
              <p className="lead">{bookingPromise}</p>
              <dl className="hm-facts">
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
                  </dd>
                </div>
                <div>
                  <dt>Reply</dt>
                  <dd>Within a business day</dd>
                </div>
                <div>
                  <dt>Offices</dt>
                  <dd>Bengaluru and Rajkot</dd>
                </div>
              </dl>
              <div className="hm-ready">
                <h3>Not ready for a call?</h3>
                <p>
                  Score your system across reliability, evals, observability, cost and security in 5 minutes. Free, no
                  call or email needed.
                </p>
                <Link href={READINESS_HREF} className="hm-link">
                  Take the readiness check
                </Link>
              </div>
            </div>
            <HmContact />
          </div>
        </section>
      </main>

      <footer className="hm-footer">
        <div className="container">
          <Link href="/" className="hm-mast" aria-label={`${brand} home`}>
            <Image src="/media/logo_2_blue.svg" alt="" width={538} height={125} />
          </Link>
          <nav className="hm-footer-links" aria-label="Footer">
            {footerColumns.map((col) => (
              <div key={col.head} className="hm-footer-col">
                <h2 className="hm-footer-head">{col.head}</h2>
                <ul>
                  {col.items.map((it) => (
                    <li key={it.label}>
                      <Link href={it.href}>{it.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="hm-footer-col">
              <h2 className="hm-footer-head">Elsewhere</h2>
              <ul>
                <li>
                  <Link href="/careers">Careers</Link>
                </li>
                {SOCIAL.map((s) => (
                  <li key={s.key}>
                    <a href={socialLinks[s.key]} rel="noopener noreferrer">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
          <div className="hm-footer-legal">
            <p>© 2026 {brand}</p>
            <ul>
              <li>
                <Link href="/privacy">Privacy</Link>
              </li>
              <li>
                <Link href="/terms">Terms</Link>
              </li>
              <li>
                <Link href="/security">Security</Link>
              </li>
              <li>
                <CookieSettingsButton />
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}

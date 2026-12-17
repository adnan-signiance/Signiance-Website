import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import "./preview.css";
import PreviewShell from "./PreviewShell";
import {
  caseStudyEntries,
  clients,
  contactEmail,
  faqs,
  footerColumns,
  metrics,
  services,
  socialLinks,
  steps,
  subhead,
  testimonials,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "Home preview",
  description: "A redesign preview of the Signiance home page. Not for indexing.",
  robots: { index: false, follow: false },
};

/* ------------------------------------------------------------------ content: lib/data.ts, plus the live home page's own copy */

const FAILURES = [
  { title: "It breaks on real data.", body: "Worked perfectly on the test set. Falls apart on the messy inputs real users send.", fix: "Evals built on your real data, run before every release." },
  { title: "Every change is a gamble.", body: "No evals, no regression tests. Nobody knows if the new prompt made things better or worse.", fix: "A regression suite that fails the build when answers get worse." },
  { title: "Failures are invisible.", body: "When it gives a bad answer, nobody can see why, or even that it happened.", fix: "Traces and alerts on live traffic, with an owner when something breaks." },
  { title: "The inference bill keeps climbing.", body: "Model costs grew faster than usage, and nobody owns the line item.", fix: "A cost budget per conversation, with alerts, and a 30% cut guaranteed." },
  { title: "Security review stopped it cold.", body: "An enterprise customer sent a questionnaire your team can't answer yet.", fix: "Your own infrastructure and access controls, plus the NDA or DPA your legal team needs." },
];

const WHY: { row: string; proto: string; big: string; us: string }[] = [
  { row: "What you get", proto: "An impressive demo", big: "A roadmap and a staffing pyramid", us: "Working software in production" },
  { row: "Time to production", proto: "Not planned for", big: "Six months before anything ships", us: "4 to 9 weeks per outcome" },
  { row: "Before launch", proto: "A demo that worked once", big: "Acceptance testing", us: "Evals on your real data" },
  { row: "After launch", proto: "They move on", big: "A new contract", us: "An owner when something breaks, or we run it" },
  { row: "Guardrails and cost", proto: "Added after an incident", big: "A later phase", us: "Included from day one" },
  { row: "How it is priced", proto: "Per project", big: "Time and materials", us: "A one-week fixed fee, credited to the build" },
];

const STEP_LABEL = ["Week 1", "Week 2", "Week 3", "Ongoing"];
const STEP_PHOTO = [
  { src: "/media/case-sales.webp", pos: "70% 50%", alt: "Engineers and a client reviewing dashboards at the same desk" },
  { src: "/media/case-healthcare.webp", pos: "74% 50%", alt: "A clinician and an engineer at a wall of analytics screens" },
  { src: "/media/case-food.webp", pos: "0% 50%", alt: "Engineers walking a factory floor where the system now runs" },
  { src: "/media/case-engineering.webp", pos: "30% 50%", alt: "A team in an office beside a server room" },
];

const cases = caseStudyEntries.filter((c) => c.homeSlot).sort((a, b) => (a.homeSlot ?? 0) - (b.homeSlot ?? 0));

const VOICES = ["Bo Haaber", "Bhuvanesh Rajput", "Bryn Nicholls", "Sandip Gupta", "John Atkins"]
  .map((n) => testimonials.find((t) => t.name === n))
  .filter((t): t is (typeof testimonials)[number] => Boolean(t));

const FAQ_PICK = [0, 1, 2, 3, 4, 5, 6, 9].map((i) => faqs[i]).filter(Boolean);

const arrow = (
  <span className="arr" aria-hidden="true">
    →
  </span>
);

const d = (ms: number) => ({ "--d": ms }) as React.CSSProperties;

export default function PreviewPage() {
  return (
    <PreviewShell>
      <a className="pv-skip" href="#main">
        Skip to main content
      </a>

      {/* ---------------------------------------------------------------- header */}
      <header className="pv-header">
        <div className="pv-bar">
          <Link href="/" aria-label="Signiance home" className="pv-logo">
            <Image src="/media/logo_2_blue.svg" alt="Signiance" width={538} height={125} priority />
          </Link>
          <nav aria-label="Main">
            <a href="#services">Services</a>
            <a href="#how">How we work</a>
            <a href="#work">Case studies</a>
            <Link href="/about">About</Link>
            <Link href="/blog">Blog</Link>
          </nav>
          <Link href="/#contact" className="pv-btn pv-btn--small pv-bar-cta">
            Book a scoping call
          </Link>
          <details className="pv-menu">
            <summary aria-label="Menu">
              <span aria-hidden="true" />
            </summary>
            <div>
              <a href="#services">Services</a>
              <a href="#how">How we work</a>
              <a href="#work">Case studies</a>
              <Link href="/about">About</Link>
              <Link href="/blog">Blog</Link>
              <Link href="/#contact">Book a scoping call</Link>
            </div>
          </details>
        </div>
      </header>

      <main id="main">
        {/* ---------------------------------------------------------------- hero */}
        <section className="pv-hero" aria-label="Signiance">
          <div className="pv-hero-bg" aria-hidden="true">
            <Image src="/preview/hero-dawn.webp" alt="" fill priority sizes="100vw" />
          </div>
          <div className="pv-hero-scrim" aria-hidden="true" />
          <div className="pv-wrap pv-hero-grid">
            <div className="pv-hero-copy">
              <h1>
                <span>Your AI pilot works.</span>
                <span>It&apos;s still a pilot.</span>
              </h1>
              <p className="pv-lead">{subhead}</p>
              <div className="pv-hero-actions">
                <Link href="/#contact" className="pv-btn">
                  Book a scoping call {arrow}
                </Link>
                <Link href="/readiness" className="pv-link">
                  Check your AI production readiness {arrow}
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- trust */}
        <section className="pv-trust" aria-labelledby="trust-h">
          <div className="pv-wrap pv-trust-row">
            <p id="trust-h" data-r>
              Startups and product teams we have shipped for
            </p>
            <ul data-r style={d(80)}>
              {clients.map((c) => (
                <li key={c.alt}>
                  <Image
                    src={c.src}
                    alt={c.alt}
                    width={Math.round((c.height * c.intrinsicWidth) / c.intrinsicHeight)}
                    height={c.height}
                    className={c.invert ? "invert" : undefined}
                    style={{ height: c.stripHeight, width: "auto" }}
                  />
                </li>
              ))}
            </ul>
            <div className="pv-aws" data-r style={d(160)}>
              <Image src="/media/aws-advanced-tier-partner.webp" alt="AWS Partner, Advanced Tier Services" width={84} height={84} />
              <Image src="/media/aws-well-architected-partner.webp" alt="AWS Well-Architected Partner" width={84} height={84} />
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- the gap */}
        <section className="pv-section pv-gap" id="gap" aria-labelledby="gap-h">
          <div className="pv-wrap pv-split">
            <h2 id="gap-h" data-r>
              Most AI never makes it past the demo
            </h2>
            <div className="pv-gap-list">
              {FAILURES.map((f, i) => (
                <article key={f.title} data-r style={d(i * 60)}>
                  <h3>{f.title}</h3>
                  <p>{f.body}</p>
                  <p className="fix">
                    <b>What we do</b> {f.fix}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- services */}
        <section className="pv-section pv-services" id="services" aria-labelledby="services-h">
          <div className="pv-wrap">
            <div className="pv-svc-head">
              <h2 id="services-h" data-r>
                What we build
              </h2>
              <div className="pv-svc-intro" data-r style={d(80)}>
                <p className="pv-lead">
                  Five practices, one senior team. Whichever you start with, it ships to production with evals,
                  guardrails and monitoring.
                </p>
                <Link href="/services" className="pv-link">
                  All services {arrow}
                </Link>
              </div>
            </div>
            <ul className="pv-bento">
              {services.map((s, i) => (
                <li key={s.slug} className={`pv-tile pv-tile-${i + 1}`} data-r style={d((i % 3) * 70)}>
                  <Link href={`/services/${s.slug}`}>
                    <div className="pv-tile-text">
                      <h3>{s.homeTitle ?? s.title}</h3>
                      <p>{s.body}</p>
                      {i === 0 ? (
                        <ul className="pv-chips">
                          {s.deliverables.map((x) => (
                            <li key={x}>{x}</li>
                          ))}
                        </ul>
                      ) : null}
                      <span className="pv-tile-more">
                        Explore {s.short} {arrow}
                      </span>
                    </div>
                    <div className="pv-tile-pic">
                      <Image src={s.image} alt="" width={800} height={800} sizes={i === 0 ? "(max-width: 900px) 90vw, 40vw" : "(max-width: 900px) 40vw, 16vw"} />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------------------------------------------------------------- why us */}
        <section className="pv-section pv-why" id="why" aria-labelledby="why-h">
          <div className="pv-wrap">
            <div className="pv-why-head">
              <h2 id="why-h" data-r>
                We&apos;ve been running production for twelve years
              </h2>
              <p className="pv-lead" data-r style={d(80)}>
                Most AI shops have never run production. We are a senior team that spent over a decade keeping cloud
                systems up, now applying that same discipline to AI.
              </p>
            </div>
            <table className="pv-table" data-r>
              <thead>
                <tr>
                  <th scope="col">
                    <span className="sr">What you compare</span>
                  </th>
                  <th scope="col">AI prototype shops</th>
                  <th scope="col">Large consultancies</th>
                  <th scope="col">Signiance</th>
                </tr>
              </thead>
              <tbody>
                {WHY.map((r) => (
                  <tr key={r.row}>
                    <th scope="row">{r.row}</th>
                    <td data-col="AI prototype shops">{r.proto}</td>
                    <td data-col="Large consultancies">{r.big}</td>
                    <td data-col="Signiance">{r.us}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ---------------------------------------------------------------- how we work */}
        <section className="pv-section pv-how" id="how" aria-labelledby="how-h">
          <div className="pv-wrap">
            <h2 id="how-h" data-r>
              From scope to shipped in weeks
            </h2>
            <ol className="pv-steps">
              {steps.map((s, i) => (
                <li key={s.title} data-r style={d(i * 70)}>
                  <div className="pv-step-pic">
                    <Image src={STEP_PHOTO[i].src} alt={STEP_PHOTO[i].alt} fill sizes="(max-width: 900px) 90vw, 24vw" style={{ objectPosition: STEP_PHOTO[i].pos }} />
                  </div>
                  <h3>{s.title}</h3>
                  <p className="pv-step-body">
                    <b>{STEP_LABEL[i]}.</b> {s.body}
                  </p>
                  <ul className="pv-lands">
                    {s.lands.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------------------------------------------------------------- metrics */}
        <section className="pv-metrics" aria-labelledby="metrics-h">
          <div className="pv-wrap">
            <h2 id="metrics-h" data-r>
              The numbers behind the work
            </h2>
            <dl className="pv-stats">
              {metrics.map((m, i) => (
                <div key={m.label} data-r style={d(i * 70)}>
                  <dt>{m.value}</dt>
                  <dd>{m.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ---------------------------------------------------------------- case studies */}
        <section className="pv-section pv-work" id="work" aria-labelledby="work-h">
          <div className="pv-wrap">
            <div className="pv-work-head">
              <h2 id="work-h" data-r>
                Work that shipped
              </h2>
              <Link href="/case-studies" className="pv-link" data-r style={d(80)}>
                All case studies {arrow}
              </Link>
            </div>
            <div className="pv-cases">
              {cases.map((c, i) => (
                <article key={c.slug} className={`pv-case pv-case-${i + 1}`} data-r style={d((i % 2) * 80)}>
                  <Link href={`/case-studies/${c.slug}`}>
                    <div className="pv-case-pic">
                      {c.slug === "scaling-engineering-simulations-with-cloud-hpc" ? (
                        <video
                          autoPlay
                          muted
                          loop
                          playsInline
                          preload="metadata"
                          poster="/preview/cfd-simulation-poster.jpg"
                          aria-label="A NASA supercomputer simulation of airflow around a rocket, the kind of CFD run this engagement moved to the cloud"
                        >
                          <source src="/preview/cfd-simulation.mp4" type="video/mp4" />
                        </video>
                      ) : (
                        <Image src={c.image} alt={`${c.industry}: ${c.title}`} fill sizes="(max-width: 900px) 90vw, 56vw" />
                      )}
                    </div>
                    <p className="pv-case-tag">
                      {c.industry} · {c.category}
                      {c.slug === "scaling-engineering-simulations-with-cloud-hpc" ? " · footage: a NASA CFD simulation, for illustration" : ""}
                    </p>
                    <h3>{c.title}</h3>
                    <p>{c.teaser}</p>
                    {c.statValue ? (
                      <p className="pv-case-stat">
                        <b>{c.statValue}</b> {c.statLabel}
                      </p>
                    ) : null}
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- testimonials */}
        <section className="pv-section pv-voices" aria-labelledby="voices-h">
          <div className="pv-wrap">
            <h2 id="voices-h" data-r>
              What clients say about working with us
            </h2>
            <div className="pv-voice-grid">
              {VOICES.map((v, i) => (
                <figure key={v.name} className={`pv-voice pv-voice-${i + 1}`} data-r style={d((i % 3) * 70)}>
                  <blockquote>
                    {v.quoteBefore} <b>{v.quoteHighlight}</b>
                    {v.quoteAfter}
                  </blockquote>
                  <figcaption>
                    {v.photo ? <Image src={v.photo} alt="" width={96} height={96} /> : null}
                    <span>
                      <b>{v.name}</b>
                      {v.role}, {v.company}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- guarantee */}
        <section className="pv-guarantee" id="guarantee" aria-labelledby="guarantee-h">
          <div className="pv-wrap pv-guarantee-grid">
            <div data-r>
              <h2 id="guarantee-h">We&apos;ll cut your AI inference bill by 30% in 30 days</h2>
              <p className="pv-lead">Measured against your current baseline. If we don&apos;t hit it, you don&apos;t pay.</p>
              <Link href="/guarantee" className="pv-btn pv-btn--paper">
                See how the guarantee works {arrow}
              </Link>
            </div>
            <div className="pv-guarantee-pic" data-r style={d(100)}>
              <Image src="/media/svc-cloud.webp" alt="An illustration of cloud infrastructure with cost controls" width={800} height={800} sizes="(max-width: 900px) 70vw, 30vw" />
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- faq */}
        <section className="pv-section pv-faq" id="faq" aria-labelledby="faq-h">
          <div className="pv-wrap pv-split">
            <h2 id="faq-h" data-r>
              Questions, answered
            </h2>
            <div className="pv-faqs" data-r>
              {FAQ_PICK.map((q) => (
                <details key={q.question} name="pv-faq">
                  <summary>
                    {q.question}
                    <span className="plus" aria-hidden="true" />
                  </summary>
                  <div className="ans">
                    {q.answer}
                    {q.link ? (
                      <>
                        <br />
                        <Link href={q.link.href}>{q.link.label}</Link>
                      </>
                    ) : null}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- founder */}
        <section className="pv-section pv-founder" aria-labelledby="founder-h">
          <div className="pv-wrap pv-founder-grid">
            <figure className="pv-founder-photo" data-r>
              <Image src="/media/founder-brijesh.webp" alt="Brijesh, founder and CEO of Signiance" width={840} height={916} sizes="(max-width: 900px) 70vw, 28vw" />
            </figure>
            <div data-r style={d(100)}>
              <h2 id="founder-h">From the founder</h2>
              <p className="pv-lead">
                I started Signiance after watching too many AI pilots die in a slide deck instead of shipping. We
                don&apos;t hand you a roadmap and disappear for a quarter, we sit with your team, scope one real
                workflow, and build it. That&apos;s still how I run every engagement today, at the table with the
                people doing the work, not from a boardroom.
              </p>
              <p className="pv-sign">
                <b>Brijesh</b>
                Founder &amp; CEO, Signiance
              </p>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- contact */}
        <section className="pv-contact" id="contact" aria-labelledby="contact-h">
          <div className="pv-wrap">
            <div className="pv-contact-tile" data-r>
              <div className="pv-contact-bg" aria-hidden="true">
                <Image src="/preview/hero-paranal.jpg" alt="" fill sizes="100vw" />
              </div>
              <div className="pv-contact-copy">
                <h2 id="contact-h">Start with one workflow</h2>
                <p className="pv-lead">
                  A one-week scoping sprint at a fixed fee, credited against the build if you carry on. 30 minutes with
                  the people who&apos;d do the work.
                </p>
                <div className="pv-hero-actions">
                  <Link href="/#contact" className="pv-btn pv-btn--paper">
                    Book a scoping call {arrow}
                  </Link>
                  <a href={`mailto:${contactEmail}`} className="pv-link pv-link--light">
                    {contactEmail} {arrow}
                  </a>
                </div>
              </div>
              <ul className="pv-promises pv-contact-copy">
                <li>If the numbers say don&apos;t build it, we&apos;ll tell you.</li>
                <li>You own 100% of the code, models and runbooks.</li>
                <li>Senior pod of three or four, no juniors.</li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      {/* ------------------------------------------------------------------ footer */}
      <footer className="pv-footer">
        <div className="pv-wrap">
          <div className="pv-foot-top">
            <div className="pv-foot-brand">
              <Image src="/media/logo_2_blue.svg" alt="Signiance" width={538} height={125} className="pv-foot-logo" />
              <p className="pv-foot-line">
                AI engineering, from demo to production. Twelve years of keeping systems up, now applied to AI.
              </p>
              <div className="pv-foot-actions">
                <Link href="/#contact" className="pv-btn pv-btn--paper">
                  Book a scoping call {arrow}
                </Link>
                <a href={`mailto:${contactEmail}`} className="pv-link pv-link--light">
                  {contactEmail}
                </a>
              </div>
            </div>
            <div className="pv-foot-cols">
              {footerColumns.map((col) => (
                <nav key={col.head} aria-label={col.head}>
                  <h2>{col.head}</h2>
                  <ul>
                    {col.items.map((it) => (
                      <li key={it.label}>
                        {it.href.startsWith("mailto:") ? <a href={it.href}>{it.label}</a> : <Link href={it.href}>{it.label}</Link>}
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>
          </div>

          <div className="pv-foot-band">
            <ul className="pv-social" aria-label="Signiance elsewhere">
              <li><a href={socialLinks.linkedin}>LinkedIn</a></li>
              <li><a href={socialLinks.x}>X</a></li>
              <li><a href={socialLinks.youtube}>YouTube</a></li>
              <li><a href={socialLinks.instagram}>Instagram</a></li>
              <li><a href={socialLinks.facebook}>Facebook</a></li>
            </ul>
            <div className="pv-foot-aws">
              <Image src="/media/aws-advanced-tier-partner.webp" alt="AWS Partner, Advanced Tier Services" width={60} height={60} />
              <Image src="/media/aws-well-architected-partner.webp" alt="AWS Well-Architected Partner" width={60} height={60} />
            </div>
          </div>

          <div className="pv-foot-legal">
            <p>
              © 2026 Signiance · <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link> ·{" "}
              <Link href="/security">Security</Link>
            </p>
            <p className="pv-credits">
              Pictures: “Stars Circle over the Residencia at Cerro Paranal” by ESO/F. Char, CC BY 4.0 (
              <a href="https://commons.wikimedia.org/wiki/File:Stars_Circle_over_the_Residencia_at_Cerro_Paranal.jpg">Wikimedia Commons</a>);
              “Artemis Spacecraft Launch Abort Simulated by NASA Supercomputers”, NASA/Ames Research Center, public
              domain (<a href="https://images.nasa.gov/">NASA</a>).
            </p>
          </div>
        </div>
        <p className="pv-wordmark" aria-hidden="true">
          Signiance
        </p>
      </footer>
    </PreviewShell>
  );
}

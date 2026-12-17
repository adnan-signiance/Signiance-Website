import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Epilogue } from "next/font/google";
import "./preview.css";
import { booking, caseStudyEntries, contactEmail, socialLinks, testimonials } from "@/lib/data";
import { FaqDrawer, LaunchWindow, PreviewMotion } from "./PreviewClient";
import { CREDITS } from "./credits";

/**
 * A preview of a redesigned home page, kept apart from the live one at "/".
 *
 * The idea: an AI pilot is a NASA concept painting. In 1975 NASA's space settlement study painted
 * whole cities in orbit; they are beautiful and none of them ever flew. Signiance's job is the other
 * kind of picture, the launch photograph. So the page is dressed as a space programme: the paintings
 * stand for the pilot, the Apollo photographs for production.
 */
const epilogue = Epilogue({
  subsets: ["latin"],
  weight: ["400", "500", "900"],
  variable: "--ps-font",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Home preview (space)",
  robots: { index: false, follow: false },
};

const FAILURES = [
  { title: "It breaks on real data.", body: "Perfect on the test set, lost on the messy inputs real users send." },
  { title: "Every change is a gamble.", body: "No evals, so nobody knows whether the new prompt helped." },
  { title: "Failures are invisible.", body: "A bad answer goes out and nobody sees why, or that it happened." },
  { title: "The bill keeps climbing.", body: "Model costs grow faster than usage and nobody owns the line." },
  { title: "Security review stopped it.", body: "An enterprise questionnaire your team cannot answer yet." },
];

type Tile = {
  name: string;
  href: string;
  fact: string;
  src: string;
  alt: string;
  w: number;
  h: number;
  wide?: boolean;
  tone: "a" | "b" | "c";
  pos?: string;
};

const TILES: Tile[] = [
  {
    name: "AI POC & MVP",
    href: "/services/ai-poc-mvp-development",
    fact: "A working version on your real data in weeks, built to become the product.",
    src: "/preview/20180328-big-joe-mercury-capsule-udvar-hazy.jpg",
    alt: "The Big Joe Mercury test capsule, flown in 1959 before any astronaut, on display",
    w: 1920,
    h: 3046,
    tone: "a",
    pos: "50% 40%",
  },
  {
    name: "Cloud & DevOps foundation",
    href: "/services/cloud-architecture-devops",
    fact: "CI/CD, infrastructure as code and cost engineering on AWS: twelve years of keeping production up.",
    src: "/preview/stanford-torus-under-construction.jpg",
    alt: "Painting of astronauts assembling the shell of a ring-shaped space station",
    w: 1800,
    h: 1404,
    wide: true,
    tone: "b",
  },
  {
    name: "Agentic AI",
    href: "/services/agentic-ai-development",
    fact: "Agents that act in your systems and hand off to a person at the right moment.",
    src: "/preview/lunar-roving-vehicle-no-4-boeing-1971.jpg",
    alt: "A Lunar Roving Vehicle from 1971 on display at Kennedy Space Center",
    w: 1920,
    h: 1280,
    tone: "c",
    pos: "45% 50%",
  },
  {
    name: "Gen AI & RAG",
    href: "/services/gen-ai-rag-solutions",
    fact: "Answers from your own documents, with a source behind every one.",
    src: "/preview/apollo-dsky-from-cm-simulator-6378253427.jpg",
    alt: "The keypad and display of the Apollo guidance computer",
    w: 1920,
    h: 1788,
    tone: "b",
  },
  {
    name: "Copilots",
    href: "/services/copilots-conversational-ai",
    fact: "Assistants inside your product, monitored so you know when they are wrong.",
    src: "/preview/aldrin-apollo-11.jpg",
    alt: "Buzz Aldrin standing on the Moon in his Apollo 11 suit",
    w: 1920,
    h: 1920,
    tone: "a",
  },
  {
    name: "We run it for you",
    href: "/how-we-work",
    fact: "Monitoring, eval regression, model upgrades and on-call. Or take the runbook.",
    src: "/preview/a-delta-iv-heavy-rocket.jpg",
    alt: "A Delta IV Heavy rocket lifting off at night",
    w: 1300,
    h: 865,
    tone: "c",
    pos: "40% 50%",
  },
];

const FAQS = [
  {
    tab: "Pricing",
    q: "How is an engagement priced?",
    a: "You start with a one-week, fixed-fee scoping sprint on one workflow. If you continue, the fee is credited against the build, so you never pay twice to find out what we'd build.",
  },
  {
    tab: "Guarantee",
    q: "What do you guarantee?",
    a: "We'll cut your AI inference bill by 30% in 30 days, measured against your current baseline. If we don't hit it, you don't pay.",
    link: { href: "/guarantee", label: "Read the guarantee" },
  },
  {
    tab: "Ownership",
    q: "Who owns the code once we ship?",
    a: "You do. All of the code, models and runbooks we hand over are yours, with no licence or lock-in to us.",
  },
  {
    tab: "After launch",
    q: "Can you run the system after launch?",
    a: "Yes. Some clients take the code and runbook and run it themselves; others have us operate it monthly: monitoring, eval regression, model upgrades, cost tuning and on-call. You can switch either way later.",
  },
  {
    tab: "Security",
    q: "How do you handle our data?",
    a: "We work inside your infrastructure and access controls, sign the NDA or DPA your legal team needs, and never train shared models on your data.",
    link: { href: "/security", label: "Our security posture" },
  },
  {
    tab: "Starting",
    q: "How fast can we start?",
    a: "A scoping call is usually free within a few days, and the sprint starts the week after. Most clients see a working thin slice within a month of that first call.",
  },
];

// The diagram under "Scope, build, ship": scattered squares (the pilot), squeezed into a ribbon
// (the build), released as ordered rows (production). Seeded, so server and client agree.
function diagram() {
  let seed = 7;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  const squares: { x: number; y: number; t: "p1" | "p2" | "ink" | "acc" }[] = [];
  for (let i = 0; i < 46; i++) {
    squares.push({ x: 8 + rnd() * 360, y: 14 + rnd() * 232, t: rnd() > 0.5 ? "p1" : "p2" });
  }
  for (let c = 0; c < 18; c++) {
    for (let r = 0; r < 3; r++) squares.push({ x: 420 + c * 20, y: 104 + r * 20, t: "ink" });
  }
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 9; c++) squares.push({ x: 852 + c * 38, y: 36 + r * 46, t: "acc" });
  }
  return squares;
}

const SHELF_TONE: Record<string, string> = {
  "Gen AI & RAG": "t1",
  "Agentic AI": "t2",
  Copilots: "t3",
  "Cloud & DevOps": "t4",
  "AI POC / MVP": "t1",
};

export default function HomePreview() {
  const squares = diagram();
  const [lead, left, right] = [testimonials[0], testimonials[1], testimonials[3]];

  return (
    <div className={`ps ${epilogue.variable}`}>
      <PreviewMotion />
      <main className="ps-main">
        <header className="ps-nav">
          <Link href="/preview" className="ps-wordmark">
            Signiance
          </Link>
          <nav aria-label="Main" className="ps-nav-links">
            <a href="#services">Services</a>
            <a href="#work">Work</a>
            <a href="#method">How we work</a>
            <a href="#questions">Questions</a>
          </nav>
          <a href={booking.url} className="ps-btn ps-nav-btn">
            Book a call
          </a>
        </header>

        {/* Hero: a street-poster shout with a concept painting pasted over the seam. */}
        <section className="ps-hero" aria-labelledby="ps-title">
          <div className="ps-hero-field">
            <h1 id="ps-title" className="ps-hero-title">
              <span className="ps-hero-line">AI pilots,</span>
              <span className="ps-hero-line">launched.</span>
            </h1>
            <p className="ps-hero-sub">
              Signiance takes your AI from demo to production in weeks, with the evals, guardrails and monitoring that
              keep it flying. Then we hand it over, or run it for you.
            </p>
          </div>
          <figure className="ps-hero-art">
            <div className="ps-hero-arch">
              <Image
                src="/preview/internal-view-of-the-o-neill-cylinder.jpg"
                alt="Don Davis's 1975 painting for NASA of the inside of an O'Neill cylinder: farmland curving up into a sky of clouds"
                width={1680}
                height={2308}
                priority
                sizes="(max-width: 760px) 60vw, 32vw"
              />
            </div>
          </figure>
          <div className="ps-hero-band">
            <p className="ps-hero-cap">
              Inside an O&apos;Neill cylinder, painted by Don Davis for NASA in 1975. It was never built.
            </p>
            <a href={booking.url} className="ps-btn ps-btn-red">
              Book a scoping call
            </a>
          </div>
        </section>

        {/* The gap: the pilot as a concept painting. */}
        <section className="ps-gap" aria-labelledby="ps-gap-title" data-rise-group>
          <h2 id="ps-gap-title" className="ps-head" data-rise>
            Painted. Never flown.
          </h2>
          <div className="ps-gap-grid">
            <div className="ps-gap-left">
              <p className="ps-statement" data-rise>
                NASA painted these cities in orbit in 1975. None of them ever flew. Most AI pilots stall the same
                way, for five reasons.
              </p>
              <div className="ps-chips">
                <figure className="ps-chip ps-chip-a" data-rise>
                  <Image
                    src="/preview/artwork-by-rick-guidice-space-colonization-bernal.jpg"
                    alt="Rick Guidice's 1976 painting of a Bernal sphere colony, its green interior seen through a ring"
                    width={1920}
                    height={1409}
                    sizes="(max-width: 760px) 44vw, 18vw"
                  />
                  <figcaption>Bernal sphere, Rick Guidice, 1976</figcaption>
                </figure>
                <figure className="ps-chip ps-chip-b" data-rise>
                  <Image
                    src="/preview/internal-view-of-the-stanford-torus.jpg"
                    alt="Don Davis's painting of a town and lake inside the Stanford torus"
                    width={1600}
                    height={1190}
                    sizes="(max-width: 760px) 44vw, 18vw"
                  />
                  <figcaption>Stanford torus, Don Davis, 1975</figcaption>
                </figure>
              </div>
            </div>
            <ol className="ps-failures">
              {FAILURES.map((f) => (
                <li key={f.title} data-rise>
                  <strong>{f.title}</strong> {f.body}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Services as museum specimens on colour mounts. */}
        <section id="services" className="ps-services" aria-labelledby="ps-services-title" data-rise-group>
          <div className="ps-services-head">
            <h2 id="ps-services-title" className="ps-head ps-head-s" data-rise>
              What we launch
            </h2>
            <p className="ps-body" data-rise>
              Five kinds of AI, each built on the cloud foundation that keeps it up, and an option to have us fly it
              afterwards.
            </p>
          </div>
          <ul className="ps-tiles">
            {TILES.map((t) => (
              <li key={t.name} className={`ps-tile${t.wide ? " is-wide" : ""}`} data-rise>
                <Link href={t.href} className="ps-tile-link">
                  <span className={`ps-tile-mount tone-${t.tone}`}>
                    <Image
                      src={t.src}
                      alt={t.alt}
                      width={t.w}
                      height={t.h}
                      sizes={t.wide ? "(max-width: 760px) 92vw, 36vw" : "(max-width: 760px) 46vw, 18vw"}
                      style={t.pos ? { objectPosition: t.pos } : undefined}
                    />
                  </span>
                  <span className="ps-tile-name">{t.name}</span>
                  <span className="ps-tile-fact">{t.fact}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* How it works, with the live thing: pick when you talk, read your own launch dates. */}
        <section id="method" className="ps-method" aria-labelledby="ps-method-title" data-rise-group>
          <div className="ps-method-top">
            <div className="ps-method-copy">
              <h2 id="ps-method-title" className="ps-head" data-rise>
                Scope, build, ship.
              </h2>
              <p className="ps-body" data-rise>
                One workflow at a time. A senior pod of three or four sits with the people doing the work, builds on
                your real data behind a flag, and puts it in front of live traffic with evals, guardrails and
                dashboards in place. Milestones you approve, not hours you audit.
              </p>
            </div>
            <figure className="ps-method-film" data-rise>
              <video
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster="/preview/australia-sounding-rocket-campaign-press-kit-svs14164-poster.jpg"
                width={854}
                height={480}
                aria-hidden="true"
              >
                <source src="/preview/australia-sounding-rocket-campaign-press-kit-svs14164.webm" type="video/webm" />
              </video>
              <figcaption>A NASA sounding rocket leaves the pad, Arnhem Space Centre, 2022.</figcaption>
            </figure>
          </div>

          <svg className="ps-diagram" viewBox="0 0 1200 270" role="img" aria-label="Scattered squares squeezed into a tight ribbon, then released as ordered rows" data-rise>
            {squares.map((s, i) => (
              <rect key={i} x={s.x} y={s.y} width="13" height="13" className={`sq-${s.t}`} />
            ))}
          </svg>

          <LaunchWindow />
        </section>

        {/* Case studies as book spines. */}
        <section id="work" className="ps-work" aria-labelledby="ps-work-title" data-rise-group>
          <div className="ps-work-head">
            <h2 id="ps-work-title" className="ps-head ps-head-s" data-rise>
              Missions flown
            </h2>
            <p className="ps-body" data-rise>
              Nine workflows we took from scope to live traffic. Each spine opens the full story.
            </p>
          </div>
          <ul className="ps-shelf">
            {caseStudyEntries.map((c) => (
              <li key={c.slug} data-rise>
                <Link href={`/case-studies/${c.slug}`} className="ps-spine">
                  <span className="ps-spine-stat">{c.statValue}</span>
                  <span className="ps-spine-title">{c.title}</span>
                  <span className={`ps-spine-tag ${SHELF_TONE[c.category] ?? "t1"}`}>
                    {c.industry} · {c.category}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* One figure owns the screen, over the launch photograph. */}
        <section className="ps-stat" aria-labelledby="ps-stat-title">
          <Image
            className="ps-stat-photo"
            src="/preview/apollo-11-launch2.jpg"
            alt="Apollo 11's Saturn V clearing the tower, seen from above, 16 July 1969"
            width={1920}
            height={2400}
            sizes="100vw"
          />
          <div className="ps-stat-inner" data-rise-group>
            <h2 id="ps-stat-title" className="ps-head ps-head-s" data-rise>
              Scope to live traffic
            </h2>
            <div className="ps-stat-fig" data-rise>
              <p className="ps-figure">
                5<sup>wks</sup>
              </p>
              <p className="ps-stat-cap">
                The median length of our last nine engagements, from the first scoping week to production. The
                shortest took three weeks, the longest eight.
              </p>
            </div>
            <dl className="ps-stat-more" data-rise>
              <div>
                <dt>30%</dt>
                <dd>average cut in running cost</dd>
              </div>
              <div>
                <dt>50</dt>
                <dd>workflows shipped and handed over</dd>
              </div>
              <div>
                <dt>20+</dt>
                <dd>startups and teams we&apos;ve shipped for</dd>
              </div>
            </dl>
            <p className="ps-stat-credit">Apollo 11 leaves the pad, 16 July 1969. The painting was the pilot; this is production.</p>
          </div>
        </section>

        {/* One large voice, two small ones. */}
        <section className="ps-voices" aria-labelledby="ps-voices-title" data-rise-group>
          <h2 id="ps-voices-title" className="ps-voices-title" data-rise>
            What clients say
          </h2>
          <blockquote className="ps-lead-quote" data-rise>
            <p>
              &ldquo;They have always been {lead.quoteHighlight}.&rdquo;
            </p>
            <footer>
              {lead.name}, {lead.role}, {lead.company === "THEMAGIC5 INC." ? "TheMagic5" : lead.company}
            </footer>
          </blockquote>
          <div className="ps-corner-quotes">
            {[left, right].map((t) => (
              <blockquote key={t.name} className="ps-small-quote" data-rise>
                <p>
                  &ldquo;{t.quoteBefore} {t.quoteHighlight}
                  {t.quoteAfter}&rdquo;
                </p>
                <footer>
                  <span>{t.name}</span>
                  <span>
                    {t.role}, {t.company}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>

        <section id="questions" className="ps-faq" aria-labelledby="ps-faq-title" data-rise-group>
          <h2 id="ps-faq-title" className="ps-head" data-rise>
            Before you book
          </h2>
          <FaqDrawer items={FAQS} />
        </section>

        <a href={booking.url} className="ps-cta">
          <span className="ps-cta-note">
            Thirty minutes with the people who&apos;d do the work. The scoping sprint can start the week after.
          </span>
          <svg className="ps-cta-arrow" viewBox="0 0 48 48" aria-hidden="true">
            <path d="M12 36 36 12M16 12h20v20" fill="none" stroke="currentColor" strokeWidth="5" />
          </svg>
          <span className="ps-cta-word" aria-hidden="true">
            Book
          </span>
          <span className="ps-sr">Book a scoping call</span>
        </a>
      </main>

      <footer className="ps-footer">
        <div className="ps-footer-cols">
          <div>
            <h2 className="ps-footer-h">Services</h2>
            <ul>
              {TILES.slice(0, 5).map((t) => (
                <li key={t.href}>
                  <Link href={t.href}>{t.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="ps-footer-h">Company</h2>
            <ul>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/how-we-work">How we work</Link></li>
              <li><Link href="/case-studies">Case studies</Link></li>
              <li><Link href="/readiness">AI readiness check</Link></li>
              <li><Link href="/blog">Blog</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="ps-footer-h">Talk to us</h2>
            <ul>
              <li><a href={booking.url}>Book a scoping call</a></li>
              <li><a href={`mailto:${contactEmail}`}>{contactEmail}</a></li>
              <li><Link href="/security">Security</Link></li>
              <li><Link href="/privacy">Privacy</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="ps-footer-h">Elsewhere</h2>
            <ul>
              <li><a href={socialLinks.linkedin}>LinkedIn</a></li>
              <li><a href={socialLinks.x}>X</a></li>
              <li><a href={socialLinks.youtube}>YouTube</a></li>
              <li><a href={socialLinks.instagram}>Instagram</a></li>
            </ul>
          </div>
        </div>
        <p className="ps-credits">
          Pictures and footage, all public domain or CC0 unless noted:{" "}
          {CREDITS.map((c, i) => (
            <span key={c.href}>
              <a href={c.href}>{c.title}</a> by {c.by}
              {c.licence ? ` (${c.licence})` : ""}
              {i < CREDITS.length - 1 ? "; " : "."}
            </span>
          ))}
        </p>
        <svg className="ps-footer-mark" viewBox="0 0 1000 178" role="img" aria-label="Signiance">
          <text x="0" y="150" textLength="1000" lengthAdjust="spacingAndGlyphs">
            Signiance
          </text>
        </svg>
        <p className="ps-legal">© 2026 Signiance Technologies LLP. AWS Advanced Tier Services Partner.</p>
      </footer>
    </div>
  );
}

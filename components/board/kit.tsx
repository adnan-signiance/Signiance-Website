import type { CSSProperties, ReactElement, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check } from "iconoir-react";
import Icon from "../Icon";
import CalBooking from "../CalBooking";
import HeroHeading from "../HeroHeading";
import Section from "../home/Section";
import { MeetingArt, SERVICE_ART } from "../iso/art";
import { hasCasePhoto } from "@/lib/caseMedia";
import { services, type CaseStudyEntry } from "@/lib/data";

/**
 * The pieces every inner page is built from. They follow the home page's board: tiles in the brand's five
 * grounds, 8px apart, inside the site's frame, with an isometric drawing where a picture is needed.
 * The styles are in app/board.css, on the tokens the home page sets on `.hv`.
 */

export type Tone = "soft" | "pale" | "pine" | "mid" | "ink" | "volt";
export type Art = (p: { className?: string }) => ReactElement;

const ISO: Record<Tone, string | undefined> = { soft: undefined, pale: undefined, pine: "iso--dark", mid: "iso--dark", ink: "iso--ink", volt: "iso--volt" };
export const isDark = (t: Tone) => t === "pine" || t === "mid" || t === "ink";
/** Stagger for tiles that arrive together. */
export const later = (i: number, extra?: CSSProperties) => ({ "--d": `${i * 80}ms`, ...extra }) as CSSProperties;

/** Each practice keeps one ground wherever it appears. */
export const PRACTICE_TONE: Record<string, Tone> = {
  "agentic-ai-development": "pine",
  "gen-ai-rag-solutions": "pale",
  "ai-poc-mvp-development": "ink",
  "copilots-conversational-ai": "volt",
  "cloud-architecture-devops": "mid",
  "ai-security": "ink",
};
export const practiceOf = (category: string) => services.find((s) => s.short === category)?.slug ?? "";

export function Drawing({ art: A, tone, className = "" }: { art: Art; tone: Tone; className?: string }) {
  return (
    <div className={`bd-art iso-hover ${className}`.trim()} aria-hidden="true">
      <A className={ISO[tone]} />
    </div>
  );
}

export function Checks({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`bd-checks ${className}`.trim()}>
      {items.map((t) => (
        <li key={t}>
          <Icon as={Check} size={20} />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

/** The one action of a tile, in the colour its ground needs. */
export function Action({ href, tone = "soft", children }: { href: string; tone?: Tone; children: ReactNode }) {
  const cls = isDark(tone) ? "hv-btn hv-btn--paper hv-press" : "btn-hero-primary hv-press";
  return href.startsWith("mailto:") ? (
    <a href={href} className={cls}>
      {children}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

/**
 * The first screen: the title, what it means and the action on the left, and one field of colour on the
 * right holding the page's own drawing, a photograph, or something to use (`aside`). With none of those
 * the words are centred across the page.
 */
export function BoardHero({
  title,
  lead,
  meta,
  children,
  art,
  tone = "pine",
  photo,
  aside,
  long = false,
  className = "",
}: {
  title: string;
  lead?: ReactNode;
  meta?: ReactNode;
  children?: ReactNode;
  art?: Art;
  tone?: Tone;
  photo?: string;
  aside?: ReactNode;
  /** A step down in size, for titles written as a sentence. */
  long?: boolean;
  className?: string;
}) {
  const plain = !art && !photo && !aside;
  return (
    <Section board className={`bd-hero${plain ? " bd-hero--plain" : ""}${aside ? " bd-hero--aside" : ""} ${className}`.trim()}>
      <div className="bd-hero-text">
        <HeroHeading className={`bd-h1${long ? " bd-h1--long" : ""}`}>{title}</HeroHeading>
        {meta ? <div className="bd-hero-meta hero-rise hero-d1">{meta}</div> : null}
        {lead ? <div className="bd-hero-lead hero-rise hero-d1">{lead}</div> : null}
        {children ? <div className="bd-hero-more hero-rise hero-d2">{children}</div> : null}
      </div>
      {plain ? null : (
        <div className={`bd-field bd-t--${aside ? "soft" : tone} hero-rise hero-d2`}>
          {aside ?? (photo ? (
            <Image src={photo} alt="" fill priority sizes="(max-width: 900px) 100vw, 540px" className="bd-photo" />
          ) : art ? (
            <Drawing art={art} tone={tone} />
          ) : null)}
        </div>
      )}
    </Section>
  );
}

/** A section with its heading at the left text edge and, if it needs one, a line at the far right. */
export function BoardSection({
  id,
  title,
  note,
  tone,
  className = "",
  children,
}: {
  id: string;
  title: string;
  note?: ReactNode;
  /** The whole row in one colour, as the home page does for its work and contact rows. */
  tone?: Tone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Section className={`bd-sec${tone ? ` bd-t--${tone}` : ""} ${className}`.trim()} labelledBy={id}>
      <div className="bd-head">
        <h2 id={id} className="hv-h2" data-r>
          {title}
        </h2>
        {note ? (
          <div className="bd-head-note" data-r>
            {note}
          </div>
        ) : null}
      </div>
      {children}
    </Section>
  );
}

/** A tile of words, with a drawing above them when there is one. */
export function Tile({
  title,
  body,
  tone = "soft",
  art,
  i = 0,
  className = "",
  children,
}: {
  title: string;
  body?: string;
  tone?: Tone;
  art?: Art;
  i?: number;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={`bd-tile bd-t--${tone} ${className}`.trim()} data-r style={later(i)}>
      {art ? <Drawing art={art} tone={tone} /> : null}
      <div className="bd-tile-text">
        <h3 className="hv-h3">{title}</h3>
        {body ? <p>{body}</p> : null}
        {children}
      </div>
    </div>
  );
}

/** One engagement: its photograph (or its practice's drawing), then the number it moved. */
export function CaseTile({ entry, i = 0, heading: H = "h3" }: { entry: CaseStudyEntry; i?: number; heading?: "h3" | "h4" }) {
  const slug = practiceOf(entry.category);
  const tone = PRACTICE_TONE[slug] ?? "pine";
  const A = SERVICE_ART[slug];
  return (
    <Link href={`/case-studies/${entry.slug}`} className="bd-case" data-r style={later(i % 3)}>
      <span className={`bd-case-media bd-t--${tone}`}>
        {hasCasePhoto(entry.image) ? (
          <Image src={entry.image} alt="" fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 420px" className="bd-photo" />
        ) : A ? (
          <span className="bd-art" aria-hidden="true">
            <A className={ISO[tone]} />
          </span>
        ) : null}
      </span>
      <span className="bd-case-text">
        {entry.statValue ? (
          <span className="bd-case-stat">
            <strong>{entry.statValue}</strong> {entry.statLabel}
          </span>
        ) : null}
        <H className="hv-h3">{entry.title}</H>
        <span className="bd-case-body">{entry.teaser}</span>
        <span className="bd-case-meta">
          {entry.industry}, {entry.category}
        </span>
      </span>
    </Link>
  );
}

/** The close of every page: the ask on Pine, and the booking itself beside it. */
export function BoardClose({ title, lead, children }: { title: string; lead: ReactNode; children?: ReactNode }) {
  return (
    <Section board className="bd-close" labelledBy="bd-close-h">
      <div className="bd-close-ask bd-t--pine" data-r>
        <div className="bd-close-words">
          <h2 id="bd-close-h" className="hv-h2">
            {title}
          </h2>
          <p className="hv-lead">{lead}</p>
        </div>
        <Drawing art={MeetingArt} tone="pine" />
      </div>
      <div className="bd-close-book bd-t--pale" data-r style={later(1)}>
        {children ?? <CalBooking />}
      </div>
    </Section>
  );
}

import Link from "next/link";
import { Check } from "iconoir-react";
import Icon from "./Icon";
import Section from "./home/Section";
import { SERVICE_ART } from "./iso/art";
import { Action, BoardClose, BoardHero, BoardSection, CaseTile, Drawing, later, PRACTICE_TONE, Tile, type Tone } from "./board/kit";
import { services, type CaseStudyEntry, type Service } from "@/lib/data";

const CAPS: Tone[] = ["pale", "mid", "pine"];

/** One practice: what it does, what you get, who it suits, the work done in it, what it guards against, and the other five. */
export default function ServiceDetail({ service, relatedCases }: { service: Service; relatedCases: CaseStudyEntry[] }) {
  const others = services.filter((s) => s.id !== service.id);

  return (
    <>
      <BoardHero title={service.title} art={SERVICE_ART[service.slug]} tone={PRACTICE_TONE[service.slug]} lead={<p>{service.long}</p>}>
        <Action href="/contact#book">Book a scoping call</Action>
        <Link href="#included" className="hv-link hv-link--line">
          What you get
        </Link>
      </BoardHero>

      <BoardSection id="included" title="What you get" note={<p>{service.whatIsIt}</p>}>
        <div className="bd-row bd-steps3">
          {service.capabilities.map((c, i) => (
            <Tile key={c.title} title={c.title} body={c.body} tone={CAPS[i % 3]} i={i} className="bd-c4" />
          ))}
        </div>
      </BoardSection>

      {service.risks ? (
        <BoardSection
          id="risks"
          title="What we try to break"
          note={
            <p>
              Drawn from the OWASP Top 10 for AI apps. For how we look after your data, see{" "}
              <Link href="/security" className="hv-link hv-link--line">
                our security page
              </Link>
            </p>
          }
        >
          <ul className="bd-lanes">
            {service.risks.map((r, i) => (
              <li key={r.title} className="bd-risk" data-r style={later(i % 3)}>
                <h3 className="hv-h3">{r.title}</h3>
                <p>{r.attack}</p>
                <p className="bd-risk-fix">
                  <Icon as={Check} size={20} />
                  <span>{r.fix}</span>
                </p>
              </li>
            ))}
          </ul>
        </BoardSection>
      ) : null}

      <Section board labelledBy="bd-who-h">
        <div className="bd-row">
          <div className="bd-tile bd-t--ink bd-c6" data-r>
            <h2 id="bd-who-h" className="hv-h2">
              Who it&apos;s for
            </h2>
            <ul className="bd-list">
              {service.whoItsFor.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </div>
          <div className="bd-c6" data-r style={later(1)}>
            <h2 className="sr-only">Built with</h2>
            <ul className="bd-tech">
              {service.techStackDetail.map((t) => (
                <li key={t.name}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={t.logo} alt="" width={34} height={34} loading="lazy" />
                  <span>{t.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {relatedCases.length > 0 ? (
        <BoardSection id="bd-cases-h" title={`Shipped in ${service.short}`}>
          <div className="bd-cases" data-count={relatedCases.length}>
            {relatedCases.map((c, i) => (
              <CaseTile key={c.id} entry={c} i={i} />
            ))}
          </div>
        </BoardSection>
      ) : null}

      <BoardSection id="bd-others-h" title="The other practices">
        <div className="bd-five bd-others">
          {others.map((s, i) => {
            const Art = SERVICE_ART[s.slug];
            const tone = PRACTICE_TONE[s.slug] ?? "soft";
            return (
              <Link key={s.id} href={`/services/${s.slug}`} className={`bd-tile bd-t--${tone}`} data-r style={later(i)}>
                {Art ? <Drawing art={Art} tone={tone} /> : null}
                <h3 className="hv-h3">{s.title}</h3>
              </Link>
            );
          })}
        </div>
      </BoardSection>

      <BoardClose title="Not sure this is the right practice?" lead="Tell us the workflow. We'll tell you which of the six gets you there fastest." />
    </>
  );
}

import Image from "next/image";
import Section from "./Section";
import VoicesGrid from "./VoicesGrid";
import { testimonials } from "@/lib/data";

const quoteOf = (t: (typeof testimonials)[number]) =>
  `${t.quoteBefore} ${t.quoteHighlight}${t.quoteAfter}`.replace(/\s+([,.])/g, "$1");

/** What clients say, each with a shallow frame: the person, then their company's mark. */
export default function HomeVoices() {
  return (
    <Section className="hv-say" labelledBy="hv-say-h">
      <h2 id="hv-say-h" className="hv-h2 hv-say-h" data-r>
        In their words
      </h2>
      <VoicesGrid count={testimonials.length}>
        {testimonials.map((t, i) => (
          <figure key={t.name} className="hv-q" data-r style={{ "--d": `${(i % 3) * 80}ms` } as React.CSSProperties}>
            <div className="hv-q-frame">
              {t.photo ? (
                <Image src={t.photo} alt={`${t.name}, ${t.role}, ${t.company}`} width={128} height={128} className="hv-q-face" />
              ) : (
                <span className="hv-q-face hv-q-initials" aria-hidden="true">
                  {t.initials}
                </span>
              )}
              <span className="hv-q-co">
                {t.logo ? (
                  <Image src={t.logo} alt={t.company} width={200} height={90} className="hv-q-logo" />
                ) : (
                  <span className="hv-q-coname">{t.company}</span>
                )}
              </span>
            </div>
            <figcaption className="hv-q-who">
              <strong>{t.name}</strong> {t.role}, {t.company}
            </figcaption>
            <blockquote className="hv-q-text">
              <p>{quoteOf(t)}</p>
            </blockquote>
          </figure>
        ))}
      </VoicesGrid>
    </Section>
  );
}

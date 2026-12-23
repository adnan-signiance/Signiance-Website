import type { Metadata } from "next";
import Link from "next/link";
import BoardPage from "@/components/board/BoardPage";
import { INDUSTRY } from "@/components/board/industryArt";
import { BoardClose, BoardHero, BoardSection, Drawing, later } from "@/components/board/kit";
import Section from "@/components/home/Section";
import JsonLd from "@/components/JsonLd";
import { getCaseStudies } from "@/lib/content/caseStudies";
import { industries } from "@/lib/industries";
import { breadcrumbSchema, jsonLdGraph, organizationSchema } from "@/lib/schema";

const description = "Production AI and cloud work for logistics, healthcare, financial services, legal, retail, engineering and SaaS teams, each with a measured result.";

export const metadata: Metadata = {
  title: "Industries",
  description,
  alternates: { canonical: "/industries" },
  openGraph: { title: "Industries we build for · Signiance", description, url: "/industries", type: "website" },
};

const SPAN = ["bd-c7", "bd-c5", "bd-c4", "bd-c4", "bd-c4", "bd-c5", "bd-c7"];

const SAME = [
  { title: "One workflow first", body: "We scope and ship a single workflow before anyone talks about a roadmap." },
  { title: "Your number, measured", body: "Each engagement starts from a figure your team already tracks." },
  { title: "You own all of it", body: "Code, infrastructure, evals and runbook are yours from the first commit." },
];

export default async function IndustriesPage() {
  const studies = await getCaseStudies();
  return (
    <BoardPage>
      <JsonLd
        json={jsonLdGraph(
          organizationSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Industries", path: "/industries" },
          ])
        )}
      />
      <BoardHero
        title="Built for how your field works"
        lead={<p>Every industry breaks AI in its own way. Pick yours to see what we built there and where we would start.</p>}
      />

      <Section board labelledBy="bd-ind-h">
        <h2 id="bd-ind-h" className="sr-only">
          Choose an industry
        </h2>
        <div className="bd-row">
          {industries.map((ind, i) => {
            const { art, tone } = INDUSTRY[ind.slug];
            const study = studies.find((c) => c.slug === ind.cases[0]);
            return (
              <Link key={ind.slug} href={`/industries/${ind.slug}`} className={`bd-tile bd-ind bd-t--${tone} ${SPAN[i] ?? "bd-c4"}`} data-r style={later(i % 3)}>
                <Drawing art={art} tone={tone} />
                <div className="bd-tile-text">
                  <h3 className="hv-h3">{ind.name}</h3>
                  {study?.statValue ? (
                    <span className="bd-ind-stat">
                      <strong>{study.statValue}</strong> {study.statLabel}
                    </span>
                  ) : null}
                </div>
              </Link>
            );
          })}
        </div>
      </Section>

      <BoardSection id="same" title="What never changes" tone="ink">
        <ul className="bd-why bd-why--3">
          {SAME.map((s, i) => (
            <li key={s.title} data-r style={later(i)}>
              <h3 className="hv-h3">{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ul>
      </BoardSection>

      <BoardClose title="Don't see your field?" lead="Tell us the workflow. If we haven't done anything like it, we'll say so on the call." />
    </BoardPage>
  );
}

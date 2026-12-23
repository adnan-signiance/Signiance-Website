import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NavArrowRight } from "iconoir-react";
import BoardPage from "@/components/board/BoardPage";
import { INDUSTRY } from "@/components/board/industryArt";
import { Action, BoardClose, BoardHero, BoardSection, Drawing, later } from "@/components/board/kit";
import Icon from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import { getCaseStudies } from "@/lib/content/caseStudies";
import { bookingPromise, services, type CaseStudyEntry } from "@/lib/data";
import { industries } from "@/lib/industries";
import { breadcrumbSchema, jsonLdGraph, organizationSchema } from "@/lib/schema";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => industries.map((i) => ({ slug: i.slug }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const ind = industries.find((i) => i.slug === slug);
  if (!ind) return {};
  const url = `/industries/${ind.slug}`;
  return {
    title: ind.metaTitle,
    description: ind.lead,
    alternates: { canonical: url },
    openGraph: { title: `${ind.metaTitle} · Signiance`, description: ind.lead, url, type: "website" },
    twitter: { card: "summary_large_image", title: `${ind.metaTitle} · Signiance`, description: ind.lead },
  };
}

/** One industry: what changed for a team in it, what we would build first, and what has to be right. */
export default async function IndustryPage({ params }: Params) {
  const { slug } = await params;
  const ind = industries.find((i) => i.slug === slug);
  if (!ind) notFound();

  const { art, tone } = INDUSTRY[ind.slug];
  const all = await getCaseStudies();
  const studies = ind.cases.map((s) => all.find((c) => c.slug === s)).filter((c): c is CaseStudyEntry => Boolean(c));
  const others = industries.filter((i) => i.slug !== ind.slug);

  return (
    <BoardPage>
      <JsonLd
        json={jsonLdGraph(
          organizationSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Industries", path: "/industries" },
            { name: ind.name, path: `/industries/${ind.slug}` },
          ])
        )}
      />
      <BoardHero title={ind.title} meta={ind.name} art={art} tone={tone} lead={<p>{ind.lead}</p>}>
        <Action href="/contact#book">Book a scoping call</Action>
        <Link href="#start" className="hv-link hv-link--line">
          Where to start
        </Link>
      </BoardHero>

      {studies.length > 0 ? (
        <BoardSection id="changed" title={studies.length > 1 ? "What changed for two teams" : "What changed for one team"}>
          {studies.map((c) => (
            <article key={c.slug} className="bd-ba">
              <div className="bd-tile bd-t--soft" data-r>
                <h3 className="hv-h3">Before</h3>
                <p>{c.challenge}</p>
              </div>
              <div className="bd-tile bd-ba-after bd-t--pine" data-r style={later(1)}>
                {c.statValue ? (
                  <p className="bd-ba-n">
                    <strong>{c.statValue}</strong> {c.statLabel}
                  </p>
                ) : null}
                <div className="bd-tile-text">
                  <h3 className="hv-h3">After</h3>
                  <p>{c.result}</p>
                  <div className="bd-ba-more">
                    <Action href={`/case-studies/${c.slug}`} tone="pine">
                      Read the case study
                    </Action>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </BoardSection>
      ) : null}

      <BoardSection id="start" title="Where we would start" note={<p>Pick one. We scope it in a week, for a fixed fee.</p>}>
        <ul className="bd-lanes">
          {ind.builds.map((b, i) => {
            const practice = services.find((s) => s.slug === b.practice);
            return (
              <li key={b.title} data-r style={later(i)}>
                <Link href={`/services/${b.practice}`} className="bd-lane">
                  <h3 className="hv-h3">{b.title}</h3>
                  <span>{b.body}</span>
                  <span className="bd-lane-go">
                    {practice?.short}
                    <Icon as={NavArrowRight} size={18} />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </BoardSection>

      <BoardSection id="right" title="What has to be right" tone="ink">
        <ul className="bd-why bd-why--3">
          {ind.rules.map((r, i) => (
            <li key={r.title} data-r style={later(i)}>
              <h3 className="hv-h3">{r.title}</h3>
              <p>{r.body}</p>
            </li>
          ))}
        </ul>
      </BoardSection>

      <BoardSection id="others" title="Other industries">
        <div className="bd-six">
          {others.map((o, i) => {
            const d = INDUSTRY[o.slug];
            return (
              <Link key={o.slug} href={`/industries/${o.slug}`} className={`bd-tile bd-t--${d.tone}`} data-r style={later(i % 3)}>
                <Drawing art={d.art} tone={d.tone} />
                <h3 className="hv-h3">{o.name}</h3>
              </Link>
            );
          })}
        </div>
      </BoardSection>

      <BoardClose title={ind.ask} lead={`${bookingPromise} You leave with a scoped plan either way.`} />
    </BoardPage>
  );
}

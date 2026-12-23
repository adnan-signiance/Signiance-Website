import type { Metadata } from "next";
import BoardPage from "@/components/board/BoardPage";
import CaseStudiesHero from "@/components/CaseStudiesHero";
import CaseStudiesGrid from "@/components/CaseStudiesGrid";
import HomeVoices from "@/components/home/HomeVoices";
import { BoardClose } from "@/components/board/kit";
import { bookingPromise } from "@/lib/data";
import JsonLd from "@/components/JsonLd";
import { getCaseStudies, pickFeatured } from "@/lib/content/caseStudies";
import { breadcrumbSchema, caseStudyListSchema, jsonLdGraph, organizationSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Outcomes, not case-study theatre. Every engagement shipped to production and was measured against a number the client cared about.",
  alternates: { canonical: "/case-studies" },
  openGraph: {
    title: "Case Studies · Signiance",
    description:
      "Every engagement shipped to production and was measured against a number the client cared about.",
    url: "/case-studies",
  },
};

export default async function CaseStudiesPage() {
  const entries = await getCaseStudies();

  return (
    <BoardPage>
      <JsonLd
        json={jsonLdGraph(
          organizationSchema(),
          caseStudyListSchema(entries),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Case Studies", path: "/case-studies" },
          ])
        )}
      />
      <CaseStudiesHero featured={pickFeatured(entries)} />
      <CaseStudiesGrid entries={entries} />
      <HomeVoices />
      <BoardClose title="Want outcomes like this for your workflow?" lead={`${bookingPromise} You leave with a scoped plan either way.`} />
    </BoardPage>
  );
}

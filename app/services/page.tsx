import type { Metadata } from "next";
import BoardPage from "@/components/board/BoardPage";
import ServicesHero from "@/components/ServicesHero";
import ServicesList from "@/components/ServicesList";
import { BoardClose } from "@/components/board/kit";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, jsonLdGraph, organizationSchema, serviceListSchema } from "@/lib/schema";

// Long enough that search engines do not pad the snippet with arbitrary page text.
const servicesDescription =
  "Five practices that take AI from idea to production for startups. One senior team, scoped in a week, shipped in weeks, with evals, monitoring and cost controls built in.";

export const metadata: Metadata = {
  title: "Services",
  description: servicesDescription,
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services · Signiance",
    description: servicesDescription,
    url: "/services",
  },
};

export default function ServicesPage() {
  return (
    <BoardPage>
      <JsonLd
        json={jsonLdGraph(
          organizationSchema(),
          serviceListSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ])
        )}
      />
      <ServicesHero />
      <ServicesList />
      <BoardClose
        title="Not sure which practice fits?"
        lead="Tell us the workflow, or the pilot that's stuck. We'll tell you which practice gets it to production fastest, and if it's not worth building, we'll say so."
      />
    </BoardPage>
  );
}

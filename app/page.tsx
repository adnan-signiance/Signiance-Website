import "./home-v2.css";
import "./home-iso.css";
import "./home-tech.css";
import PageShell from "@/components/PageShell";
import JsonLd from "@/components/JsonLd";
import HomeRoot from "@/components/home/HomeRoot";
import HomeHero from "@/components/home/HomeHero";
import HomeProof from "@/components/home/HomeProof";
import HomeStuck from "@/components/home/HomeStuck";
import HomeBuild from "@/components/home/HomeBuild";
import HomeTech from "@/components/home/HomeTech";
import HomeOnCall from "@/components/home/HomeOnCall";
import HomeHow from "@/components/home/HomeHow";
import HomeNumbers from "@/components/home/HomeNumbers";
import HomeWork from "@/components/home/HomeWork";
import HomeVoices from "@/components/home/HomeVoices";
import HomeGuarantee from "@/components/home/HomeGuarantee";
import HomeFaq from "@/components/home/HomeFaq";
import HomeFounder from "@/components/home/HomeFounder";
import HomeContact from "@/components/home/HomeContact";
import { faqSchema, jsonLdGraph, organizationSchema, websiteSchema } from "@/lib/schema";

/**
 * The home page as one board of tiles inside the site's frame. The idea: the production board
 * Signiance hands over with every system it ships (evals, traces, cost, guardrails, security, who is on
 * call) becomes the board the page is built from, and the frame's rails and section lines are the
 * board's edges. Each section is one row of it, closed by its own line and corner marks.
 *
 * The order is the argument: what we do and the live board that shows it, who we've done it for, why
 * pilots stall, what we build and what we build it with, why us, how an engagement runs, what it adds up to, the work, what clients
 * say, the guarantee, the questions, the founder's word, then the ask (#contact, which holds the booking
 * widget and the enquiry form, with the readiness check as the softer offer).
 *
 * The older home sections (components/Hero.tsx and the rest) are still used by /how-we-work and the
 * tests, so this page has its own components under components/home and its own stylesheet.
 */
export default function Home() {
  return (
    <PageShell home>
      <JsonLd json={jsonLdGraph(organizationSchema(), websiteSchema(), faqSchema())} />
      <HomeRoot>
        <HomeHero />
        <HomeProof />
        <HomeStuck />
        <HomeBuild />
        <HomeTech />
        <HomeOnCall />
        <HomeHow />
        <HomeNumbers />
        <HomeWork />
        <HomeVoices />
        <HomeGuarantee />
        <HomeFaq />
        <HomeFounder />
        <HomeContact />
      </HomeRoot>
    </PageShell>
  );
}

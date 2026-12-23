import type { Metadata } from "next";
import Link from "next/link";
import BoardPage from "@/components/board/BoardPage";
import { BoardHero, BoardSection, Checks, Drawing, later, Tile } from "@/components/board/kit";
import CalBooking from "@/components/CalBooking";
import ContactForm from "@/components/ContactForm";
import Section from "@/components/home/Section";
import { MeetingArt, ScopeArt, SliceArt } from "@/components/iso/art";
import { PostboxArt } from "@/components/iso/industries";
import JsonLd from "@/components/JsonLd";
import OfficeTime from "@/components/OfficeTime";
import { booking, contactEmail, faqs, socialLinks } from "@/lib/data";
import { breadcrumbSchema, jsonLdGraph, organizationSchema } from "@/lib/schema";

const description = `Write to Signiance or book a ${booking.durationMinutes}-minute scoping call. We reply within a business day, from Bengaluru and Rajkot.`;

export const metadata: Metadata = {
  title: "Contact us",
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact Signiance", description, url: "/contact", type: "website" },
};

/** The questions people ask before they write, from the home page's own list. */
const ASKED = ["How is an engagement priced?", "How do you handle our data and security?", "Can AWS help fund the first project?", "Can you run the system after launch?"];

export default function ContactPage() {
  return (
    <BoardPage>
      <JsonLd
        json={jsonLdGraph(
          organizationSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ])
        )}
      />
      <BoardHero
        title="Tell us what keeps breaking"
        lead={
          <>
            <p>One workflow is enough to start. We&apos;ll tell you whether it&apos;s worth building and what it would take.</p>
            <Checks items={["An answer within a business day", "Read by the people who'd do the work", "A plain no if it isn't worth building"]} />
          </>
        }
        aside={
          <div className="bd-form">
            <h2 className="hv-h3">Write to us</h2>
            <ContactForm intent="scoping-call" source="/contact" />
          </div>
        }
      >
        <a href="#book" className="hv-link hv-link--line">
          Book a call instead
        </a>
        <a href={`mailto:${contactEmail}`} className="hv-link hv-link--line">
          {contactEmail}
        </a>
      </BoardHero>

      <Section id="book" board className="bd-close" labelledBy="bd-book-h">
        <div className="bd-close-ask bd-t--pine" data-r>
          <div className="bd-close-words">
            <h2 id="bd-book-h" className="hv-h2">
              Book a scoping call
            </h2>
            <p className="hv-lead">{booking.durationMinutes} minutes with the people who&apos;d do the work. You leave with a scoped plan either way.</p>
          </div>
          <Drawing art={MeetingArt} tone="pine" />
        </div>
        <div className="bd-close-book bd-t--pale" data-r style={later(1)}>
          <CalBooking />
        </div>
      </Section>

      <BoardSection id="next" title="What happens next">
        <div className="bd-row bd-steps3">
          <Tile title="We read it and reply" body="Within a business day, usually sooner, from someone who could work on it." tone="pale" art={PostboxArt} className="bd-c4" />
          <Tile title="We talk it through" body="A scoping call is usually available within a few days. We say plainly if it isn't worth building." tone="mid" art={ScopeArt} i={1} className="bd-c4" />
          <Tile title="We scope one workflow" body="A one-week, fixed-fee sprint can start the week after. The fee is credited to the build if you go on." tone="ink" art={SliceArt} i={2} className="bd-c4" />
        </div>
      </BoardSection>

      <Section board labelledBy="bd-where-h">
        <div className="bd-row">
          <div className="bd-tile bd-where bd-t--volt bd-c7" data-r>
            <h2 id="bd-where-h" className="hv-h2">
              Bengaluru and Rajkot
            </h2>
            <OfficeTime />
          </div>
          <div className="bd-tile bd-where bd-t--soft bd-c5" data-r style={later(1)}>
            <h2 className="hv-h3">Other ways to reach us</h2>
            <ul className="bd-reach">
              <li>
                <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
              </li>
              <li>
                <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer">
                  Signiance on LinkedIn
                </a>
              </li>
              <li>
                <Link href="/careers">Work with us</Link>
              </li>
              <li>
                <Link href="/readiness">Check your AI readiness first</Link>
              </li>
            </ul>
          </div>
        </div>
      </Section>

      <BoardSection id="asked" title="Asked before the first call">
        <div className="bd-qa">
          {faqs
            .filter((f) => ASKED.includes(f.question))
            .map((f, i) => (
              <Tile key={f.question} title={f.question} body={f.answer} i={i % 2}>
                {f.link ? (
                  <p>
                    <Link href={f.link.href} className="hv-link hv-link--line">
                      {f.link.label}
                    </Link>
                  </p>
                ) : null}
              </Tile>
            ))}
        </div>
      </BoardSection>
    </BoardPage>
  );
}

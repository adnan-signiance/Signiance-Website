"use client";

import Image from "next/image";

import { useRef } from "react";
import Link from "next/link";
import { ServicePlate } from "./iso/art";
import { hasCasePhoto } from "@/lib/caseMedia";
import { services, type CaseStudyEntry } from "@/lib/data";
import Icon from "./Icon";
import { NavArrowRight } from "iconoir-react";

export default function RelatedCaseStudies({ cases }: { cases: CaseStudyEntry[] }) {
  const gridRef = useRef<HTMLDivElement | null>(null);

  if (cases.length === 0) return null;

  return (
    <div className="grid-related-cases" ref={gridRef}>
      {cases.map((r) => (
        <div key={r.id} className="related-case-cell">
          <div className="case-cell-frame">
            {hasCasePhoto(r.image) ? (
              <Image src={r.image} alt="" fill className="case-cell-bg" sizes="(max-width: 900px) 100vw, 33vw" />
            ) : (
              <ServicePlate slug={services.find((s) => s.short === r.category)?.slug ?? ""} className="case-cell-plate" dark />
            )}
            <div className="case-cell-scrim" />
            <Link href={`/case-studies/${r.slug}`} className="case-cell-overlay">
              <div className="case-cell-bottom-row">
                <div>
                  <div className="case-cell-tag">{r.tag}</div>
                  <h4 className="case-cell-title" style={{ fontSize: "var(--fs-lead)" }}>
                    {r.title}
                  </h4>
                </div>
                <span className="case-cell-cta">
                  <span className="case-cell-cta-arrow-in">
                    <Icon as={NavArrowRight} size={14} style={{ color: "var(--color-ink)" }} />
                  </span>
                  <span>Read case study</span>
                  <span className="case-cell-cta-arrow-out">
                    <Icon as={NavArrowRight} size={14} style={{ color: "var(--color-ink)" }} />
                  </span>
                </span>
              </div>
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}

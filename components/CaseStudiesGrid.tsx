"use client";

import { useState } from "react";
import { BoardSection, CaseTile } from "./board/kit";
import { caseStudyFilters, type CaseStudyEntry } from "@/lib/data";

export default function CaseStudiesGrid({ entries }: { entries: CaseStudyEntry[] }) {
  const [filter, setFilter] = useState("All");

  const visibleCases = entries.filter((c) => filter === "All" || c.category === filter);

  return (
    <BoardSection id="featured" title="All engagements">
      {/* Labelled group so the chips are announced as a related set rather than
          a run of unrelated buttons. */}
      <div
        className="cs-filter-rail"
        role="group"
        aria-label="Filter case studies by practice"
      >
        {caseStudyFilters.map((f) => {
          const active = f === filter;
          return (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              // Without this the active chip reads identically to the others:
              // its selected state was conveyed by colour alone.
              aria-pressed={active}
              className={`cs-filter-chip${active ? " is-active" : ""}`}
            >
              {f}
            </button>
          );
        })}
      </div>

      {/* Filtering changes the grid below without moving focus, so the new
          result count has to be announced for it to be perceivable. */}
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {`${visibleCases.length} ${visibleCases.length === 1 ? "case study" : "case studies"} shown${
          filter === "All" ? "" : ` for ${filter}`
        }`}
      </div>

      {visibleCases.length === 0 && (
        <p style={{ margin: "0 var(--hv-pad) 24px", fontSize: "var(--fs-base)", color: "var(--color-muted)" }}>
          No case studies in this category yet. Check back soon.
        </p>
      )}

      <div className="bd-cases">
        {visibleCases.map((cs, i) => (
          <CaseTile key={cs.id} entry={cs} i={i} />
        ))}
      </div>
    </BoardSection>
  );
}

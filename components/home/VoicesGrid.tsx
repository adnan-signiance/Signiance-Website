"use client";

import { useState } from "react";

/**
 * The testimonials' grid. On a phone only the first four quotes show until the reader asks for the
 * rest (CSS hides them, and only once script has run, so nothing is hidden without it); on wider
 * screens every quote is always shown and the button does not appear.
 */
export default function VoicesGrid({ count, children }: { count: number; children: React.ReactNode }) {
  const [all, setAll] = useState(false);
  const rest = count - 4;
  return (
    <div className="hv-say-body">
      <div id="hv-say-grid" className={`hv-say-grid${all ? " is-all" : ""}`}>
        {children}
      </div>
      {rest > 0 && !all ? (
        <button type="button" className="hv-say-more hv-press" aria-controls="hv-say-grid" aria-expanded={false} onClick={() => setAll(true)}>
          Read {rest} more from clients
        </button>
      ) : null}
    </div>
  );
}

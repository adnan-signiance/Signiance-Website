"use client";

import { useEffect, useRef } from "react";

/**
 * The root of every page. Server-rendered content is fully visible; once script runs this marks the root
 * `is-js`, the only state in which entrances may start hidden, and reveals each `[data-r]` element once
 * as it comes into view. Anything already on screen is revealed in the same frame, so nothing above the
 * fold ever waits for a scroll.
 */
export default function HomeRoot({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const targets = Array.from(root.querySelectorAll<HTMLElement>("[data-r]"));
    const show = (el: Element) => el.classList.add("is-in");

    if (!("IntersectionObserver" in window)) {
      targets.forEach(show);
      root.classList.add("is-js");
      return;
    }

    const vh = window.innerHeight;
    targets.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.9 && r.bottom > 0) show(el);
    });
    root.classList.add("is-js");

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          show(e.target);
          io.unobserve(e.target);
        }
      },
      { rootMargin: "100000px 0px -10% 0px", threshold: 0.05 },
    );
    targets.forEach((el) => {
      if (!el.classList.contains("is-in")) io.observe(el);
    });

    // Tiles that arrive later (a filter changing the list) get the same entrance; without this they would
    // stay at their hidden start.
    const mo = new MutationObserver((records) => {
      for (const r of records)
        r.addedNodes.forEach((n) => {
          if (!(n instanceof HTMLElement)) return;
          if (n.matches("[data-r]")) io.observe(n);
          n.querySelectorAll("[data-r]").forEach((el) => io.observe(el));
        });
    });
    mo.observe(root, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className="hv">
      {children}
    </div>
  );
}

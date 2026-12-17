"use client";

import { useEffect, useRef } from "react";

/**
 * The page root. Server-rendered content is fully visible; once script runs this marks the root
 * `is-js`, which is the only state in which entrances may start hidden, and reveals each `[data-r]`
 * element once as it comes into view. Anything already on screen is revealed at once.
 */
export default function TasteRoot({ children }: { children: React.ReactNode }) {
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

    // Whatever is already in view is shown in the same frame the hidden state would apply.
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
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 },
    );
    targets.forEach((el) => {
      if (!el.classList.contains("is-in")) io.observe(el);
    });

    // Loops run only while they are on screen.
    const loops = new IntersectionObserver((entries) => {
      for (const e of entries) e.target.classList.toggle("is-paused", !e.isIntersecting);
    });
    root.querySelectorAll("[data-loop]").forEach((el) => loops.observe(el));

    return () => {
      io.disconnect();
      loops.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className="tx">
      {children}
    </div>
  );
}

"use client";

import { useRef } from "react";

const LINKS = [
  { href: "#gap", label: "Pilot to production" },
  { href: "#work", label: "Work" },
  { href: "#method", label: "Method" },
  { href: "#questions", label: "Questions" },
];

/**
 * The page's sections and the booking action for narrow screens, where the inline anchors no longer fit.
 * A native disclosure, so it opens without script; the script only closes it once a link is chosen or
 * Escape is pressed.
 */
export default function HmMenu() {
  const ref = useRef<HTMLDetailsElement>(null);
  const close = () => {
    if (ref.current) ref.current.open = false;
  };

  return (
    <details
      ref={ref}
      className="hm-menu"
      onKeyDown={(e) => {
        if (e.key === "Escape" && ref.current?.open) {
          close();
          ref.current.querySelector("summary")?.focus();
        }
      }}
    >
      <summary className="hm-menu-toggle">Menu</summary>
      <nav className="hm-menu-panel" aria-label="On this page">
        <ul>
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={close}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="hm-btn hm-btn--primary hm-menu-book" onClick={close}>
          Book a scoping call
        </a>
      </nav>
    </details>
  );
}

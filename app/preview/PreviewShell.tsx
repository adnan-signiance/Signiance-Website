"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Wraps the preview and runs its one script: each block comes in once as it reaches the screen. */
export default function PreviewShell({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    // The bar is clear over the picture at the top of the page and solid once the page moves.
    const header = el.querySelector<HTMLElement>(".pv-header");
    const sync = () => header?.classList.toggle("is-over", window.scrollY < 48);
    sync();
    window.addEventListener("scroll", sync, { passive: true });

    // Silent video loops are decoration: hold them on the poster for people who ask for less motion.
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const videos = Array.from(el.querySelectorAll<HTMLVideoElement>("video"));
    const syncVideo = () => {
      for (const v of videos) {
        if (reduced.matches) v.pause();
        else void v.play().catch(() => undefined);
      }
    };
    syncVideo();
    reduced.addEventListener("change", syncVideo);

    // ?static shows every block at once, for printing and for measuring
    if (new URLSearchParams(window.location.search).has("static")) {
      return () => {
        window.removeEventListener("scroll", sync);
        reduced.removeEventListener("change", syncVideo);
      };
    }
    el.classList.add("is-live");

    const pending = Array.from(el.querySelectorAll<HTMLElement>("[data-r]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -5% 0px" },
    );
    pending.forEach((node) => io.observe(node));

    // A fast scroll can pass a block before the observer sees it, so anything above the fold comes in too.
    const catchUp = () => {
      for (const node of pending) {
        if (!node.classList.contains("in") && node.getBoundingClientRect().top < window.innerHeight) {
          node.classList.add("in");
          io.unobserve(node);
        }
      }
    };
    window.addEventListener("scroll", catchUp, { passive: true });
    catchUp();

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", catchUp);
      window.removeEventListener("scroll", sync);
      reduced.removeEventListener("change", syncVideo);
    };
  }, []);

  return (
    <div className="pv" ref={root}>
      {children}
    </div>
  );
}

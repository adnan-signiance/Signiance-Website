"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { steps } from "@/lib/data";
import { useHydrated } from "@/lib/useHydrated";

/* ---------------------------------------------------------------- launch window */

const WINDOWS = [
  { label: "This week", weeks: 0 },
  { label: "Next week", weeks: 1 },
  { label: "In two weeks", weeks: 2 },
  { label: "In a month", weeks: 4 },
];

const DAY = 86_400_000;
const fmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" });
const fmtLong = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long" });

function addDays(d: Date, n: number) {
  return new Date(d.getTime() + n * DAY);
}

function weekday(d: Date) {
  const day = d.getDay();
  if (day === 6) return addDays(d, 2);
  if (day === 0) return addDays(d, 1);
  return d;
}

function nextMonday(d: Date) {
  const day = d.getDay();
  return addDays(d, ((8 - day) % 7) || 7);
}

/** The real calendar behind "a call within days, a sprint the week after, production at a median of five weeks". */
function plan(weeks: number) {
  const today = new Date();
  today.setHours(12, 0, 0, 0);
  const call = weekday(addDays(today, weeks * 7 + 2));
  const sprint = nextMonday(call);
  return {
    call,
    weeks: [sprint, addDays(sprint, 7), addDays(sprint, 14), addDays(sprint, 21)],
    live: addDays(sprint, 5 * 7 - 3),
  };
}

export function LaunchWindow() {
  const [choice, setChoice] = useState(0);
  const hydrated = useHydrated();
  // Dates depend on the visitor's clock, so they appear only after hydration; the server sends weeks.
  const dated = hydrated ? plan(WINDOWS[choice].weeks) : null;
  const labelId = useId();

  return (
    <div className="pv-window" data-rise>
      <div className="pv-window-ask">
        <p id={labelId} className="pv-window-q">
          When could we talk?
        </p>
        <div className="pv-window-opts" role="group" aria-labelledby={labelId}>
          {WINDOWS.map((w, i) => (
            <button
              key={w.label}
              type="button"
              className="pv-opt"
              aria-pressed={choice === i}
              onClick={() => setChoice(i)}
            >
              {w.label}
            </button>
          ))}
        </div>
      </div>
      <p className="pv-window-answer" aria-live="polite">
        {dated ? (
          <>
            Call on {fmtLong.format(dated.call)}, and at our median you are live by {fmtLong.format(dated.live)}.
          </>
        ) : (
          <>A call within days, a sprint the week after, live traffic at a median of five weeks.</>
        )}
      </p>
      <ol className="pv-steps">
        {steps.map((s, i) => (
          <li key={s.title}>
            <span className="pv-step-when">
              {i === 3 ? "From week 4" : dated ? `Week of ${fmt.format(dated.weeks[i])}` : `Week ${i + 1}`}
            </span>
            <strong className="pv-step-name">{s.title}</strong>
            <span className="pv-step-body">{s.body}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------------------------------------------------------------- faq drawer */

type Faq = { tab: string; q: string; a: string; link?: { href: string; label: string } };

export function FaqDrawer({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState(0);
  const base = useId();

  return (
    <div className="pv-drawer">
      {items.map((f, i) => {
        const on = open === i;
        return (
          <div
            key={f.tab}
            className={`pv-card tone-${i % 3}${on ? " is-open" : ""}`}
            style={{ "--k": i } as React.CSSProperties}
            data-rise
          >
            <span className="pv-card-tab" aria-hidden="true">
              {f.tab}
            </span>
            <h3 className="pv-card-q">
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`${base}-${i}`}
                onClick={() => setOpen(on ? -1 : i)}
              >
                <span className="pv-sr">{f.tab}: </span>
                {f.q}
              </button>
            </h3>
            <div id={`${base}-${i}`} className="pv-card-a" hidden={!on}>
              <p>{f.a}</p>
              {f.link ? (
                <Link href={f.link.href} className="pv-card-link">
                  {f.link.label}
                </Link>
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ---------------------------------------------------------------- motion */

/**
 * Entrances for the parts of every section. Nothing is hidden until this runs, and whatever is
 * already on screen when it runs is left alone, so the page never depends on script to show content.
 */
export function PreviewMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".pv");
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-rise]"));
    const counters = new Map<Element, number>();
    for (const el of items) {
      const group = el.closest("[data-rise-group]") ?? root;
      const n = counters.get(group) ?? 0;
      counters.set(group, n + 1);
      el.style.setProperty("--rd", `${Math.min(n, 8) * 75}ms`);
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) el.classList.add("is-in");
    }
    root.classList.add("pv-motion");

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    items.filter((el) => !el.classList.contains("is-in")).forEach((el) => io.observe(el));

    // The launch photograph drifts against the scroll, as if the camera were tracking the rocket.
    const photo = root.querySelector<HTMLElement>(".pv-stat-photo");
    const stat = root.querySelector<HTMLElement>(".pv-stat");
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (!photo || !stat) return;
        const r = stat.getBoundingClientRect();
        const p = (window.innerHeight - r.top) / (window.innerHeight + r.height);
        const t = Math.max(0, Math.min(1, p));
        photo.style.transform = `translate3d(0, ${(t - 0.5) * -12}%, 0) scale(1.18)`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}

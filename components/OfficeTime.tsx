"use client";

import { useSyncExternalStore } from "react";

const now = () =>
  new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", weekday: "long", hour: "numeric", minute: "2-digit", hour12: true }).format(new Date());

const everyMinute = (tick: () => void) => {
  const t = setInterval(tick, 10_000);
  return () => clearInterval(t);
};

/** The time where the team sits, so a visitor abroad knows when a reply is likely. Without script the zone stands alone. */
export default function OfficeTime() {
  const time = useSyncExternalStore(everyMinute, now, () => "");
  return <p className="bd-clock">{time ? `It's ${time} for us` : "India Standard Time"}</p>;
}

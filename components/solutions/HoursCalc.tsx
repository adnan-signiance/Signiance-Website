"use client";

import Link from "next/link";
import { useState } from "react";
import { JOB_MOST, JOBS, yearly } from "@/lib/teamPages";

/**
 * What a small team spends on repeat work in a year, from its own numbers. It adds up hours and nothing
 * else: it doesn't claim how many AI would save. Without script the starting example still reads in full.
 */
export default function HoursCalc() {
  const [hours, setHours] = useState<Record<string, number>>(() => Object.fromEntries(JOBS.map((j) => [j.id, j.hours])));
  const week = JOBS.reduce((n, j) => n + hours[j.id], 0);
  const year = yearly(week);
  const first = JOBS.reduce((a, b) => (hours[b.id] > hours[a.id] ? b : a));

  return (
    <div className="qc">
      <fieldset className="qc-ask sl-jobs bd-t--soft">
        <legend className="hv-h3">Hours your team spends in a week</legend>
        {JOBS.map((j) => (
          <div key={j.id} className="sl-job">
            <label htmlFor={`job-${j.id}`}>{j.name}</label>
            <input
              id={`job-${j.id}`}
              type="range"
              min={0}
              max={JOB_MOST}
              value={hours[j.id]}
              onChange={(e) => setHours({ ...hours, [j.id]: Number(e.target.value) })}
              aria-valuetext={`${hours[j.id]} hours a week`}
            />
            <output htmlFor={`job-${j.id}`} aria-live="off">
              {hours[j.id]} h
            </output>
          </div>
        ))}
      </fieldset>
      <div className="qc-answer bd-t--pine">
        <p className="qc-total" aria-live="polite">
          <strong>{year.hours.toLocaleString("en-US")} hours</strong> a year
          {year.weeks > 0 ? `, or ${year.weeks} working ${year.weeks === 1 ? "week" : "weeks"} for one person` : ""}
        </p>
        {week > 0 ? (
          <div className="sl-first">
            <h3 className="hv-h3">Start with: {first.name.toLowerCase()}</h3>
            <p>{first.does}</p>
            <p>
              {first.quick ? "AWS Quick can often do this one. " : "This one is usually built for you. "}
              <Link href={first.quick ? "/aws-quick" : "/services/agentic-ai-development"} className="hv-link hv-link--line">
                {first.quick ? "See AWS Quick" : "See how agents work"}
              </Link>
            </p>
          </div>
        ) : (
          <p>No repeat work at all? Then you may not need us yet.</p>
        )}
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { ACCOUNT_FEE, monthlyCost, PLANS, type Plan } from "@/lib/quick";

/**
 * What Quick would cost this team each month, from AWS's own prices. It opens on fifty people with the
 * Professional plan. Without script that example still reads in full, and the tables below it hold every price.
 */
const GROUPS: { label: string; plans: Plan[] }[] = [
  { label: "With an AWS account", plans: PLANS.filter((p) => p.fee > 0) },
  { label: "With just an email", plans: PLANS.filter((p) => p.fee === 0 && p.price > 0) },
];
/** The slider's end, and the most people the number box takes on plans with no limit of their own. */
const SLIDER = 300;
const MOST = 20000;

const money = (n: number) => `$${n.toLocaleString("en-US")}`;
const clamp = (text: string, plan: Plan) => Math.min(Math.max(Math.round(Number(text)) || 1, 1), plan.people ?? MOST);

export default function CostCalc() {
  const [plan, setPlan] = useState<Plan>(() => PLANS.find((p) => p.id === "professional")!);
  const [text, setText] = useState("50");
  const people = clamp(text, plan);
  const { seats, fee, total } = monthlyCost(plan, people);
  const each = people === 1 ? "1 person" : `${people.toLocaleString("en-US")} people`;

  const choose = (p: Plan) => {
    setPlan(p);
    setText(String(clamp(text, p)));
  };

  return (
    <div className="qc">
      <div className="qc-ask bd-t--soft">
        {GROUPS.map((g) => (
          <fieldset key={g.label} className="qc-group">
            <legend>{g.label}</legend>
            <div className="qc-plans" data-count={g.plans.length}>
              {g.plans.map((p) => (
                <label key={p.id} className="qc-plan">
                  <input type="radio" name="quick-plan" value={p.id} checked={p.id === plan.id} onChange={() => choose(p)} />
                  <span className="qc-plan-n">{p.name}</span>
                  <span>{money(p.price)} a person</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
        <div className="qc-people">
          <label htmlFor="qc-n">People</label>
          <input
            type="range"
            min={1}
            max={SLIDER}
            value={Math.min(people, SLIDER)}
            onChange={(e) => setText(e.target.value)}
            aria-label="People"
            aria-valuetext={each}
          />
          <input
            id="qc-n"
            type="number"
            inputMode="numeric"
            min={1}
            max={plan.people ?? MOST}
            value={text}
            onChange={(e) => setText(e.target.value)}
            // A new number replaces the old one, however the box was reached.
            onFocus={(e) => e.target.select()}
            onBlur={() => setText(String(people))}
          />
        </div>
      </div>

      <div className="qc-answer bd-t--pine">
        <p className="qc-total" aria-live="polite">
          <strong>{money(total)}</strong> a month
        </p>
        <dl>
          <div>
            <dt>
              {each} at {money(plan.price)}
            </dt>
            <dd>{money(seats)}</dd>
          </div>
          <div>
            <dt>AWS account fee</dt>
            <dd>{fee ? money(ACCOUNT_FEE) : "None"}</dd>
          </div>
          <div>
            <dt>Agent hours for each person</dt>
            <dd>{plan.hours ?? "Not published"}</dd>
          </div>
          <div>
            <dt>Storage, shared by everyone</dt>
            <dd>{(plan.storage * people).toLocaleString("en-US")} GB</dd>
          </div>
        </dl>
        <p>
          {plan.who} {plan.monthly ? `Billed once a year. Month by month it's ${money(plan.monthly)} a person.` : ""}
        </p>
      </div>
    </div>
  );
}

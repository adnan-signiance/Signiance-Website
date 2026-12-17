/**
 * Interface fragments: one cropped screen of the kind of system each practice ships. Every fragment is
 * an example with sample data, and its title says so; none of them is a client's screen or result.
 * They stand in for screenshots, so each carries `data-ui` and keeps its own small type.
 */

function Check() {
  return (
    <svg className="hv-ui-check" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <rect width="16" height="16" rx="8" fill="currentColor" />
      <path d="M4.5 8.2 7 10.6 11.6 5.6" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function AgentTrace() {
  const steps = [
    { t: "Read the customer's message", s: "0.6 s" },
    { t: "Looked up the order", s: "0.3 s" },
    { t: "Checked the refund policy, section 3", s: "1.1 s" },
  ];
  return (
    <div className="hv-ui hv-ui--trace" data-ui>
      <p className="hv-ui-title">Example: an agent handling a refund</p>
      <ol className="hv-ui-steps">
        {steps.map((s) => (
          <li key={s.t}>
            <Check />
            <span>{s.t}</span>
            <span className="hv-ui-dim">{s.s}</span>
          </li>
        ))}
        <li className="hv-ui-wait">
          <span className="hv-ui-dot" aria-hidden="true" />
          <span>Refund drafted</span>
          <span className="hv-ui-pill">Needs approval</span>
        </li>
      </ol>
      <div className="hv-ui-actions">
        <span className="hv-ui-btn hv-ui-btn--solid">Approve</span>
        <span className="hv-ui-btn">Hand to a person</span>
      </div>
    </div>
  );
}

export function CitedAnswer() {
  return (
    <div className="hv-ui hv-ui--rag" data-ui>
      <p className="hv-ui-title">Example: answers from your own contracts</p>
      <p className="hv-ui-q">Is a 60-day termination notice standard in our supplier contracts?</p>
      <div className="hv-ui-a">
        <p>Most supplier agreements set 60 days; a few older ones set 30.</p>
        <div className="hv-ui-cites">
          <span className="hv-ui-cite">Master services agreement, clause 14.2</span>
          <span className="hv-ui-cite">Supply terms, clause 9.1</span>
        </div>
      </div>
      <p className="hv-ui-meta">
        <Check /> Grounded in 2 sources
      </p>
    </div>
  );
}

export function ReadOut() {
  const rows = [
    ["Accuracy on real applications", "Measured"],
    ["Hard cases (thin files)", "Flagged"],
    ["Cost per decision", "Priced"],
    ["Time to a decision", "Timed"],
  ];
  return (
    <div className="hv-ui hv-ui--readout" data-ui>
      <p className="hv-ui-title">Example: feasibility read-out, week 3</p>
      <table className="hv-ui-table">
        <tbody>
          {rows.map(([k, v]) => (
            <tr key={k}>
              <th scope="row">{k}</th>
              <td>{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="hv-ui-verdict">
        <span className="hv-ui-pill hv-ui-pill--solid">Build</span> or don&apos;t, with the numbers behind it
      </p>
    </div>
  );
}

export function DraftReply() {
  return (
    <div className="hv-ui hv-ui--copilot" data-ui>
      <p className="hv-ui-title">Example: a copilot inside an HR product</p>
      <p className="hv-ui-from">
        <span className="hv-ui-avatar" aria-hidden="true">
          P
        </span>
        <span>
          <strong>Priya, HR admin</strong>
          <span className="hv-ui-dim">How do I add a contractor to payroll?</span>
        </span>
      </p>
      <div className="hv-ui-draft">
        <p className="hv-ui-label">Suggested reply</p>
        <p>Open People, choose Add person, then pick Contractor. Payroll picks them up from the next run.</p>
      </div>
      <div className="hv-ui-actions">
        <span className="hv-ui-btn hv-ui-btn--solid">Insert reply</span>
        <span className="hv-ui-btn">Edit first</span>
      </div>
    </div>
  );
}

export function Pipeline() {
  const stages = [
    { t: "Build", w: 190 },
    { t: "Tests and evals", w: 242 },
    { t: "Deploy", w: 211 },
    { t: "Health checks", w: 77 },
  ];
  return (
    <div className="hv-ui hv-ui--pipe" data-ui>
      <p className="hv-ui-title">
        Example: a release to production <span className="hv-ui-dim">main</span>
      </p>
      <ul className="hv-ui-stages">
        {stages.map((s) => (
          <li key={s.t}>
            <span className="hv-ui-stage-name">
              <Check /> {s.t}
            </span>
            <span className="hv-ui-bar" style={{ "--w": s.w } as React.CSSProperties} aria-hidden="true" />
          </li>
        ))}
      </ul>
      <p className="hv-ui-total">
        <span>Released behind a flag</span>
        <span>Passed</span>
      </p>
    </div>
  );
}

export function OnCall() {
  return (
    <div className="hv-ui hv-ui--oncall" data-ui>
      <p className="hv-ui-title">Example: an on-call log</p>
      <p className="hv-ui-alert">Eval pass rate fell after a model upgrade</p>
      <ul className="hv-ui-log">
        <li>
          <span className="hv-ui-num">14:00</span> Upgrade released behind a flag
        </li>
        <li>
          <span className="hv-ui-num">14:02</span> Regression suite failed, alert raised
        </li>
        <li>
          <span className="hv-ui-num">14:03</span> Rolled back to the previous model
        </li>
      </ul>
      <p className="hv-ui-meta">
        <Check /> Owner on call, acknowledged
      </p>
    </div>
  );
}

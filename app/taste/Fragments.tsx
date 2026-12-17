/**
 * Interface fragments: one cropped screen of the kind of system each practice ships, with sample
 * data. They stand in for screenshots, so each carries `data-ui` and keeps its own small type.
 */

function Check() {
  return (
    <svg className="tx-ui-check" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <rect width="16" height="16" rx="8" fill="currentColor" />
      <path d="M4.5 8.2 7 10.6 11.6 5.6" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function AgentTrace() {
  const steps = [
    { t: "Read the customer's message", s: "0.6 s" },
    { t: "Looked up order 88-2031", s: "0.3 s" },
    { t: "Checked the refund policy, section 3", s: "1.1 s" },
  ];
  return (
    <div className="tx-ui tx-ui--trace" data-ui>
      <p className="tx-ui-title">Refund request 4471</p>
      <ol className="tx-ui-steps">
        {steps.map((s) => (
          <li key={s.t}>
            <Check />
            <span>{s.t}</span>
            <span className="tx-ui-dim">{s.s}</span>
          </li>
        ))}
        <li className="tx-ui-wait">
          <span className="tx-ui-dot" aria-hidden="true" />
          <span>Refund of $184.00 drafted</span>
          <span className="tx-ui-pill">Needs approval</span>
        </li>
      </ol>
      <div className="tx-ui-actions">
        <span className="tx-ui-btn tx-ui-btn--solid">Approve</span>
        <span className="tx-ui-btn">Hand to a person</span>
      </div>
    </div>
  );
}

export function CitedAnswer() {
  return (
    <div className="tx-ui tx-ui--rag" data-ui>
      <p className="tx-ui-q">Is a 60-day termination notice standard in our supplier contracts?</p>
      <div className="tx-ui-a">
        <p>Yes. 41 of the 52 supplier agreements set 60 days; the other 11 set 30 days.</p>
        <div className="tx-ui-cites">
          <span className="tx-ui-cite">Master services agreement, clause 14.2</span>
          <span className="tx-ui-cite">Supply terms 2023, clause 9.1</span>
        </div>
      </div>
      <p className="tx-ui-meta">
        <Check /> Grounded in 2 sources
      </p>
    </div>
  );
}

export function ReadOut() {
  const rows = [
    ["Accuracy on real applications", "91%"],
    ["Thin credit files", "74%"],
    ["Cost per decision", "$0.06"],
    ["Time to a decision", "40 s"],
  ];
  return (
    <div className="tx-ui tx-ui--readout" data-ui>
      <p className="tx-ui-title">Feasibility read-out, week 3</p>
      <table className="tx-ui-table">
        <tbody>
          {rows.map(([k, v]) => (
            <tr key={k}>
              <th scope="row">{k}</th>
              <td>{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="tx-ui-verdict">
        <span className="tx-ui-pill tx-ui-pill--solid">Build</span> with a human check on thin files
      </p>
    </div>
  );
}

export function DraftReply() {
  return (
    <div className="tx-ui tx-ui--copilot" data-ui>
      <p className="tx-ui-from">
        <span className="tx-ui-avatar" aria-hidden="true">P</span>
        <span>
          <strong>Priya, HR admin</strong>
          <span className="tx-ui-dim">How do I add a contractor to payroll?</span>
        </span>
      </p>
      <div className="tx-ui-draft">
        <p className="tx-ui-label">Suggested reply</p>
        <p>Open People, choose Add person, then pick Contractor. Payroll picks them up from the next run.</p>
      </div>
      <div className="tx-ui-actions">
        <span className="tx-ui-btn tx-ui-btn--solid">Insert reply</span>
        <span className="tx-ui-btn">Edit first</span>
      </div>
    </div>
  );
}

export function Pipeline() {
  const stages = [
    { t: "Build", d: "3m 10s", w: 190 },
    { t: "Tests", d: "4m 02s", w: 242 },
    { t: "Deploy", d: "3m 31s", w: 211 },
    { t: "Health checks", d: "1m 17s", w: 77 },
  ];
  return (
    <div className="tx-ui tx-ui--pipe" data-ui>
      <p className="tx-ui-title">
        Release to production <span className="tx-ui-dim">main</span>
      </p>
      <ul className="tx-ui-stages">
        {stages.map((s) => (
          <li key={s.t}>
            <span className="tx-ui-stage-name">
              <Check /> {s.t}
            </span>
            <span className="tx-ui-bar" style={{ "--w": s.w } as React.CSSProperties} aria-hidden="true" />
            <span className="tx-ui-num">{s.d}</span>
          </li>
        ))}
      </ul>
      <p className="tx-ui-total">
        <span>Total</span>
        <span className="tx-ui-num">12m 00s</span>
      </p>
    </div>
  );
}

export function OnCall() {
  return (
    <div className="tx-ui tx-ui--oncall" data-ui>
      <p className="tx-ui-alert">Eval pass rate fell from 98.6% to 93.1% after the model upgrade</p>
      <ul className="tx-ui-log">
        <li>
          <span className="tx-ui-num">14:00</span> Upgrade released behind a flag
        </li>
        <li>
          <span className="tx-ui-num">14:02</span> Regression suite failed, alert raised
        </li>
        <li>
          <span className="tx-ui-num">14:03</span> Rolled back to the previous model
        </li>
      </ul>
      <p className="tx-ui-meta">
        <Check /> Owner: on call, acknowledged
      </p>
    </div>
  );
}

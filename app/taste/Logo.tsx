import { MARK_PATHS, WORD_PATH } from "./logo-paths";

/** The four-arrow mark alone, in the current text colour. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 101 125" aria-hidden="true" focusable="false">
      {MARK_PATHS.map((p) => (
        <path key={p.d.slice(0, 24)} d={p.d} transform={p.t ?? undefined} fill="currentColor" />
      ))}
    </svg>
  );
}

/** Mark and wordmark together, as drawn in the brand file. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 538 125" aria-hidden="true" focusable="false">
      {MARK_PATHS.map((p) => (
        <path key={p.d.slice(0, 24)} d={p.d} transform={p.t ?? undefined} fill="currentColor" />
      ))}
      <path d={WORD_PATH.d} fill="currentColor" />
    </svg>
  );
}

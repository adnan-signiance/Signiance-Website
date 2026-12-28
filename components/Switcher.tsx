"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import type { Option } from "@/lib/switcher";

const CHANGED = "switcher-change";
const subscribe = (onChange: () => void) => {
  window.addEventListener(CHANGED, onChange);
  return () => window.removeEventListener(CHANGED, onChange);
};

type Attribute = "palette" | "fonts";

function choose(attribute: Attribute, storageKey: string, id: string, isDefault: boolean) {
  const { dataset } = document.documentElement;
  if (isDefault) delete dataset[attribute];
  else dataset[attribute] = id;
  try {
    localStorage.setItem(storageKey, id);
  } catch {
    // Storage can be blocked; the choice then lasts until the page is reloaded.
  }
  window.dispatchEvent(new Event(CHANGED));
}

type Props<T extends Option> = {
  /** Set on <html> as data-<attribute>; the stylesheets do the rest. */
  attribute: Attribute;
  storageKey: string;
  /** The first is the default. */
  options: readonly T[];
  label: string;
  side?: "left" | "right";
  children: (option: T) => ReactNode;
};

/** A button in a bottom corner naming the choice in use, and the list it opens. The list is a native popover, so
 *  Escape or a click outside closes it, and it stays open while choices are compared. */
export default function Switcher<T extends Option>({ attribute, storageKey, options, label, side = "right", children }: Props<T>) {
  const first = options[0].id;
  const chosen = useSyncExternalStore(subscribe, () => document.documentElement.dataset[attribute] ?? first, () => first);
  const now = options.find((o) => o.id === chosen) ?? options[0];

  return (
    <div className={`switcher switcher--${side}`}>
      <button type="button" className="switcher-now" popoverTarget={`${attribute}-list`} aria-label={`${label}: ${now.name}`}>
        {children(now)}
      </button>
      <div id={`${attribute}-list`} popover="auto" className="switcher-list" role="radiogroup" aria-label={label}>
        {options.map((option) => (
          <label key={option.id}>
            <input type="radio" name={attribute} checked={chosen === option.id} onChange={() => choose(attribute, storageKey, option.id, option.id === first)} aria-label={option.name} />
            {children(option)}
          </label>
        ))}
      </div>
    </div>
  );
}

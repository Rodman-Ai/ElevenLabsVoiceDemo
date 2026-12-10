import { useState } from "react";
import { ALL_SLOTS } from "../creative/manifest";
import type { AssetStatus } from "../creative/useCreativeAssets";

/**
 * Dev-only checklist of creative slots. Shows at a glance what is still a
 * placeholder. Hidden in production builds and with `?clean=1` for recording.
 */
export function AssetPanel({ status }: { status: AssetStatus }) {
  const [open, setOpen] = useState(false);
  const clean = new URLSearchParams(window.location.search).get("clean") === "1";
  if (!import.meta.env.DEV || clean) return null;

  const done = ALL_SLOTS.filter((s) => status[s.id as keyof AssetStatus]).length;
  return (
    <aside className={`assets ${open ? "assets--open" : ""}`}>
      <button className="assets-toggle" onClick={() => setOpen((o) => !o)}>
        Assets {done}/{ALL_SLOTS.length}
      </button>
      {open && (
        <ul>
          {ALL_SLOTS.map((s) => {
            const real = status[s.id as keyof AssetStatus];
            return (
              <li key={s.id} className={real ? "real" : "placeholder"}>
                <strong>{s.id}</strong> <em>{s.kind}</em>
                <span>{real ? "generated" : "placeholder"}</span>
                <small>{s.path}</small>
              </li>
            );
          })}
        </ul>
      )}
    </aside>
  );
}

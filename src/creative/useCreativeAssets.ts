import { useEffect, useState } from "react";
import { ALL_SLOTS, type SlotId } from "./manifest";

/** Which slots have a real generated file on disk vs. still a placeholder. */
export type AssetStatus = Record<SlotId, boolean>;

/**
 * `?placeholders=1` forces every slot into placeholder mode, so you can film
 * the "before" and "after" of the same build without moving files around.
 */
export const forcePlaceholders =
  new URLSearchParams(window.location.search).get("placeholders") === "1";

async function exists(path: string): Promise<boolean> {
  try {
    const res = await fetch(path, { method: "HEAD", cache: "no-store" });
    // Vite's dev server answers unknown paths with index.html, so check type.
    const type = res.headers.get("content-type") ?? "";
    return res.ok && !type.includes("text/html");
  } catch {
    return false;
  }
}

export function useCreativeAssets() {
  const [status, setStatus] = useState<AssetStatus | null>(null);

  useEffect(() => {
    let cancelled = false;
    Promise.all(
      ALL_SLOTS.map(async (s) => [s.id, forcePlaceholders ? false : await exists(s.path)] as const),
    ).then((entries) => {
      if (!cancelled) setStatus(Object.fromEntries(entries) as AssetStatus);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return status;
}

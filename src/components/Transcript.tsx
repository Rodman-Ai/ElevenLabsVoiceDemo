import { useEffect, useRef } from "react";

export interface Line {
  role: "user" | "agent";
  text: string;
  at: number;
}

export function Transcript({ lines }: { lines: Line[] }) {
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => end.current?.scrollIntoView({ behavior: "smooth" }), [lines.length]);
  if (!lines.length) return null;
  return (
    <section className="transcript">
      {lines.map((l) => (
        <p key={l.at + l.role} className={`line line--${l.role}`}>
          {l.text}
        </p>
      ))}
      <div ref={end} />
    </section>
  );
}

import type { CSSProperties } from "react";

export function RollText({ text }: { text: string }) {
  return (
    <span className="roll">
      <span className="sr-only">{text}</span>
      <span aria-hidden className="roll-row">
        {[...text].map((char, i) => {
          const glyph = char === " " ? "\u00a0" : char;
          return (
            <span key={i} className="roll-char" data-char={glyph} style={{ "--i": i } as CSSProperties}>
              {glyph}
            </span>
          );
        })}
      </span>
    </span>
  );
}

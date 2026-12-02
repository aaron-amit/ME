import type { CSSProperties, ReactNode } from "react";

type Part = string | { text: string; className?: string };

/**
 * Splits text into masked words for the slide-up reveal. Server component — the
 * words are real text in the HTML, so search engines and screen readers read it normally.
 * Pass `parts` to style individual phrases (e.g. a marker highlight).
 */
export function Split({ parts, start = 0 }: { parts: Part[]; start?: number }) {
  let i = start;
  const out: ReactNode[] = [];
  parts.forEach((part, pi) => {
    const text = typeof part === "string" ? part : part.text;
    const cls = typeof part === "string" ? undefined : part.className;
    const words = text.split(/\s+/).filter(Boolean);
    words.forEach((w, wi) => {
      out.push(
        <span key={`${pi}-${wi}`} className="split-w">
          <span className={cls} style={{ "--i": i++ } as CSSProperties}>
            {w}
          </span>
        </span>,
        " "
      );
    });
  });
  return <span className="split">{out}</span>;
}

/** Words that light up with scroll progress — pair with <ScrubText>. */
export function scrubWords(text: string) {
  const words = text.split(/\s+/).filter(Boolean);
  return {
    count: words.length,
    nodes: words.map((w, i) => (
      <span key={i} className="scrub-w" style={{ "--i": i } as CSSProperties}>
        {w}{" "}
      </span>
    )),
  };
}

export const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

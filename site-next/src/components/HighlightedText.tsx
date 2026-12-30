import { Fragment } from "react";

interface HighlightedTextProps {
  text: string;
  highlights?: readonly string[];
}

export default function HighlightedText({ text, highlights }: HighlightedTextProps) {
  if (!highlights || highlights.length === 0) {
    return <>{text}</>;
  }

  const targets = [...highlights].filter(Boolean).sort((a, b) => b.length - a.length);
  if (targets.length === 0) {
    return <>{text}</>;
  }

  const segments: Array<{ value: string; highlighted: boolean }> = [];
  let cursor = 0;

  while (cursor < text.length) {
    let bestIndex = -1;
    let bestMatch = "";

    for (const target of targets) {
      const idx = text.indexOf(target, cursor);
      if (
        idx !== -1 &&
        (bestIndex === -1 ||
          idx < bestIndex ||
          (idx === bestIndex && target.length > bestMatch.length))
      ) {
        bestIndex = idx;
        bestMatch = target;
      }
    }

    if (bestIndex === -1) {
      segments.push({ value: text.slice(cursor), highlighted: false });
      break;
    }

    if (bestIndex > cursor) {
      segments.push({ value: text.slice(cursor, bestIndex), highlighted: false });
    }

    segments.push({ value: bestMatch, highlighted: true });
    cursor = bestIndex + bestMatch.length;
  }

  return (
    <>
      {segments.map((segment, index) =>
        segment.highlighted ? (
          <strong key={index} className="font-semibold text-[var(--text-primary)] tabular">
            {segment.value}
          </strong>
        ) : (
          <Fragment key={index}>{segment.value}</Fragment>
        )
      )}
    </>
  );
}

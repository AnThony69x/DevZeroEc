"use client";

import { Check } from "lucide-react";
import { PreviewFrame, RHYTHM, type BuildPreview } from "../preview-frame";

const build: BuildPreview = ({ anime, timeline, all }) => {
  const { createDrawable } = anime;
  const done = all("[data-done]");
  const lines = createDrawable(all("[data-line]"));
  done.forEach((stage, index) => {
    const at = index * RHYTHM.duration;
    timeline.add(
      stage,
      { opacity: [0, 1], scale: [0.2, 1], ease: "outBack" },
      at,
    );
    if (lines[index]) {
      timeline.add(
        lines[index],
        { draw: ["0 0", "0 1"], ease: "inOutQuad" },
        at + 200,
      );
    }
  });
};

/** Cloud y DevOps: un pipeline que se completa paso a paso. En reposo se ve completa. */
export function CloudPreview({ labels }: { labels: readonly string[] }) {
  return (
    <PreviewFrame name="cloud" build={build}>
      <g className="stroke-border" strokeWidth="3">
        <line x1="62" y1="52" x2="112" y2="52" />
        <line x1="148" y1="52" x2="198" y2="52" />
      </g>
      <g className="stroke-accent" strokeWidth="3">
        <line data-line x1="62" y1="52" x2="112" y2="52" />
        <line data-line x1="148" y1="52" x2="198" y2="52" />
      </g>
      {labels.map((label, index) => {
        const x = 44 + index * 86;
        return (
          <g key={label}>
            <circle
              cx={x}
              cy="52"
              r="18"
              className="stroke-primary/50"
              strokeWidth="1.5"
            />
            <g data-done data-move>
              <circle cx={x} cy="52" r="18" className="fill-primary" />
              <Check
                x={x - 10}
                y={42}
                width={20}
                height={20}
                strokeWidth={3}
                className="text-on-primary"
              />
            </g>
            <text
              x={x}
              y="92"
              textAnchor="middle"
              fontSize="12"
              className="fill-foreground font-mono"
            >
              {label}
            </text>
          </g>
        );
      })}
    </PreviewFrame>
  );
}

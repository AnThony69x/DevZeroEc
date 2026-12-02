"use client";

import { PreviewFrame, RHYTHM, type BuildPreview } from "../preview-frame";

const build: BuildPreview = ({ anime, timeline, all }) => {
  const { createDrawable, stagger } = anime;
  timeline
    .add(
      all("[data-block]"),
      { opacity: [0, 1], translateY: [14, 0], delay: stagger(RHYTHM.step) },
      0,
    )
    .add(
      createDrawable(all("[data-line]")),
      {
        draw: ["0 0", "0 1"],
        delay: stagger(RHYTHM.step * 2),
        ease: "inOutQuad",
      },
      550,
    )
    .add(
      all("[data-pop]"),
      { opacity: [0, 1], scale: [0.2, 1], delay: stagger(RHYTHM.step) },
      1100,
    );
};

/** Software a medida: tres módulos que se conectan. En reposo se ve completa. */
export function CustomPreview({ labels }: { labels: readonly string[] }) {
  return (
    <PreviewFrame name="custom" build={build}>
      <g className="stroke-accent" strokeWidth="2">
        <line data-line x1="76" y1="57" x2="94" y2="57" />
        <line data-line x1="166" y1="57" x2="184" y2="57" />
        <path data-line d="M40 78 C40 114 220 114 220 78" />
      </g>
      {labels.map((label, index) => (
        <g key={label} data-block data-move>
          <rect
            x={4 + index * 90}
            y="36"
            width="72"
            height="42"
            rx="7"
            className="fill-primary/20 stroke-primary"
            strokeWidth="1.5"
          />
          <rect
            x={34 + index * 90}
            y="43"
            width="12"
            height="9"
            rx="2"
            className="fill-primary"
          />
          <text
            x={40 + index * 90}
            y="68"
            textAnchor="middle"
            fontSize="10"
            className="fill-foreground font-mono"
          >
            {label}
          </text>
        </g>
      ))}
      <circle
        data-pop
        data-move
        cx="85"
        cy="57"
        r="4"
        className="fill-accent"
      />
      <circle
        data-pop
        data-move
        cx="175"
        cy="57"
        r="4"
        className="fill-accent"
      />
    </PreviewFrame>
  );
}

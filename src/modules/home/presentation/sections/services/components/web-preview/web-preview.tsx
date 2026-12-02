"use client";

import { PreviewFrame, RHYTHM, type BuildPreview } from "../preview-frame";

const build: BuildPreview = ({ anime, timeline, all }) => {
  const { createDrawable, stagger } = anime;
  timeline
    .add(
      createDrawable(all("[data-line]")),
      { draw: ["0 0", "0 1"], delay: stagger(RHYTHM.step), ease: "inOutQuad" },
      0,
    )
    .add(
      all("[data-block]"),
      { opacity: [0, 1], translateY: [8, 0], delay: stagger(RHYTHM.step) },
      250,
    )
    .add(all("[data-pop]"), { opacity: [0, 1], scale: [0.4, 1] }, 900);
};

/** Desarrollo web: un navegador que se arma. En reposo se ve completa. */
export function WebPreview() {
  return (
    <PreviewFrame name="web" build={build}>
      <g className="stroke-primary" strokeWidth="1.5">
        <rect data-line x="22" y="2" width="200" height="110" rx="8" />
        <line data-line x1="22" y1="24" x2="222" y2="24" />
      </g>
      <g data-block data-move>
        <circle cx="33" cy="13" r="3" className="fill-primary" />
        <circle cx="43" cy="13" r="3" className="fill-accent" />
        <circle cx="53" cy="13" r="3" className="fill-muted" />
        <rect
          x="76"
          y="8"
          width="92"
          height="10"
          rx="5"
          className="fill-primary/20"
        />
      </g>
      <rect
        data-block
        data-move
        x="30"
        y="32"
        width="38"
        height="72"
        rx="4"
        className="fill-primary/25"
      />
      <g data-block data-move>
        <rect
          x="76"
          y="32"
          width="138"
          height="36"
          rx="4"
          className="fill-primary"
        />
        <rect
          x="84"
          y="41"
          width="62"
          height="6"
          rx="3"
          className="fill-on-primary"
        />
        <rect
          x="84"
          y="53"
          width="40"
          height="5"
          rx="2.5"
          className="fill-on-primary/70"
        />
      </g>
      <rect
        data-block
        data-move
        x="76"
        y="76"
        width="42"
        height="28"
        rx="4"
        className="fill-accent/45"
      />
      <rect
        data-block
        data-move
        x="124"
        y="76"
        width="42"
        height="28"
        rx="4"
        className="fill-primary/25"
      />
      <rect
        data-block
        data-move
        x="172"
        y="76"
        width="42"
        height="28"
        rx="4"
        className="fill-accent/45"
      />
      <rect
        data-pop
        data-move
        x="168"
        y="44"
        width="38"
        height="13"
        rx="6.5"
        className="fill-accent"
      />
    </PreviewFrame>
  );
}

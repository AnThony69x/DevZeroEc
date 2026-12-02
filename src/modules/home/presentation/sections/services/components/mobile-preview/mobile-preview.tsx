"use client";

import { PreviewFrame, RHYTHM, type BuildPreview } from "../preview-frame";

const build: BuildPreview = ({ anime, timeline, all }) => {
  const { createDrawable, stagger } = anime;
  timeline
    .add(
      createDrawable(all("[data-line]")),
      { draw: ["0 0", "0 1"], ease: "inOutQuad" },
      0,
    )
    .add(
      all("[data-block]"),
      { opacity: [0, 1], translateY: [8, 0], delay: stagger(RHYTHM.step) },
      250,
    )
    .add(
      all("[data-note]"),
      { opacity: [0, 1], translateY: [-28, 0], ease: "outBack" },
      850,
    )
    .add(all("[data-pop]"), { opacity: [0, 1], scale: [0.2, 1] }, 1150);
};

/** Desarrollo móvil: un teléfono donde entra una notificación. En reposo se ve completa. */
export function MobilePreview() {
  return (
    <PreviewFrame name="mobile" build={build}>
      <rect
        data-line
        x="95"
        y="2"
        width="70"
        height="110"
        rx="12"
        className="stroke-primary"
        strokeWidth="1.5"
      />
      <rect
        x="118"
        y="7"
        width="24"
        height="4"
        rx="2"
        className="fill-primary"
      />
      <rect
        data-block
        data-move
        x="103"
        y="50"
        width="26"
        height="24"
        rx="5"
        className="fill-primary/25"
      />
      <rect
        data-block
        data-move
        x="133"
        y="50"
        width="24"
        height="24"
        rx="5"
        className="fill-accent/45"
      />
      <rect
        data-block
        data-move
        x="103"
        y="79"
        width="54"
        height="10"
        rx="4"
        className="fill-primary/25"
      />
      <rect
        data-block
        data-move
        x="103"
        y="94"
        width="54"
        height="11"
        rx="5.5"
        className="fill-primary"
      />
      <g data-note data-move>
        <rect
          x="84"
          y="17"
          width="92"
          height="27"
          rx="7"
          className="fill-primary"
        />
        <circle cx="96" cy="30.5" r="6" className="fill-accent" />
        <rect
          x="108"
          y="23"
          width="52"
          height="5"
          rx="2.5"
          className="fill-on-primary"
        />
        <rect
          x="108"
          y="33"
          width="38"
          height="5"
          rx="2.5"
          className="fill-on-primary/70"
        />
      </g>
      <circle
        data-pop
        data-move
        cx="176"
        cy="18"
        r="6"
        className="fill-accent"
      />
    </PreviewFrame>
  );
}

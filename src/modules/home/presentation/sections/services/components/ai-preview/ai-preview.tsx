"use client";

import { PreviewFrame, RHYTHM, type BuildPreview } from "../preview-frame";

const build: BuildPreview = ({ anime, timeline, all }) => {
  const { createDrawable, stagger } = anime;
  const pulse = all("[data-pulse]");
  timeline
    .add(
      all("[data-block]"),
      { opacity: [0, 1], scale: [0.2, 1], delay: stagger(RHYTHM.step / 2) },
      0,
    )
    // El pulso recorre entrada → capa media → salida, donde descansa.
    .add(
      pulse,
      { translateX: [-180, -90], translateY: [-32, 17], ease: "inOutQuad" },
      450,
    )
    .add(
      createDrawable(all("[data-line]")),
      { draw: ["0 0", "0 1"], duration: RHYTHM.duration * 2, ease: "linear" },
      450,
    )
    .add(
      pulse,
      { translateX: [-90, 0], translateY: [17, 0], ease: "inOutQuad" },
      950,
    )
    .add(all("[data-pop]"), { opacity: [0, 1], scale: [0.4, 1] }, 1400);
};

/** IA y datos: una red de nodos por la que viaja un pulso. En reposo se ve completa. */
export function AiPreview() {
  return (
    <PreviewFrame name="ai" build={build}>
      <path
        d="M40 25 130 40 220 57M40 25 130 74M40 57 130 40M40 57 130 74 220 57M40 89 130 40M40 89 130 74"
        className="stroke-primary/40"
        strokeWidth="1.25"
      />
      <path
        data-line
        d="M40 25 130 74 220 57"
        className="stroke-accent"
        strokeWidth="2.5"
      />
      {[25, 57, 89].map((y) => (
        <circle
          key={y}
          data-block
          data-move
          cx="40"
          cy={y}
          r="9"
          className="fill-primary"
        />
      ))}
      {[40, 74].map((y) => (
        <circle
          key={y}
          data-block
          data-move
          cx="130"
          cy={y}
          r="11"
          className="fill-primary/35 stroke-primary"
          strokeWidth="1.5"
        />
      ))}
      <circle
        data-block
        data-move
        cx="220"
        cy="57"
        r="15"
        className="fill-primary"
      />
      <circle
        data-pop
        data-move
        cx="220"
        cy="57"
        r="21"
        className="stroke-accent"
        strokeWidth="2"
      />
      <circle data-pulse cx="220" cy="57" r="6" className="fill-accent" />
    </PreviewFrame>
  );
}

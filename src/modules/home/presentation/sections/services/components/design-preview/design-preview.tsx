"use client";

import { MousePointer2 } from "lucide-react";
import { PreviewFrame, RHYTHM, type BuildPreview } from "../preview-frame";

const build: BuildPreview = ({ anime, timeline, all }) => {
  const { createDrawable, stagger } = anime;
  timeline
    .add(
      all("[data-block]"),
      { opacity: [0, 1], translateY: [8, 0], delay: stagger(RHYTHM.step) },
      0,
    )
    .add(
      createDrawable(all("[data-line]")),
      { draw: ["0 0", "0 1"], ease: "inOutQuad" },
      200,
    )
    .add(
      all("[data-drag]"),
      {
        translateX: [-112, 0],
        translateY: [26, 0],
        duration: RHYTHM.duration * 2,
        ease: "inOutQuad",
      },
      450,
    )
    .add(all("[data-pop]"), { opacity: [0, 1], scale: [0.8, 1] }, 1450);
};

/** Diseño UI/UX: un cursor que arrastra un componente a su lugar. En reposo se ve completa. */
export function DesignPreview() {
  return (
    <PreviewFrame name="design" build={build}>
      <rect
        x="12"
        y="6"
        width="228"
        height="102"
        rx="8"
        className="stroke-primary/40"
        strokeWidth="1.25"
      />
      <rect
        data-block
        data-move
        x="22"
        y="18"
        width="52"
        height="20"
        rx="4"
        className="fill-accent/45"
      />
      <rect
        data-block
        data-move
        x="22"
        y="45"
        width="52"
        height="20"
        rx="4"
        className="fill-primary/25"
      />
      <rect
        data-block
        data-move
        x="96"
        y="18"
        width="104"
        height="14"
        rx="4"
        className="fill-primary/25"
      />
      <rect
        data-block
        data-move
        x="96"
        y="90"
        width="138"
        height="10"
        rx="4"
        className="fill-primary/25"
      />
      <rect
        data-line
        x="96"
        y="40"
        width="138"
        height="42"
        rx="7"
        className="stroke-primary"
        strokeWidth="1.5"
      />
      <rect
        data-pop
        data-move
        x="92"
        y="36"
        width="146"
        height="50"
        rx="10"
        className="stroke-accent"
        strokeWidth="2"
      />
      <g data-drag>
        <rect
          x="100"
          y="44"
          width="130"
          height="34"
          rx="5"
          className="fill-primary"
        />
        <rect
          x="110"
          y="52"
          width="58"
          height="6"
          rx="3"
          className="fill-on-primary"
        />
        <rect
          x="110"
          y="64"
          width="38"
          height="5"
          rx="2.5"
          className="fill-on-primary/70"
        />
        <MousePointer2
          x={198}
          y={60}
          width={28}
          height={28}
          className="fill-accent text-foreground"
        />
      </g>
    </PreviewFrame>
  );
}

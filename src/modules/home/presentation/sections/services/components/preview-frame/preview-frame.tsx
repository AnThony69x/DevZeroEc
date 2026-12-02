"use client";

import { useRef, type ReactNode } from "react";
import { usePreviewMotion, type BuildPreview } from "./use-preview-motion";

/** Base de las seis miniaturas: lienzo SVG decorativo de 130 px y su animación. */
export function PreviewFrame({
  name,
  build,
  children,
}: {
  name: string;
  build: BuildPreview;
  children: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  usePreviewMotion(root, build);

  return (
    <div
      ref={root}
      aria-hidden
      data-preview={name}
      className="bg-background border-border h-[130px] overflow-hidden rounded-lg border p-2"
    >
      {/* La esquina superior derecha queda libre para el número de la tarjeta. */}
      <svg
        viewBox="0 0 260 114"
        className="block size-full fill-none [&_[data-move]]:origin-center [&_[data-move]]:[transform-box:fill-box]"
      >
        {children}
      </svg>
    </div>
  );
}

import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PROCESS_STEPS } from "@/modules/home/data";
import { StepVisual } from "./step-visual";

describe("StepVisual", () => {
  it("cada paso tiene un dibujo decorativo y sin texto", () => {
    for (const { id } of PROCESS_STEPS) {
      const { container } = render(<StepVisual step={id} />);
      const visual = container.querySelector(`[data-visual=${id}]`);
      expect(visual).toHaveAttribute("aria-hidden", "true");
      expect(visual?.childElementCount).toBe(1);
      expect(visual?.textContent).toBe("");
    }
  });
});

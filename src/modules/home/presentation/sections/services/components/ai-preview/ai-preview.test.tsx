import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { mockMedia } from "@/test/media";
import { AiPreview } from "./ai-preview";

describe("AiPreview", () => {
  it("es decorativa y con movimiento reducido queda completa", () => {
    mockMedia({ reduced: true });
    const { container } = render(
      <a href="#ai">
        <AiPreview />
      </a>,
    );
    const preview = container.querySelector("[data-preview=ai]");
    expect(preview).toHaveAttribute("aria-hidden", "true");
    expect(preview?.querySelectorAll("[style]")).toHaveLength(0);
  });
});

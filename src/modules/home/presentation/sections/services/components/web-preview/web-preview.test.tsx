import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { mockMedia } from "@/test/media";
import { WebPreview } from "./web-preview";

describe("WebPreview", () => {
  it("es decorativa y con movimiento reducido queda completa", () => {
    mockMedia({ reduced: true });
    const { container } = render(
      <a href="#web">
        <WebPreview />
      </a>,
    );
    const preview = container.querySelector("[data-preview=web]");
    expect(preview).toHaveAttribute("aria-hidden", "true");
    expect(preview?.querySelectorAll("[style]")).toHaveLength(0);
  });
});

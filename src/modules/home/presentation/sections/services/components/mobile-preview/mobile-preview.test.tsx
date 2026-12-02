import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { mockMedia } from "@/test/media";
import { MobilePreview } from "./mobile-preview";

describe("MobilePreview", () => {
  it("es decorativa y con movimiento reducido queda completa", () => {
    mockMedia({ reduced: true });
    const { container } = render(
      <a href="#mobile">
        <MobilePreview />
      </a>,
    );
    const preview = container.querySelector("[data-preview=mobile]");
    expect(preview).toHaveAttribute("aria-hidden", "true");
    expect(preview?.querySelectorAll("[style]")).toHaveLength(0);
  });
});

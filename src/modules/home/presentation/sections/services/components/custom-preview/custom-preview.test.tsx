import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { mockMedia } from "@/test/media";
import { CustomPreview } from "./custom-preview";

describe("CustomPreview", () => {
  it("es decorativa y con movimiento reducido queda completa", () => {
    mockMedia({ reduced: true });
    const { container } = render(
      <a href="#custom">
        <CustomPreview labels={["a", "b", "c"]} />
      </a>,
    );
    const preview = container.querySelector("[data-preview=custom]");
    expect(preview).toHaveAttribute("aria-hidden", "true");
    expect(preview?.querySelectorAll("[style]")).toHaveLength(0);
  });
});

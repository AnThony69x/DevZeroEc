import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { mockMedia } from "@/test/media";
import { CloudPreview } from "./cloud-preview";

describe("CloudPreview", () => {
  it("es decorativa y con movimiento reducido queda completa", () => {
    mockMedia({ reduced: true });
    const { container } = render(
      <a href="#cloud">
        <CloudPreview labels={["a", "b", "c"]} />
      </a>,
    );
    const preview = container.querySelector("[data-preview=cloud]");
    expect(preview).toHaveAttribute("aria-hidden", "true");
    expect(preview?.querySelectorAll("[style]")).toHaveLength(0);
  });
});

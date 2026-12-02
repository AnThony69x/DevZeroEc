import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { mockMedia } from "@/test/media";
import { PreviewFrame } from "./preview-frame";

describe("PreviewFrame", () => {
  it("con movimiento reducido no construye ninguna animación", async () => {
    mockMedia({ reduced: true });
    const build = vi.fn();
    const { getByRole } = render(
      <a href="#x">
        <PreviewFrame name="x" build={build}>
          <rect />
        </PreviewFrame>
      </a>,
    );
    getByRole("link").focus();
    await Promise.resolve();
    expect(build).not.toHaveBeenCalled();
  });
});

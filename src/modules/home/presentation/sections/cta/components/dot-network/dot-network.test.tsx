import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DotNetwork } from "./dot-network";

describe("DotNetwork", () => {
  it("es decorativa", () => {
    const { container } = render(<DotNetwork />);
    expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
    expect(container.querySelectorAll("circle").length).toBeGreaterThan(0);
  });
});

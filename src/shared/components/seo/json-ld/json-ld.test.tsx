import { render } from "@testing-library/react";
import { expect, it } from "vitest";
import { JsonLd } from "./json-ld";

it("escapa < para que un valor no cierre el script", () => {
  const { container } = render(<JsonLd data={{ name: "</script><b>" }} />);
  const script = container.querySelector('script[type="application/ld+json"]');
  expect(script?.innerHTML).not.toContain("</script>");
  expect(JSON.parse(script?.innerHTML ?? "{}").name).toBe("</script><b>");
});

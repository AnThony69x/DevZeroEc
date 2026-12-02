import { render } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { mockMedia } from "@/test/media";
import { PageMotion } from "./page-motion";

const stop = vi.fn();
const startMotion = vi.fn(() => stop);
vi.mock("./motion-runtime", () => ({ startMotion: () => startMotion() }));
vi.mock("@/i18n/navigation", () => ({ usePathname: () => "/" }));

beforeEach(() => vi.clearAllMocks());

describe("PageMotion", () => {
  it("con movimiento reducido no arranca ninguna animación", async () => {
    mockMedia({ reduced: true });
    render(<PageMotion />);
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(startMotion).not.toHaveBeenCalled();
  });

  it("arranca tras montar y lo deshace todo al desmontar", async () => {
    mockMedia({ fine: true });
    const { unmount } = render(<PageMotion />);
    await vi.waitFor(() => expect(startMotion).toHaveBeenCalledOnce());
    unmount();
    expect(stop).toHaveBeenCalledOnce();
  });
});

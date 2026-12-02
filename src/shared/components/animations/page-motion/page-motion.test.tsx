import { render } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { mockMedia } from "@/test/media";
import { PageMotion } from "./page-motion";

const stop = vi.fn();
const startMotion = vi.fn((...args: unknown[]) => {
  void args;
  return stop;
});
let pathname = "/";
vi.mock("./motion-runtime", () => ({
  startMotion: (...args: unknown[]) => startMotion(...args),
}));
vi.mock("@/i18n/navigation", () => ({ usePathname: () => pathname }));

beforeEach(() => vi.clearAllMocks());

describe("PageMotion", () => {
  it("con movimiento reducido no arranca ninguna animación", async () => {
    mockMedia({ reduced: true });
    render(<PageMotion />);
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(startMotion).not.toHaveBeenCalled();
  });

  it("solo marca como navegación cuando cambia de página, no en la primera carga", async () => {
    mockMedia({ fine: true });
    pathname = "/";
    const { rerender, unmount } = render(<PageMotion />);
    await vi.waitFor(() => expect(startMotion).toHaveBeenCalledTimes(1));
    expect(startMotion.mock.calls[0][1]).toEqual({ navigated: false });
    pathname = "/services";
    rerender(<PageMotion />);
    await vi.waitFor(() => expect(startMotion).toHaveBeenCalledTimes(2));
    expect(startMotion.mock.calls[1][1]).toEqual({ navigated: true });
    unmount();
    pathname = "/";
  });

  it("arranca tras montar y lo deshace todo al desmontar", async () => {
    mockMedia({ fine: true });
    const { unmount } = render(<PageMotion />);
    await vi.waitFor(() => expect(startMotion).toHaveBeenCalledOnce());
    unmount();
    expect(stop).toHaveBeenCalledOnce();
  });
});

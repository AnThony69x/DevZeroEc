import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { mockMedia } from "@/test/media";
import { TypedTitle } from "./typed-title";

const renderTitle = () =>
  render(
    <TypedTitle
      title="Hacemos webs."
      lead="Hacemos"
      phrases={["webs.", "apps."]}
      pauseLabel="Pausar"
      resumeLabel="Reanudar"
    />,
  );

const heading = () => screen.getByRole("heading", { level: 1 });
const wait = async (ms: number) => {
  for (let t = 0; t < ms; t += 35) {
    await act(async () => void (await vi.advanceTimersByTimeAsync(35)));
  }
};

describe("TypedTitle", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("con movimiento reducido queda fijo y sin botón", async () => {
    mockMedia({ reduced: true });
    renderTitle();
    await wait(6000);
    expect(heading()).toHaveTextContent("Hacemos webs.");
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("borra y escribe la siguiente, sin cambiar el nombre accesible", async () => {
    mockMedia({ reduced: false });
    renderTitle();
    expect(heading()).toHaveTextContent("Hacemos webs.");
    await wait(3600);
    expect(heading()).toHaveTextContent("Hacemos apps.");
    expect(heading()).toHaveAccessibleName("Hacemos webs.");
  });

  it("en pausa muestra la frase entera y no avanza", async () => {
    mockMedia({ reduced: false });
    renderTitle();
    await wait(2350);
    fireEvent.click(screen.getByRole("button", { name: "Pausar" }));
    await wait(6000);
    expect(heading()).toHaveTextContent("Hacemos webs.");
    expect(screen.getByRole("button", { name: "Reanudar" })).toBeVisible();
  });
});

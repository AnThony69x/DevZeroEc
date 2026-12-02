import { fireEvent, render, screen } from "@testing-library/react";
import type { ComponentProps } from "react";
import { describe, expect, it, vi } from "vitest";
import { Navbar } from "./navbar";

vi.mock("@/i18n/navigation", () => ({
  usePathname: () => "/services",
  Link: (props: ComponentProps<"a">) => <a {...props} />,
}));

const renderNavbar = () =>
  render(
    <Navbar
      brand="DevZeroEc"
      items={[
        { href: "/#services", label: "Services" },
        { href: "/#about", label: "About" },
      ]}
      navLabel="Main"
      menuLabel="Menu"
      cta={{ href: "/contact", label: "Get a quote", shortLabel: "Quote" }}
    />,
  );

describe("Navbar", () => {
  it("en una página interna marca el enlace que le corresponde", () => {
    renderNavbar();
    for (const link of screen.getAllByRole("link", { name: "Services" })) {
      expect(link).toHaveAttribute("aria-current", "true");
      expect(link).toHaveAttribute("data-active");
    }
    for (const link of screen.getAllByRole("link", { name: "About" })) {
      expect(link).not.toHaveAttribute("aria-current");
    }
  });

  it("el menú móvil se cierra al elegir un enlace", () => {
    const { container } = renderNavbar();
    const menu = container.querySelector("details")!;
    menu.setAttribute("open", "");
    fireEvent.click(menu.querySelector('a[href="/#about"]')!);
    expect(menu).not.toHaveAttribute("open");
  });
});

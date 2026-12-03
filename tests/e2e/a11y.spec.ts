import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const PAGES = ["", "/contact", "/services", "/about", "/privacy"];

for (const locale of ["es", "en"]) {
  for (const theme of ["light", "dark"]) {
    for (const path of PAGES) {
      test(`sin violaciones graves: /${locale}${path} (${theme})`, async ({
        page,
      }) => {
        // Con movimiento reducido se mide el estado final, no un fotograma a medio aparecer.
        await page.emulateMedia({ reducedMotion: "reduce" });
        await page.addInitScript(
          (value) => localStorage.setItem("theme", value),
          theme,
        );
        await page.goto(`/${locale}${path}`);
        await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

        const { violations } = await new AxeBuilder({ page }).analyze();
        const serious = violations
          .filter(({ impact }) => impact === "serious" || impact === "critical")
          .map(({ id, nodes }) => ({
            id,
            nodes: nodes
              .map((node) => node.target.join(" "))
              // Falso positivo: la tarjeta de servicio es un enlace cuyo nombre es su título visible.
              .filter(
                (target) =>
                  !(
                    id === "label-content-name-mismatch" &&
                    target.startsWith('a[aria-labelledby="service-')
                  ),
              ),
          }))
          .filter(({ nodes }) => nodes.length > 0);

        expect(serious).toEqual([]);
      });
    }
  }
}

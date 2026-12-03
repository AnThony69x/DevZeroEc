import { expect, test } from "@playwright/test";
import en from "../../messages/en.json";
import es from "../../messages/es.json";

const MESSAGES = { es, en } as const;

test("responde con las cabeceras de seguridad", async ({ request }) => {
  const headers = (await request.get("/es")).headers();
  expect(headers["content-security-policy"]).toContain("default-src 'self'");
  expect(headers["content-security-policy"]).not.toContain("unsafe-eval");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(headers["permissions-policy"]).toContain("camera=()");
  expect(headers["strict-transport-security"]).toContain("max-age=");
  expect(headers["x-powered-by"]).toBeUndefined();
});

test("una URL desconocida devuelve 404", async ({ page }) => {
  const response = await page.goto("/es/no-existe");
  expect(response?.status()).toBe(404);
});

for (const locale of ["es", "en"] as const) {
  const t = MESSAGES[locale];

  test.describe(locale, () => {
    test("recorre el inicio sin errores de consola ni bloqueos de la CSP", async ({
      page,
    }) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("console", (message) => {
        if (message.type() === "error") errors.push(message.text());
      });
      await page.goto(`/${locale}`);
      for (const id of ["services", "projects", "process", "about", "faq"]) {
        await page.locator(`#${id}`).scrollIntoViewIfNeeded();
      }
      await page.locator("footer").scrollIntoViewIfNeeded();
      await page.waitForLoadState("networkidle");
      expect(errors).toEqual([]);
    });

    test("la barra baja a cada sección y las páginas internas vuelven al inicio", async ({
      page,
    }) => {
      await page.goto(`/${locale}/privacy`);
      const header = page.locator("header");
      for (const id of [
        "services",
        "projects",
        "about",
        "technologies",
      ] as const) {
        await header
          .getByRole("link", { name: t.Nav[id], exact: true })
          .click();
        await expect(page).toHaveURL(`/${locale}#${id}`);
        await expect(page.locator(`#${id}-title`)).toBeInViewport();
      }
      await page.goto(`/${locale}/services`);
      await page.getByRole("link", { name: t.Common.backHome }).click();
      await expect(page).toHaveURL(`/${locale}#services`);
    });

    test("empieza en claro y recuerda el tema oscuro", async ({ page }) => {
      await page.emulateMedia({ colorScheme: "dark" });
      await page.goto(`/${locale}`);
      await expect(page.locator("html")).not.toHaveClass(/\bdark\b/);
      await page.getByRole("button", { name: t.Common.theme.dark }).click();
      await page.reload();
      await expect(page.locator("html")).toHaveClass(/\bdark\b/);
    });

    test("el teclado salta al contenido y abre una pregunta", async ({
      page,
    }) => {
      await page.goto(`/${locale}`);
      await page.keyboard.press("Tab");
      await expect(
        page.getByRole("link", { name: t.Common.skipToContent }),
      ).toBeFocused();
      const second = page.locator("#faq details").nth(1);
      await second.locator("summary").focus();
      await page.keyboard.press("Enter");
      await expect(second).toHaveAttribute("open", "");
    });

    // Envío vacío a propósito: recorre la Server Action y su validación sin enviar ningún correo.
    test("el servidor rechaza un formulario de contacto vacío", async ({
      page,
    }) => {
      await page.goto(`/${locale}/contact`);
      const form = page.locator("form");
      await form.evaluate((node: HTMLFormElement) => (node.noValidate = true));
      await form.getByRole("button", { name: t.Contact.submit }).click();
      await expect(form.locator("[aria-invalid=true]").first()).toBeVisible();
    });
  });
}

test("cambiar de idioma conserva la página", async ({ page }) => {
  await page.goto("/es/services");
  await page.locator('header a[hreflang="en"]').click();
  await expect(page).toHaveURL("/en/services");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("el menú móvil se abre, navega y se cierra", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/es");
  const menu = page.locator("header details");
  await menu.locator("summary").click();
  await menu.getByRole("link", { name: es.Nav.projects }).click();
  await expect(page).toHaveURL("/es#projects");
  await expect(menu).not.toHaveAttribute("open", "");
});

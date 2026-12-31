import { expect, test } from "@playwright/test";

test.describe("navegación", () => {
  test("home → ingeniería → arte → contacto", async ({ page }) => {
    await page.goto("/es");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    const nav = page.getByRole("navigation", { name: "Navegación principal" });
    for (const [label, path] of [
      ["Ingeniería", "/es/tech"],
      ["Arte", "/es/art"],
      ["Contacto", "/es/contact"],
    ] as const) {
      await nav.getByRole("link", { name: label, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`${path}$`));
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    }
  });

  test("una URL inexistente responde 404 con la página localizada", async ({ request, page }) => {
    const res = await request.get("/en/no-existe");
    expect(res.status()).toBe(404);
    await page.goto("/en/no-existe");
    await expect(page.getByText("Error 404")).toBeVisible();
  });
});

test.describe("idioma", () => {
  test("el toggle ES/EN cambia texto, lang, aria-labels y título", async ({ page }) => {
    await page.goto("/es/about");
    const titleEs = await page.title();
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
    await expect(page.getByRole("navigation", { name: "Navegación principal" })).toBeVisible();

    await page.getByRole("button", { name: /English/ }).click();
    await expect(page).toHaveURL(/\/en\/about$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.getByRole("navigation", { name: "Main navigation" })).toBeVisible();
    expect(await page.title()).not.toBe(titleEs);

    await page.getByRole("button", { name: /Español|Spanish/ }).click();
    await expect(page).toHaveURL(/\/es\/about$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
  });
});

test.describe("CV", () => {
  test("el botón descarga el PDF del idioma activo", async ({ page }) => {
    await page.goto("/es");
    const [download] = await Promise.all([
      page.waitForEvent("download"),
      page.getByRole("link", { name: "Descargar CV" }).first().click(),
    ]);
    expect(download.suggestedFilename()).toBe("Santiago-Pantoja-CV-ES.pdf");

    await page.goto("/en");
    const [downloadEn] = await Promise.all([
      page.waitForEvent("download"),
      page.getByRole("link", { name: "Download CV" }).first().click(),
    ]);
    expect(downloadEn.suggestedFilename()).toBe("Santiago-Pantoja-CV-EN.pdf");
  });
});

test.describe("formulario de contacto", () => {
  test("valida campos vacíos, anuncia los errores y enfoca el primero", async ({ page }) => {
    await page.goto("/es/contact");
    await page.getByRole("button", { name: "Enviar mensaje" }).click();

    await expect(page.getByText("Escribe tu nombre (mínimo 2 caracteres).")).toBeVisible();
    await expect(page.getByText("Escribe un correo válido.")).toBeVisible();
    await expect(page.getByText("Elige un asunto.")).toBeVisible();
    await expect(page.getByText("El mensaje debe tener al menos 10 caracteres.")).toBeVisible();
    await expect(page.locator("#name")).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator("#name")).toBeFocused();
  });

  test("envía correctamente (modo mock sin RESEND_API_KEY)", async ({ page }) => {
    await page.goto("/es/contact");
    await page.getByLabel(/Nombre/).fill("Ana Pérez");
    await page.getByLabel(/Correo/).fill("ana@example.com");
    await page.getByLabel(/Asunto/).selectOption("project");
    await page.getByLabel(/Mensaje/).fill("Hola Santiago, quiero hablar de un proyecto contigo.");

    const [response] = await Promise.all([
      page.waitForResponse((r) => r.url().endsWith("/api/contact")),
      page.getByRole("button", { name: "Enviar mensaje" }).click(),
    ]);
    expect(response.status()).toBe(200);
    await expect(page.getByText("¡Mensaje enviado!")).toBeVisible();
  });

  test("el honeypot se descarta en silencio y un payload inválido da 400", async ({ request }) => {
    const bot = await request.post("/api/contact", {
      data: { name: "Bot", email: "bot@example.com", subject: "other", message: "mensaje de prueba largo", website: "x" },
    });
    // Responde ok (el bot no aprende nada) pero sin procesar: no hay flag `mock` ni envío.
    expect(await bot.json()).toEqual({ ok: true });

    const invalid = await request.post("/api/contact", { data: { name: "A" } });
    expect(invalid.status()).toBe(400);
  });
});

test.describe("lightbox", () => {
  test("abre una pieza de /art y se cierra con Escape devolviendo el foco", async ({ page }) => {
    await page.goto("/es/art");
    const trigger = page.getByRole("button", { name: /Ampliar/ }).first();
    await trigger.scrollIntoViewIfNeeded();
    await trigger.focus();
    await page.keyboard.press("Enter");

    const lightbox = page.locator(".yarl__root");
    await expect(lightbox).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(lightbox).toBeHidden();
    await expect(trigger).toBeFocused();
  });
});

test.describe("SEO básico", () => {
  test("robots y sitemap", async ({ request }) => {
    const robots = await (await request.get("/robots.txt")).text();
    expect(robots).toContain("Disallow: /api/");
    const sitemap = await (await request.get("/sitemap.xml")).text();
    expect(sitemap).toContain("/en/about");
    expect(sitemap).toContain('hreflang="es"');
  });
});

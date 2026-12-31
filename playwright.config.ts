import { defineConfig, devices } from "@playwright/test";

/**
 * e2e contra el build de producción. Por defecto levanta `pnpm start` en 3115;
 * con `E2E_BASE_URL` apunta a un servidor ya levantado (Vercel preview, etc.).
 * Requiere `pnpm build` previo. Sin `RESEND_API_KEY` el endpoint de contacto
 * responde en modo mock, que es lo que prueba el e2e del formulario.
 */
const baseURL = process.env.E2E_BASE_URL ?? "http://localhost:3115";

export default defineConfig({
  testDir: "./e2e",
  timeout: 45_000,
  expect: { timeout: 10_000 },
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"]],
  use: {
    baseURL,
    trace: "retain-on-failure",
    ...devices["Desktop Chrome"],
    // Opcional: usar un Chromium ya instalado (entornos sin `playwright install`).
    launchOptions: process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {},
  },
  webServer: process.env.E2E_BASE_URL
    ? undefined
    : {
        command: "pnpm start -p 3115",
        url: baseURL,
        reuseExistingServer: true,
        timeout: 60_000,
      },
});

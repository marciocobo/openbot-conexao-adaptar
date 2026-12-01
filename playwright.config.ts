import { defineConfig, devices } from "@playwright/test";

/** Capturas da tela principal. Referências em testes-e2e/*-snapshots, geradas no Linux do CI. */
export default defineConfig({
  testDir: "testes-e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: [["list"], ["html", { open: "never" }]],
  use: { baseURL: "http://localhost:3000", locale: "pt-BR", timezoneId: "America/Sao_Paulo" },
  // Sem folga por proporção de pixels: a tela é quase toda branca, e 0,1% deixaria passar uma letra trocada.
  expect: { toHaveScreenshot: { animations: "disabled" } },
  projects: [{ name: "chromium", use: { ...devices["iPhone 13"], defaultBrowserType: "chromium" } }],
  // Usa o build de produção: rode "npm run build" antes.
  webServer: { command: "npm run start", url: "http://localhost:3000", reuseExistingServer: !process.env.CI },
});

import { defineConfig } from "vitest/config";

export default defineConfig({
  // O tsconfig do Next mantém o JSX como está; nos testes ele precisa ser transformado.
  esbuild: { jsx: "automatic" },
  test: {
    coverage: {
      provider: "v8",
      // Todo o código web entra na conta, mesmo o módulo que nenhum teste importa.
      include: ["app/**/*.{ts,tsx}", "src/**/*.{ts,tsx}"],
      // perFile: o limite vale para cada módulo, não só para a média.
      thresholds: { perFile: true, lines: 90, functions: 90, branches: 90, statements: 90 },
    },
  },
});

import { expect, test, type Page } from "@playwright/test";

// A API é simulada: as capturas usam só estes dados fictícios.
const tarefas = [
  { titulo: "Regar as plantas", feita: true },
  { titulo: "Organizar a estante", feita: true },
  { titulo: "Varrer a sala", feita: false },
];

async function simularApi(page: Page, resposta: "tarefas" | "vazio" | "erro" | "pendente") {
  await page.route("**/api/tarefas", async (rota) => {
    if (resposta === "pendente") return; // nunca responde: a tela fica carregando
    if (resposta === "erro") return rota.fulfill({ status: 500, json: {} });
    return rota.fulfill({ json: resposta === "vazio" ? [] : tarefas });
  });
}

for (const { estado, resposta, texto } of [
  { estado: "principal", resposta: "tarefas", texto: "2 de 3 feitas" },
  { estado: "vazio", resposta: "vazio", texto: "Nenhuma tarefa" },
  { estado: "carregando", resposta: "pendente", texto: "Carregando tarefas…" },
  { estado: "erro", resposta: "erro", texto: "Não foi possível carregar as tarefas." },
] as const) {
  test(estado, async ({ page }) => {
    await simularApi(page, resposta);
    await page.goto("/");
    await expect(page.getByText(texto, { exact: true })).toBeVisible();
    await expect(page).toHaveScreenshot(`tarefas-${estado}.png`);
  });
}

test("sem simulação, a tela mostra os dados da API do app", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("1 de 2 feitas", { exact: true })).toBeVisible();
});

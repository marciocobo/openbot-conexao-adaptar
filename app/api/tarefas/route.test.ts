import { expect, test } from "vitest";
import { GET } from "./route";

test("a API devolve as tarefas fictícias em JSON", async () => {
  const resposta = GET();

  expect(resposta.status).toBe(200);
  expect(await resposta.json()).toEqual([
    { titulo: "Comprar pão", feita: true },
    { titulo: "Lavar a louça", feita: false },
  ]);
});

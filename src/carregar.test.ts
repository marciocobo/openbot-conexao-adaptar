import { describe, expect, test, vi } from "vitest";
import { carregarTarefas } from "./carregar";

const responde = (corpo: string, status = 200) => vi.fn(async () => new Response(corpo, { status }));

describe("carregarTarefas", () => {
  test("pede /api/tarefas e devolve as tarefas recebidas", async () => {
    const buscar = responde('[{"titulo":"a","feita":false}]');

    expect(await carregarTarefas(buscar)).toEqual({ tipo: "pronto", tarefas: [{ titulo: "a", feita: false }] });
    expect(buscar).toHaveBeenCalledWith("/api/tarefas");
  });

  test("aceita a lista vazia", async () => {
    expect(await carregarTarefas(responde("[]"))).toEqual({ tipo: "pronto", tarefas: [] });
  });

  test("vira erro com status de erro, mesmo com corpo válido", async () => {
    expect(await carregarTarefas(responde("[]", 500))).toEqual({ tipo: "erro" });
  });

  test("vira erro quando a rede falha", async () => {
    const buscar = vi.fn(async () => {
      throw new TypeError("sem rede");
    });

    expect(await carregarTarefas(buscar)).toEqual({ tipo: "erro" });
  });

  test.each([
    ["não é JSON", "<html>"],
    ["não é lista", '{"titulo":"a","feita":false}'],
    ["tem item nulo", "[null]"],
    ["tem item sem título", '[{"feita":true}]'],
    ["tem feita que não é booleano", '[{"titulo":"a","feita":"sim"}]'],
    ["tem um item inválido entre válidos", '[{"titulo":"a","feita":true},{}]'],
  ])("vira erro quando a resposta %s", async (_caso, corpo) => {
    expect(await carregarTarefas(responde(corpo))).toEqual({ tipo: "erro" });
  });
});

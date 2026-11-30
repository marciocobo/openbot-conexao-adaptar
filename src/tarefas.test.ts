import { describe, expect, test } from "vitest";
import { ordenar, pendentes, resumo, type Tarefa } from "./tarefas";

const feita = (titulo: string): Tarefa => ({ titulo, feita: true });
const aberta = (titulo: string): Tarefa => ({ titulo, feita: false });

test("pendentes ignora as feitas", () => {
  expect(pendentes([{ titulo: "a", feita: true }, { titulo: "b", feita: false }])).toHaveLength(1);
});

describe("resumo", () => {
  test("avisa quando não há tarefa", () => {
    expect(resumo([])).toBe("Nenhuma tarefa");
  });

  test("avisa quando todas estão feitas", () => {
    expect(resumo([feita("a"), feita("b")])).toBe("Tudo feito");
  });

  test("conta as feitas sobre o total", () => {
    expect(resumo([feita("a"), aberta("b"), aberta("c")])).toBe("1 de 3 feitas");
  });

  test("mostra zero quando nenhuma está feita", () => {
    expect(resumo([aberta("a"), aberta("b")])).toBe("0 de 2 feitas");
  });
});

describe("ordenar", () => {
  test("põe as pendentes antes das feitas", () => {
    expect(ordenar([feita("a"), aberta("b")])).toEqual([aberta("b"), feita("a")]);
  });

  test("ordena por título dentro de cada grupo, com acento no lugar certo", () => {
    const ordenadas = ordenar([feita("Varrer"), aberta("Bolo"), feita("Café"), aberta("Água")]);

    expect(ordenadas.map((t) => t.titulo)).toEqual(["Água", "Bolo", "Café", "Varrer"]);
  });

  test("não altera a lista recebida", () => {
    const tarefas = [feita("a"), aberta("b")];

    ordenar(tarefas);

    expect(tarefas).toEqual([feita("a"), aberta("b")]);
  });
});

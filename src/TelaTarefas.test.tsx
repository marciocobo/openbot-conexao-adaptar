import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import type { EstadoDaTela } from "./carregar";
import { TelaTarefas } from "./TelaTarefas";

const html = (estado: EstadoDaTela) => renderToStaticMarkup(<TelaTarefas estado={estado} />);

test("principal: mostra o título e o resumo das tarefas", () => {
  const tarefas = [
    { titulo: "a", feita: true },
    { titulo: "b", feita: false },
  ];

  expect(html({ tipo: "pronto", tarefas })).toBe("<main><h1>Tarefas</h1><p>1 de 2 feitas</p></main>");
});

test("vazio: avisa que não há tarefa", () => {
  expect(html({ tipo: "pronto", tarefas: [] })).toBe("<main><h1>Tarefas</h1><p>Nenhuma tarefa</p></main>");
});

test("carregando: avisa como status, sem resumo", () => {
  expect(html({ tipo: "carregando" })).toBe('<main><h1>Tarefas</h1><p role="status">Carregando tarefas…</p></main>');
});

test("erro: avisa como alerta, sem resumo", () => {
  expect(html({ tipo: "erro" })).toBe(
    '<main><h1>Tarefas</h1><p role="alert">Não foi possível carregar as tarefas.</p></main>',
  );
});

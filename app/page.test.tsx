import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import Pagina from "./page";

test("a tela principal mostra o título e o resumo das tarefas", () => {
  expect(renderToStaticMarkup(<Pagina />)).toBe("<main><h1>Tarefas</h1><p>1 de 2 feitas</p></main>");
});

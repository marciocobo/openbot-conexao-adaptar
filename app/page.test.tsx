import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import Pagina from "./page";

test("a tela principal começa carregando, com o título", () => {
  expect(renderToStaticMarkup(<Pagina />)).toBe(
    '<main><h1>Tarefas</h1><p role="status">Carregando tarefas…</p></main>',
  );
});

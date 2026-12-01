import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { useTarefas } from "./useTarefas";

// O projeto não tem ambiente de DOM nos testes: os hooks do React são substituídos para o teste
// rodar o efeito e observar as mudanças de estado.
const react = vi.hoisted(() => ({
  definirEstado: vi.fn(),
  efeitos: [] as { efeito: () => () => void; dependencias: unknown[] }[],
}));

vi.mock("react", () => ({
  useState: (inicial: unknown) => [inicial, react.definirEstado],
  useEffect: (efeito: () => () => void, dependencias: unknown[]) => react.efeitos.push({ efeito, dependencias }),
}));

beforeEach(() => {
  react.definirEstado.mockClear();
  react.efeitos.length = 0;
  vi.stubGlobal("fetch", vi.fn(async () => new Response("[]")));
});

afterEach(() => {
  vi.unstubAllGlobals();
});

test("começa carregando e só busca quando o efeito roda, uma vez por montagem", () => {
  expect(useTarefas()).toEqual({ tipo: "carregando" });
  expect(fetch).not.toHaveBeenCalled();
  expect(react.efeitos).toHaveLength(1);
  expect(react.efeitos[0].dependencias).toEqual([]);
});

test("o efeito busca as tarefas e atualiza o estado", async () => {
  useTarefas();

  react.efeitos[0].efeito();

  await vi.waitFor(() => expect(react.definirEstado).toHaveBeenCalledWith({ tipo: "pronto", tarefas: [] }));
});

test("depois da limpeza, a resposta atrasada não muda o estado", async () => {
  useTarefas();

  const limpar = react.efeitos[0].efeito();
  limpar();
  await new Promise((resolver) => setTimeout(resolver, 20));

  expect(fetch).toHaveBeenCalledOnce();
  expect(react.definirEstado).not.toHaveBeenCalled();
});

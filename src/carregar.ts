import type { Tarefa } from "./tarefas";

export type EstadoDaTela = { tipo: "carregando" } | { tipo: "pronto"; tarefas: Tarefa[] } | { tipo: "erro" };

function ehTarefa(valor: unknown): valor is Tarefa {
  const tarefa = valor as Partial<Tarefa> | null;
  return typeof tarefa?.titulo === "string" && typeof tarefa.feita === "boolean";
}

/** Busca as tarefas na API do app. Falha de rede, status de erro ou resposta fora do formato viram "erro". */
export async function carregarTarefas(buscar: typeof fetch): Promise<EstadoDaTela> {
  try {
    const resposta = await buscar("/api/tarefas");
    if (!resposta.ok) return { tipo: "erro" };
    const corpo: unknown = await resposta.json();
    return Array.isArray(corpo) && corpo.every(ehTarefa) ? { tipo: "pronto", tarefas: corpo } : { tipo: "erro" };
  } catch {
    return { tipo: "erro" };
  }
}

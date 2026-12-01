import type { EstadoDaTela } from "./carregar";
import { resumo } from "./tarefas";

/** Tela principal nos quatro estados. A lista vazia é o "pronto" sem tarefas: resumo() já tem o texto. */
export function TelaTarefas({ estado }: { estado: EstadoDaTela }) {
  return (
    <main>
      <h1>Tarefas</h1>
      {estado.tipo === "carregando" && <p role="status">Carregando tarefas…</p>}
      {estado.tipo === "erro" && <p role="alert">Não foi possível carregar as tarefas.</p>}
      {estado.tipo === "pronto" && <p>{resumo(estado.tarefas)}</p>}
    </main>
  );
}

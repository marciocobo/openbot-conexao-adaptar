export type Tarefa = { titulo: string; feita: boolean };

export function pendentes(tarefas: Tarefa[]): Tarefa[] {
  return tarefas.filter((t) => !t.feita);
}

export function resumo(tarefas: Tarefa[]): string {
  const feitas = tarefas.length - pendentes(tarefas).length;
  if (tarefas.length === 0) return "Nenhuma tarefa";
  if (feitas === tarefas.length) return "Tudo feito";
  return `${feitas} de ${tarefas.length} feitas`;
}

export function ordenar(tarefas: Tarefa[]): Tarefa[] {
  return [...tarefas].sort((a, b) => Number(a.feita) - Number(b.feita) || a.titulo.localeCompare(b.titulo));
}

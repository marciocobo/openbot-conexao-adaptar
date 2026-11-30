import { resumo } from "../src/tarefas";

const tarefas = [{ titulo: "Comprar pão", feita: true }, { titulo: "Lavar a louça", feita: false }];

export default function Pagina() {
  return (<main><h1>Tarefas</h1><p>{resumo(tarefas)}</p></main>);
}

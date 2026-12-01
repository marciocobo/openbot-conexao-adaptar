"use client";

import { TelaTarefas } from "../src/TelaTarefas";
import { useTarefas } from "../src/useTarefas";

export default function Pagina() {
  return <TelaTarefas estado={useTarefas()} />;
}

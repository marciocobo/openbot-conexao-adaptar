import { useEffect, useState } from "react";
import { carregarTarefas, type EstadoDaTela } from "./carregar";

export function useTarefas(): EstadoDaTela {
  const [estado, setEstado] = useState<EstadoDaTela>({ tipo: "carregando" });

  useEffect(() => {
    let ativo = true;
    carregarTarefas(fetch).then((novo) => {
      // Se a tela já saiu, a resposta atrasada é ignorada.
      if (ativo) setEstado(novo);
    });
    return () => {
      ativo = false;
    };
  }, []);

  return estado;
}

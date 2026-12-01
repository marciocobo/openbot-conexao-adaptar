import { tarefasDeExemplo } from "../../../src/dados";

export function GET(): Response {
  return Response.json(tarefasDeExemplo);
}

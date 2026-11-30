import { expect, test } from "vitest";
import { pendentes } from "./tarefas";

test("pendentes ignora as feitas", () => {
  expect(pendentes([{ titulo: "a", feita: true }, { titulo: "b", feita: false }])).toHaveLength(1);
});

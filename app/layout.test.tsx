import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import Layout from "./layout";

test("o layout declara o idioma pt-BR e põe o conteúdo no body", () => {
  const html = renderToStaticMarkup(
    <Layout>
      <p>conteúdo</p>
    </Layout>,
  );

  expect(html).toContain('<html lang="pt-BR">');
  expect(html).toContain("<body><p>conteúdo</p></body></html>");
});

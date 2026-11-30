// O projeto não tem @types/react-dom. Isto declara só o que os testes usam,
// para o type-check do "next build" passar sem dependência nova.
declare module "react-dom/server" {
  export function renderToStaticMarkup(elemento: import("react").ReactNode): string;
}

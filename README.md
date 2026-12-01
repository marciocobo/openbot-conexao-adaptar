# openbot-conexao-adaptar

Repositório de teste da conexão (tarefa 6.8): app web pequeno (Next.js com TypeScript), sem CI e com cobertura baixa. Dados fictícios.

## Testes

- `npm run test:cobertura`: testes unitários, com mínimo de 90% por módulo.
- `npm run build && npm run test:capturas`: capturas da tela principal nos estados principal, vazio, carregando e erro, com a API simulada. Antes, uma vez: `npx playwright install --with-deps chromium`.

As referências (`testes-e2e/*-snapshots/`) são geradas no Linux do CI; em outra máquina a comparação pode diferir. Mudou a tela de propósito? Faça um commit com `[gravar-referencias]` na mensagem, baixe o artefato `referencias-web` da execução, confira as imagens e copie-as num commit sem essa marca.

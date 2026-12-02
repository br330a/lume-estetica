# LUME. — Estética & Bem-estar

Projeto demonstrativo de portfólio de Bruno Minitti. Estúdio, equipe, agenda e preços fictícios. Não há reservas, diagnósticos, envio de mensagens, pagamento, banco de dados ou estabelecimento real.

## Instalação e verificações

Node.js 22 ou superior. Na primeira instalação, execute `npm install` (gera `package-lock.json`), depois versione o lockfile. Nas instalações seguintes, `npm ci`.

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

`npm run dev` inicia o ambiente de desenvolvimento quando desejado; não é necessário para os checks. `npm run preview` usa o Wrangler para servir o build. A saída planejada é `build/client`.

## Funcionalidades

- Home, catálogo com busca e filtro, seis páginas de detalhe, espaço e equipe, contato/FAQ, privacidade e recuperação de navegação 404.
- Agendamento demonstrativo em quatro etapas, pré-seleção por links, regras de expediente e fuso de Brasília, validação de horários na revisão, mensagem local e alternativa à área de transferência.
- Galeria com dialog, teclado, legenda e retorno de foco. Mapa regional só após ação explícita.
- CSS próprio, rotas em React Router Framework Mode, dados centralizados, SVGs locais, imagem social e script de validação/SEO do HTML pré-renderizado.

## Organização

| Pasta | Responsabilidade |
| --- | --- |
| `app/data` | Catálogo, equipe, agenda e textos |
| `app/domain` | Datas, disponibilidade, validação, reducer, preços e mensagem |
| `app/components` | Navegação, cards, componentes de conteúdo e metadados |
| `app/features` | Galeria interativa |
| `app/routes` | Páginas e experiência de agendamento |
| `app/styles` | Estilos e responsividade |
| `public/images` | Ilustrações originais locais |
| `scripts` | Geração de arte e verificação do SEO após o build |
| `tests` | Testes unitários de regras e dados |

## Conteúdo e privacidade

Edite `app/data/content.mjs` para atualizar os cuidados, valores em centavos, horários, profissionais e perguntas. `business.closedDates` recebe datas YYYY-MM-DD. Todos os horários são apenas preferências. O nome e o rascunho ficam em memória, sem retomada após recarregar. Não há analytics ou integrações de envio. O mapa usa iframe do Google acionado pelo visitante, com link externo alternativo. O rodapé distingue o contato do desenvolvedor da demonstração.

## SEO e publicação (somente após aprovação)

A configuração de Cloudflare Workers Static Assets está em `wrangler.jsonc`. O Worker provisório é `lume-estetica`. Não foi publicado.

1. Execute todos os checks e confira o site em navegador, inclusive a navegação por URL direta, a galeria e as quatro etapas.
2. Publique uma prévia quando autorizado (`npm run deploy`). Sem origem configurada, o build bloqueia a indexação por robots.txt e não gera sitemap. Isso evita inventar um domínio.
3. Copie `.env.example` para `.env` e preencha `SITE_URL` com a origem HTTPS efetivamente publicada, sem caminho. O script pós-build torna os metadados absolutos e gera sitemap de dez URLs, robots.txt e WebPage/WebSite. Rode build e publique novamente quando autorizado.
4. Verifique o status HTTP 404 real, canonicals, sitemap, Open Graph e as jornadas em desktop e celular.

## Estado de validação desta entrega

Executados nesta sessão: 31 testes unitários Node, todos aprovados; transpilações de sintaxe de 17 arquivos TS/TSX sem erros; `node --check` dos módulos de código JS; inventário de assets e integridade do ZIP.

**Pendentes:** o ambiente não resolveu `registry.npmjs.org`, portanto não instalou dependências, não gerou lockfile e não executou ESLint, typecheck semântico, build React Router, testes de componentes/jornadas, Lighthouse ou revisão visual de browser. A estrutura de build/404 e a geração SEO estão implementadas, mas precisam ser verificadas no build efetivo. Não há alegação de conformidade WCAG ou prontidão para publicação.

Decisões provisórias: ilustrações vetoriais originais em vez de fotografias licenciadas, tipografia Georgia/system-ui em vez das duas fontes WOFF2 previstas, testes unitários com Node em vez de Vitest/RTL, mapa sob demanda por iframe em vez de biblioteca separada, rascunho só em memória (sem persistência opcional), sem capturas de navegador ou estudo de caso final. A versão deve passar por revisão visual e técnica antes da publicação. Consulte `ASSETS.md`.

# StormDesk

Projeto de portfólio da iniciativa [SandStorm Dev Solutions](https://vitor-frias-portfolio.leaflessgnome512.chatgpt.site).

Sistema de gestão de chamados de suporte técnico. O painel organiza atendimentos por setor, prioridade e situação.

## Funcionalidades

- Fila de chamados com busca e filtros.
- Indicadores de atendimento.
- Alteração de status e exportação em CSV.
- Modo demonstração com dados fictícios.
- Sistema integrado com autenticação, histórico, anexos e relatórios.

## Tecnologias

Angular, TypeScript, Tailwind CSS, Node.js, Express e Supabase.

## Executar a demonstração

Na pasta principal, com Node.js instalado:

```powershell
npm.cmd ci
npm.cmd start
```

Acesse http://localhost:4200 e entre com:

- E-mail: `demo@stormdesk.dev`
- Senha: `Storm123`

O botão Preencher dados insere as credenciais de demonstração. Não é necessário configurar banco de dados. O login é simulado no navegador, não concede acesso à API e as alterações da demo ficam em memória.

## Sistema integrado

Para usar o sistema real, configure o arquivo `Backend/.env` a partir de `Backend/.env.example`, crie seu banco Supabase e revise as migrations de `database/migrations`. Consulte `Backend/README.md` para detalhes. Execute `npm run dev:backend` na raiz e acesse /login. Os endereços em example.com são ilustrativos: substitua as referências de domínio e caixa de suporte nas configurações, validações e integração Microsoft antes de usar esses recursos. Para implantação, configure o roteamento /api do frontend para o seu backend.

## Testes

```powershell
npm.cmd test
npm.cmd run test:uploads
npm.cmd run build
```

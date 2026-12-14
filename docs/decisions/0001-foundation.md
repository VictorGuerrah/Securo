# Fundação do ambiente local

O FIN-000 define uma aplicação única em Next.js App Router com TypeScript estrito. A página inicial usa Tailwind e o Card do shadcn/ui. PostgreSQL 17 roda em serviço separado e usa volume nomeado. Drizzle com o driver pg executa a consulta de saúde e oferece a base para migrações após a definição do primeiro schema.

As imagens de desenvolvimento foram selecionadas por tag completa, `node:24.24.0-bookworm-slim` e `postgres:17.12-bookworm`. O Dockerfile roda a aplicação como `node`. O Compose Watch sincroniza os arquivos de desenvolvimento e reconstrói a imagem quando um manifesto de dependências muda. O Dockerfile usa `npm ci` para reproduzir as dependências do lockfile.

A página e a rota de saúde têm finalidades distintas. A página verifica que o frontend está servindo conteúdo. A rota verifica a disponibilidade atual do banco com uma consulta limitada por timeout. A conexão é aberta sob demanda e a rota não é pré-renderizada no build.

Referências: [Docker Compose Watch](https://docs.docker.com/compose/how-tos/file-watch/), [Next.js App Router](https://nextjs.org/docs/app), [shadcn/ui Card](https://ui.shadcn.com/docs/components/card) e [Drizzle Kit](https://orm.drizzle.team/docs/kit-overview).

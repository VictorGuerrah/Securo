# Securo

Fundação local para o desenvolvimento do app financeiro. A página inicial e a rota de saúde permitem verificar a aplicação e a conexão com o banco.

## Pré-requisitos

Docker com Compose v2 e contêineres Linux. No Windows, inicie o Docker Desktop e confira se `docker info` consegue consultar o servidor.

## Configuração inicial

Crie o arquivo local de ambiente. Os valores de exemplo são fictícios e destinados ao PostgreSQL local.

Windows (PowerShell)

```powershell
Copy-Item .env.example .env
```

Linux e macOS

```sh
cp .env.example .env
```

Se estiver preparando o projeto pela primeira vez e o lockfile ainda estiver ausente, gere-o com o comando de resolução abaixo. Inclua o lockfile no controle de versão para os demais clones.

```sh
docker run --rm --mount "type=bind,source=${PWD},target=/app" --workdir /app node:24.24.0-bookworm-slim npm install --package-lock-only --no-audit --no-fund
```

## Subir e editar

```sh
docker compose config --quiet
docker compose up -d --build --wait
docker compose watch
```

Abra [a página inicial](http://127.0.0.1:3000/) e [a rota de saúde](http://127.0.0.1:3000/api/health). O Compose Watch sincroniza o código e recria o contêiner quando os manifests mudam.

```sh
docker compose ps
docker compose logs -f app
docker compose stop
docker compose down
```

O volume `postgres_data` persiste após `docker compose down`. A opção `-v` remove o volume e apaga o banco. A aplicação publica somente a porta 3000 em loopback. O banco é acessado pelo hostname `db` na rede do projeto.

## Dependências e verificações

Para adicionar uma dependência, substitua `nome-do-pacote@versao` no comando abaixo. Use `--save-dev` para ferramentas de desenvolvimento. Revise as mudanças nos dois manifests. A opção `--package-lock-only` mantém os pacotes fora da pasta do host.

```sh
docker run --rm --mount "type=bind,source=${PWD},target=/app" --workdir /app node:24.24.0-bookworm-slim npm install --package-lock-only --no-audit --no-fund nome-do-pacote@versao
```

```sh
docker compose build app
docker compose run --rm --no-deps app npm run lint
docker compose run --rm --no-deps app npm run typecheck
docker compose run --rm --no-deps app npm test
docker compose run --rm --no-deps app npm run build
```

Valide a recuperação com `docker compose stop db`. A rota de saúde deve retornar 503. Execute `docker compose start db` e aguarde a volta do HTTP 200. Para validar o Watch, altere temporariamente o título da página e reverta a alteração após verificar o resultado.

## Migrações

Quando houver um modelo real, adicione `src/server/db/schema.ts`. Gere a migração com `drizzle-kit generate` em um contêiner com acesso de escrita aos arquivos do projeto, revise o SQL e versione os artefatos de `drizzle/`. Depois aplique a migração com `drizzle-kit migrate` em um contêiner da aplicação, usando a conexão da rede do Compose. Ao introduzir migrações, ajuste as regras de exclusão para permitir especificamente o SQL de `drizzle/`.

[Especificação FIN-000](docs/specs/FIN-000.md) · [Decisões da fundação](docs/decisions/0001-foundation.md)

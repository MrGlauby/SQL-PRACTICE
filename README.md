# Team Hub

Next.js · React · PostgreSQL (Docker) · Drizzle ORM · pnpm

## Setup

```bash
pnpm install

docker run -d --name team-hub-db \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=team_hub \
  -p 5499:5432 postgres
```

`.env` anlegen:
```
DATABASE_URL=postgres://postgres:postgres@localhost:5499/team_hub
```

Tabellen anlegen:
```bash
pnpm db:push
```

## Starten

```bash
docker start team-hub-db
pnpm dev
```
→ http://localhost:3000

## Befehle

| Befehl | Zweck |
|---|---|
| `pnpm dev` | App starten |
| `pnpm db:push` | Schema in die Datenbank übertragen |
| `pnpm db:studio` | Datenbank im Browser ansehen |
| `docker exec -it team-hub-db psql -U postgres -d team_hub` | SQL-Konsole (`\q` zum Beenden) |

## Dateien

| Datei | Zweck |
|---|---|
| `db/schema.ts` | Tabellen |
| `db/index.ts` | Datenbank-Verbindung (`import { db } from '@/db'`) |
| `drizzle.config.ts` | Drizzle-Konfiguration |
| `.env` | Datenbank-URL (nicht im Repo) |

## Empfohlene VS-Code-Extensions

| Extension | ID | Zweck |
|---|---|---|
| Oxc | `oxc.oxc-vscode` | Linting (oxlint) & Formatierung (oxfmt) |

## Datenmodell

```mermaid
erDiagram
    teams ||--o{ members : ""
    users ||--o{ team_members : ""
    teams ||--o{ team_members : ""

    users {
        int id PK
        text name
    }
    teams {
        int id PK
        text name
    }
    members {
        int id PK
        text name
        int team_id FK
    }
    team_members {
        int user_id PK,FK
        int team_id PK,FK
    }
```

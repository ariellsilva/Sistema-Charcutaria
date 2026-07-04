# Charcutaria — Backend

Backend em **Node + Express**. No momento contém **apenas as migrations** do banco
(SQLite). Ainda **não** está integrado ao funcionamento do app frontend.

## Stack
- Node + Express (esqueleto)
- SQLite via [`better-sqlite3`](https://github.com/WiseLibs/better-sqlite3)

## Estrutura
```
backend/
├── migrations/
│   └── 001_init.sql        # schema inicial (clientes, produtos, pedidos, ...)
├── src/
│   ├── db.js               # conexão SQLite
│   ├── migrate.js          # runner das migrations (idempotente)
│   └── server.js           # Express mínimo (healthcheck)
└── package.json
```

## Uso
```bash
cd backend
npm install
npm run migrate     # cria/atualiza backend/data/charcutaria.db
npm start           # sobe o Express em http://localhost:3001 (opcional)
```

O runner registra cada arquivo aplicado em `schema_migrations`, então rodar
`npm run migrate` mais de uma vez é seguro.

## Schema (001_init.sql)
Tabelas: `clientes`, `produtos`, `pedidos`, `pedido_itens`,
`movimentacoes_estoque`, `conversas`.

Notas da conversão MySQL → SQLite:
- `ENUM` → `TEXT` + `CHECK (col IN (...))`
- `BOOLEAN` → `INTEGER` (0/1)
- `AUTO_INCREMENT` → `INTEGER PRIMARY KEY AUTOINCREMENT`
- `ON UPDATE CURRENT_TIMESTAMP` → triggers `trg_*_atualizado_em`
- `DECIMAL` → `NUMERIC`

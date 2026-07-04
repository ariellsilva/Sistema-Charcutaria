-- Migration 001 — Schema inicial da Charcutaria (SQLite)
-- Conversão do schema MySQL/InnoDB para SQLite:
--   * BIGINT UNSIGNED AUTO_INCREMENT      -> INTEGER PRIMARY KEY AUTOINCREMENT
--   * ENUM(...)                           -> TEXT + CHECK (col IN (...))
--   * BOOLEAN                             -> INTEGER (0/1) + CHECK
--   * DECIMAL(p,s)                        -> NUMERIC (afinidade numérica)
--   * TIMESTAMP DEFAULT CURRENT_TIMESTAMP -> TEXT DEFAULT CURRENT_TIMESTAMP
--   * ON UPDATE CURRENT_TIMESTAMP         -> TRIGGER (SQLite não suporta a cláusula)
--   * INDEX inline                        -> CREATE INDEX separado
--   * ENGINE/CHARSET/COLLATE              -> não se aplicam ao SQLite

PRAGMA foreign_keys = ON;

-- ---------------------------------------------------------------------------
-- clientes
-- ---------------------------------------------------------------------------
CREATE TABLE clientes (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  nome           TEXT NOT NULL,                                            -- name / razão social
  tipo           TEXT NOT NULL DEFAULT 'CLIENTE_PF'
                   CHECK (tipo IN ('ATACADO','CLIENTE_PF')),
  telefone       TEXT,
  email          TEXT,
  endereco       TEXT,
  cor            TEXT DEFAULT '#7B1D1D',                                   -- color do avatar (#hex)
  total_pedidos  INTEGER NOT NULL DEFAULT 0,                               -- orders (contador desnormalizado)
  total_gasto    NUMERIC NOT NULL DEFAULT 0.00,                            -- total
  criado_em      TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  atualizado_em  TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_clientes_tipo     ON clientes (tipo);
CREATE INDEX idx_clientes_telefone ON clientes (telefone);

CREATE TRIGGER trg_clientes_atualizado_em
AFTER UPDATE ON clientes
FOR EACH ROW
BEGIN
  UPDATE clientes SET atualizado_em = CURRENT_TIMESTAMP WHERE id = OLD.id;
END;

-- ---------------------------------------------------------------------------
-- produtos
-- ---------------------------------------------------------------------------
CREATE TABLE produtos (
  id                  INTEGER PRIMARY KEY AUTOINCREMENT,
  nome                TEXT NOT NULL,                                       -- name
  categoria           TEXT NOT NULL
                        CHECK (categoria IN ('Embutidos','Presuntos','Queijos','Especiais')),
  emoji               TEXT DEFAULT '🍖',
  preco_base          NUMERIC NOT NULL,                                    -- basePrice (atacado). PF = +15% calculado
  quantidade_estoque  INTEGER NOT NULL DEFAULT 0,                          -- stockQuantity
  em_cura             INTEGER NOT NULL DEFAULT 0 CHECK (em_cura IN (0,1)), -- inCuringProcess
  criado_em           TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  atualizado_em       TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_produtos_categoria ON produtos (categoria);
CREATE INDEX idx_produtos_em_cura   ON produtos (em_cura);

CREATE TRIGGER trg_produtos_atualizado_em
AFTER UPDATE ON produtos
FOR EACH ROW
BEGIN
  UPDATE produtos SET atualizado_em = CURRENT_TIMESTAMP WHERE id = OLD.id;
END;

-- ---------------------------------------------------------------------------
-- pedidos
-- ---------------------------------------------------------------------------
CREATE TABLE pedidos (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  codigo        TEXT NOT NULL UNIQUE,                                      -- id legível: 'PED-001'
  cliente_id    INTEGER NOT NULL,
  tipo_cliente  TEXT NOT NULL
                  CHECK (tipo_cliente IN ('ATACADO','CLIENTE_PF')),        -- clientType (snapshot no momento do pedido)
  data_pedido   TEXT NOT NULL,                                            -- date (YYYY-MM-DD)
  total_itens   INTEGER NOT NULL DEFAULT 0,                               -- items (qtd total de itens)
  total         NUMERIC NOT NULL DEFAULT 0.00,                            -- total
  status        TEXT NOT NULL DEFAULT 'AGUARDANDO'
                  CHECK (status IN ('AGUARDANDO','PAGO','DESPACHADO','ENTREGUE','CANCELADO')),
  criado_em     TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_pedidos_cliente FOREIGN KEY (cliente_id)
    REFERENCES clientes (id) ON UPDATE CASCADE ON DELETE RESTRICT
);

CREATE INDEX idx_pedidos_cliente ON pedidos (cliente_id);
CREATE INDEX idx_pedidos_status  ON pedidos (status);
CREATE INDEX idx_pedidos_data    ON pedidos (data_pedido);

CREATE TRIGGER trg_pedidos_atualizado_em
AFTER UPDATE ON pedidos
FOR EACH ROW
BEGIN
  UPDATE pedidos SET atualizado_em = CURRENT_TIMESTAMP WHERE id = OLD.id;
END;

-- ---------------------------------------------------------------------------
-- pedido_itens
-- ---------------------------------------------------------------------------
CREATE TABLE pedido_itens (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  pedido_id      INTEGER NOT NULL,
  produto_id     INTEGER NOT NULL,
  quantidade     INTEGER NOT NULL,                                         -- qty
  preco_unitario NUMERIC NOT NULL,                                         -- unit (com +15% se PF)
  subtotal       NUMERIC NOT NULL,                                         -- preco_unitario * quantidade
  CONSTRAINT fk_itens_pedido FOREIGN KEY (pedido_id)
    REFERENCES pedidos (id) ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_itens_produto FOREIGN KEY (produto_id)
    REFERENCES produtos (id) ON UPDATE CASCADE ON DELETE RESTRICT
);

CREATE INDEX idx_itens_pedido  ON pedido_itens (pedido_id);
CREATE INDEX idx_itens_produto ON pedido_itens (produto_id);

-- ---------------------------------------------------------------------------
-- movimentacoes_estoque
-- ---------------------------------------------------------------------------
CREATE TABLE movimentacoes_estoque (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  produto_id  INTEGER NOT NULL,
  tipo        TEXT NOT NULL CHECK (tipo IN ('entrada','saida')),          -- estoqueTipo
  quantidade  INTEGER NOT NULL,                                           -- estoqueQtd
  observacao  TEXT,                                                       -- estoqueObs
  criado_em   TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_mov_produto FOREIGN KEY (produto_id)
    REFERENCES produtos (id) ON UPDATE CASCADE ON DELETE CASCADE
);

CREATE INDEX idx_mov_produto ON movimentacoes_estoque (produto_id);
CREATE INDEX idx_mov_tipo    ON movimentacoes_estoque (tipo);

-- ---------------------------------------------------------------------------
-- conversas
-- ---------------------------------------------------------------------------
CREATE TABLE conversas (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  cliente_id  INTEGER NULL,                                               -- opcional (pode não ser cliente cadastrado)
  nome        TEXT NOT NULL,                                             -- name
  telefone    TEXT,                                                      -- phone
  iniciais    TEXT,                                                      -- initials
  previa      TEXT,                                                      -- preview (última mensagem)
  intencao    TEXT NOT NULL DEFAULT 'duvida'
                CHECK (intencao IN ('comprar','status','humano','saudacao','estoque','financeiro','cliente','duvida')),
  horario     TEXT,                                                      -- time ('14:32', 'ontem')
  criado_em   TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_conversas_cliente FOREIGN KEY (cliente_id)
    REFERENCES clientes (id) ON UPDATE CASCADE ON DELETE SET NULL
);

CREATE INDEX idx_conversas_cliente  ON conversas (cliente_id);
CREATE INDEX idx_conversas_intencao ON conversas (intencao);

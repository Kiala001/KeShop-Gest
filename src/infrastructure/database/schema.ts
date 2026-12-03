export const SCHEMA_VERSION = 1;

export const CREATE_TABLES_SQL = `
-- =============================================
-- PRODUTOS
-- =============================================
CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY NOT NULL,                  -- KES-000001
  qr_code TEXT UNIQUE,                           -- null se gerado por ID
  name TEXT NOT NULL,
  sale_price REAL NOT NULL,                      -- preço de venda
  cost_price REAL NOT NULL,                      -- custo de aquisição
  category_id TEXT,
  description TEXT,
  photo_uri TEXT,                                -- caminho local da foto
  status TEXT NOT NULL DEFAULT 'active',         -- active | inactive
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  FOREIGN KEY (category_id) REFERENCES categories(id)
);

CREATE INDEX IF NOT EXISTS idx_products_name ON products(name);
CREATE INDEX IF NOT EXISTS idx_products_status ON products(status);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);

-- =============================================
-- CATEGORIAS
-- =============================================
CREATE TABLE IF NOT EXISTS categories (
  id TEXT PRIMARY KEY NOT NULL,
  name TEXT NOT NULL UNIQUE,
  type TEXT NOT NULL,                            -- product | income | expense
  icon TEXT,
  color TEXT,
  is_active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL
);

-- =============================================
-- CLIENTES
-- =============================================
CREATE TABLE IF NOT EXISTS customers (
  id TEXT PRIMARY KEY NOT NULL,
  name TEXT,
  phone TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL
);

-- =============================================
-- ENCOMENDAS
-- =============================================
CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY NOT NULL,
  customer_id TEXT,
  customer_name TEXT,                            -- snapshot
  customer_phone TEXT NOT NULL,
  province TEXT,
  municipality TEXT NOT NULL,
  address TEXT NOT NULL,
  neighborhood TEXT,
  location_reference TEXT,
  delivery_date TEXT NOT NULL,
  delivery_time TEXT,
  delivery_fee REAL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'pending',        -- pending | confirmed | preparing | delivering | delivered | cancelled
  payment_status TEXT NOT NULL DEFAULT 'unpaid', -- unpaid | partial | paid
  notes TEXT,
  total_amount REAL NOT NULL DEFAULT 0,
  paid_amount REAL NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  FOREIGN KEY (customer_id) REFERENCES customers(id)
);

CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_delivery_date ON orders(delivery_date);
CREATE INDEX IF NOT EXISTS idx_orders_municipality ON orders(municipality);

-- =============================================
-- ITENS DA ENCOMENDA (histórico de preço/custo)
-- =============================================
CREATE TABLE IF NOT EXISTS order_items (
  id TEXT PRIMARY KEY NOT NULL,
  order_id TEXT NOT NULL,
  product_id TEXT NOT NULL,
  product_name TEXT NOT NULL,                    -- snapshot
  unit_sale_price REAL NOT NULL,                 -- preço no momento da venda
  unit_cost_price REAL NOT NULL,                 -- custo no momento da venda
  quantity INTEGER NOT NULL,
  subtotal REAL NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id)
);

CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_order_items_product ON order_items(product_id);

-- =============================================
-- CONTAS FINANCEIRAS
-- =============================================
CREATE TABLE IF NOT EXISTS accounts (
  id TEXT PRIMARY KEY NOT NULL,
  name TEXT NOT NULL,
  type TEXT NOT NULL,                            -- cash | bank | multicaixa | digital | other
  initial_balance REAL NOT NULL DEFAULT 0,
  current_balance REAL NOT NULL DEFAULT 0,
  is_active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL
);

-- =============================================
-- CATEGORIAS FINANCEIRAS
-- =============================================
-- (já criada acima com type = income | expense)

-- =============================================
-- TRANSAÇÕES / MOVIMENTOS
-- =============================================
CREATE TABLE IF NOT EXISTS transactions (
  id TEXT PRIMARY KEY NOT NULL,
  type TEXT NOT NULL,                            -- income | expense | transfer
  description TEXT NOT NULL,
  amount REAL NOT NULL,
  category_id TEXT,
  account_id TEXT NOT NULL,                      -- conta de origem/destino
  related_account_id TEXT,                       -- só para transferências
  order_id TEXT,                                 -- se veio de uma encomenda
  date TEXT NOT NULL,
  notes TEXT,
  created_at TEXT NOT NULL,
  FOREIGN KEY (category_id) REFERENCES categories(id),
  FOREIGN KEY (account_id) REFERENCES accounts(id),
  FOREIGN KEY (order_id) REFERENCES orders(id)
);

CREATE INDEX IF NOT EXISTS idx_transactions_date ON transactions(date);
CREATE INDEX IF NOT EXISTS idx_transactions_type ON transactions(type);
CREATE INDEX IF NOT EXISTS idx_transactions_account ON transactions(account_id);

-- =============================================
-- PAGAMENTOS DE ENCOMENDAS
-- =============================================
CREATE TABLE IF NOT EXISTS payments (
  id TEXT PRIMARY KEY NOT NULL,
  order_id TEXT NOT NULL,
  amount REAL NOT NULL,
  account_id TEXT NOT NULL,
  method TEXT,                                   -- cash | transfer | multicaixa | other
  paid_at TEXT NOT NULL,
  notes TEXT,
  created_at TEXT NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id),
  FOREIGN KEY (account_id) REFERENCES accounts(id)
);

-- =============================================
-- HISTÓRICO DE ALTERAÇÕES DE PRODUTO (preço/custo)
-- =============================================
CREATE TABLE IF NOT EXISTS product_price_history (
  id TEXT PRIMARY KEY NOT NULL,
  product_id TEXT NOT NULL,
  old_sale_price REAL,
  new_sale_price REAL,
  old_cost_price REAL,
  new_cost_price REAL,
  changed_at TEXT NOT NULL,
  FOREIGN KEY (product_id) REFERENCES products(id)
);

-- =============================================
-- CONFIGURAÇÕES + SYNC
-- =============================================
CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY NOT NULL,
  value TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sync_history (
  id TEXT PRIMARY KEY NOT NULL,
  type TEXT NOT NULL,                            -- backup | restore
  drive_file_id TEXT,
  status TEXT NOT NULL,                          -- success | failed
  records_count INTEGER,
  created_at TEXT NOT NULL,
  notes TEXT
);
`;
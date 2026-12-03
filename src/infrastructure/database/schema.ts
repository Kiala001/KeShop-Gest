export const SCHEMA_VERSION = 1;

export const CREATE_TABLES_SQL = `
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS categories (
  id TEXT PRIMARY KEY NOT NULL,
  name TEXT NOT NULL UNIQUE,
  type TEXT NOT NULL,
  icon TEXT,
  color TEXT,
  is_active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY NOT NULL,
  qr_code TEXT UNIQUE,
  name TEXT NOT NULL,
  sale_price REAL NOT NULL,
  cost_price REAL NOT NULL,
  category_id TEXT,
  description TEXT,
  photo_uri TEXT,
  status TEXT NOT NULL DEFAULT 'active',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  FOREIGN KEY (category_id) REFERENCES categories(id)
);

CREATE INDEX IF NOT EXISTS idx_products_name ON products(name);
CREATE INDEX IF NOT EXISTS idx_products_status ON products(status);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);

CREATE TABLE IF NOT EXISTS customers (
  id TEXT PRIMARY KEY NOT NULL,
  name TEXT,
  phone TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY NOT NULL,
  customer_id TEXT,
  customer_name TEXT,
  customer_phone TEXT NOT NULL,
  province TEXT,
  municipality TEXT NOT NULL,
  address TEXT NOT NULL,
  neighborhood TEXT,
  location_reference TEXT,
  delivery_date TEXT NOT NULL,
  delivery_time TEXT,
  delivery_fee REAL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'pending',
  payment_status TEXT NOT NULL DEFAULT 'unpaid',
  notes TEXT,
  total_amount REAL NOT NULL DEFAULT 0,
  paid_amount REAL NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  FOREIGN KEY (customer_id) REFERENCES customers(id)
);

CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_delivery_date ON orders(delivery_date);

CREATE TABLE IF NOT EXISTS order_items (
  id TEXT PRIMARY KEY NOT NULL,
  order_id TEXT NOT NULL,
  product_id TEXT NOT NULL,
  product_name TEXT NOT NULL,
  unit_sale_price REAL NOT NULL,
  unit_cost_price REAL NOT NULL,
  quantity INTEGER NOT NULL,
  subtotal REAL NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id)
);

CREATE TABLE IF NOT EXISTS accounts (
  id TEXT PRIMARY KEY NOT NULL,
  name TEXT NOT NULL,
  type TEXT NOT NULL,
  initial_balance REAL NOT NULL DEFAULT 0,
  current_balance REAL NOT NULL DEFAULT 0,
  is_active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS transactions (
  id TEXT PRIMARY KEY NOT NULL,
  type TEXT NOT NULL,
  description TEXT NOT NULL,
  amount REAL NOT NULL,
  category_id TEXT,
  account_id TEXT NOT NULL,
  related_account_id TEXT,
  order_id TEXT,
  date TEXT NOT NULL,
  notes TEXT,
  created_at TEXT NOT NULL,
  FOREIGN KEY (category_id) REFERENCES categories(id),
  FOREIGN KEY (account_id) REFERENCES accounts(id)
);

CREATE TABLE IF NOT EXISTS payments (
  id TEXT PRIMARY KEY NOT NULL,
  order_id TEXT NOT NULL,
  amount REAL NOT NULL,
  account_id TEXT NOT NULL,
  method TEXT,
  paid_at TEXT NOT NULL,
  notes TEXT,
  created_at TEXT NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id),
  FOREIGN KEY (account_id) REFERENCES accounts(id)
);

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

CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY NOT NULL,
  value TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sync_history (
  id TEXT PRIMARY KEY NOT NULL,
  type TEXT NOT NULL,
  drive_file_id TEXT,
  status TEXT NOT NULL,
  records_count INTEGER,
  created_at TEXT NOT NULL,
  notes TEXT
);
`;

export const SEED_CATEGORIES_SQL = `
INSERT OR IGNORE INTO categories (id, name, type, icon, color, is_active, created_at) VALUES
('cat_perfumes', 'Perfumes', 'product', 'perfume', '#8B5CF6', 1, datetime('now')),
('cat_sapatos', 'Sapatos', 'product', 'shoe', '#3B82F6', 1, datetime('now')),
('cat_gamer', 'Gamer', 'product', 'gamepad', '#10B981', 1, datetime('now')),
('cat_outros', 'Outros', 'product', 'box', '#6B7280', 1, datetime('now'));
`;
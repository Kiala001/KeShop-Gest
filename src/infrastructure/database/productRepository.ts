import * as SQLite from 'expo-sqlite';
import { Product, CreateProductDTO, UpdateProductDTO } from '../../domain/entities/Product';

let db: SQLite.SQLiteDatabase | null = null;

export async function getDatabase() {
  if (!db) {
    db = await SQLite.openDatabaseAsync('keshopii.db');
  }
  return db;
}

import { CREATE_TABLES_SQL, SEED_CATEGORIES_SQL } from './schema';

export async function initDatabase() {
  const database = await getDatabase();

  await database.execAsync(CREATE_TABLES_SQL);

  await database.execAsync(SEED_CATEGORIES_SQL);

  console.log('✅ Base de dados inicializada com sucesso');
}

export const productRepository = {
  async getAll(filters?: { search?: string; categoryId?: string; status?: string }): Promise<Product[]> {
    const database = await getDatabase();
    let query = `
      SELECT p.*, c.name as category_name
      FROM products p
      LEFT JOIN categories c ON c.id = p.category_id
      WHERE 1=1
    `;
    const params: any[] = [];

    if (filters?.status) {
      query += ` AND p.status = ?`;
      params.push(filters.status);
    } else {
      query += ` AND p.status = 'active'`;
    }

    if (filters?.categoryId && filters.categoryId !== 'all') {
      query += ` AND p.category_id = ?`;
      params.push(filters.categoryId);
    }

    if (filters?.search) {
      query += ` AND (p.name LIKE ? OR p.id LIKE ?)`;
      const term = `%${filters.search}%`;
      params.push(term, term);
    }

    query += ` ORDER BY p.created_at DESC`;

    const rows = await database.getAllAsync<any>(query, params);
    return rows.map(mapRowToProduct);
  },

  async getById(id: string): Promise<Product | null> {
    const database = await getDatabase();
    const row = await database.getFirstAsync<any>(
      `SELECT p.*, c.name as category_name
       FROM products p
       LEFT JOIN categories c ON c.id = p.category_id
       WHERE p.id = ?`,
      [id]
    );
    return row ? mapRowToProduct(row) : null;
  },

  async create(data: CreateProductDTO): Promise<Product> {
    const database = await getDatabase();
    const now = new Date().toISOString();

    await database.runAsync(
      `INSERT INTO products 
        (id, qr_code, name, sale_price, cost_price, category_id, description, photo_uri, status, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'active', ?, ?)`,
      [
        data.id,
        data.qrCode ?? null,
        data.name,
        data.salePrice,
        data.costPrice,
        data.categoryId ?? null,
        data.description ?? null,
        data.photoUri ?? null,
        now,
        now,
      ]
    );

    return (await this.getById(data.id))!;
  },

  async update(id: string, data: UpdateProductDTO): Promise<Product> {
    const database = await getDatabase();
    const now = new Date().toISOString();

    // Se o preço ou custo mudou, regista histórico
    const current = await this.getById(id);
    if (current && (data.salePrice !== undefined || data.costPrice !== undefined)) {
      await database.runAsync(
        `INSERT INTO product_price_history 
          (id, product_id, old_sale_price, new_sale_price, old_cost_price, new_cost_price, changed_at)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          `ph_${Date.now()}`,
          id,
          current.salePrice,
          data.salePrice ?? current.salePrice,
          current.costPrice,
          data.costPrice ?? current.costPrice,
          now,
        ]
      );
    }

    const fields: string[] = [];
    const values: any[] = [];

    if (data.name !== undefined) { fields.push('name = ?'); values.push(data.name); }
    if (data.salePrice !== undefined) { fields.push('sale_price = ?'); values.push(data.salePrice); }
    if (data.costPrice !== undefined) { fields.push('cost_price = ?'); values.push(data.costPrice); }
    if (data.categoryId !== undefined) { fields.push('category_id = ?'); values.push(data.categoryId); }
    if (data.description !== undefined) { fields.push('description = ?'); values.push(data.description); }
    if (data.photoUri !== undefined) { fields.push('photo_uri = ?'); values.push(data.photoUri); }
    if (data.status !== undefined) { fields.push('status = ?'); values.push(data.status); }

    fields.push('updated_at = ?');
    values.push(now);
    values.push(id);

    await database.runAsync(
      `UPDATE products SET ${fields.join(', ')} WHERE id = ?`,
      values
    );

    return (await this.getById(id))!;
  },

  async deactivate(id: string): Promise<void> {
    await this.update(id, { status: 'inactive' });
  },

  async getNextId(): Promise<string> {
    const database = await getDatabase();
    const result = await database.getFirstAsync<{ max_id: string }>(
      `SELECT id as max_id FROM products ORDER BY id DESC LIMIT 1`
    );

    if (!result?.max_id) return 'KES-000001';

    const number = parseInt(result.max_id.replace('KES-', ''), 10);
    const next = number + 1;
    return `KES-${String(next).padStart(6, '0')}`;
  },

  async isQrCodeTaken(qrCode: string): Promise<boolean> {
    const database = await getDatabase();
    const row = await database.getFirstAsync(
      `SELECT id FROM products WHERE qr_code = ?`,
      [qrCode]
    );
    return !!row;
  },
};

function mapRowToProduct(row: any): Product {
  return {
    id: row.id,
    qrCode: row.qr_code,
    name: row.name,
    salePrice: row.sale_price,
    costPrice: row.cost_price,
    categoryId: row.category_id,
    categoryName: row.category_name,
    description: row.description,
    photoUri: row.photo_uri,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}
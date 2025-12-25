import { pool } from "@/db/pool";

export interface Product {
  id: number;
  name: string;
  slug: string;
  price_cents: number;
  currency: string;
  image_url: string | null;
  description: string | null;
  stock: number;
  is_active: boolean;
  created_at: string;
}

export async function listActiveProducts(): Promise<Product[]> {
  const result = await pool.query<Product>(
    `SELECT id, name, slug, price_cents, currency, image_url, description, stock, is_active, created_at
     FROM products
     WHERE is_active = true
     ORDER BY created_at DESC`
  );
  return result.rows;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const result = await pool.query<Product>(
    `SELECT id, name, slug, price_cents, currency, image_url, description, stock, is_active, created_at
     FROM products
     WHERE slug = $1 AND is_active = true
     LIMIT 1`,
    [slug]
  );
  return result.rows[0] ?? null;
}

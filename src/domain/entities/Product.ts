export type ProductStatus = 'active' | 'inactive';

export interface Product {
  id: string;                    // KES-000001
  qrCode: string | null;
  name: string;
  salePrice: number;
  costPrice: number;
  categoryId: string | null;
  categoryName?: string;         // join
  description: string | null;
  photoUri: string | null;
  status: ProductStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProductDTO {
  id: string;
  qrCode?: string | null;
  name: string;
  salePrice: number;
  costPrice: number;
  categoryId?: string | null;
  description?: string | null;
  photoUri?: string | null;
}

export interface UpdateProductDTO {
  name?: string;
  salePrice?: number;
  costPrice?: number;
  categoryId?: string | null;
  description?: string | null;
  photoUri?: string | null;
  status?: ProductStatus;
}
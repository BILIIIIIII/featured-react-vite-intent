export interface Product {
  id: string;
  name: string;
  description?: string;
  category: string;
  price: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductQueryParams {
  limit?: number;
  offset?: number;
  category?: string;
  filter?: string;
  sort?: "asc" | "desc";
}

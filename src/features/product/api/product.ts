import { api } from "@/shared/lib/api";
import { type Product, type ProductQueryParams } from "../types/product";
import { type ApiResponse } from "../types/apiResponse";

export async function getProducts(params: ProductQueryParams) {
  return await api.get<ApiResponse<Product[]>>("/products", {
    params: params as Record<string, string>,
  });
}

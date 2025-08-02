import { getProducts } from "../api/product";
import { useQuery } from "@tanstack/react-query";
import { type ApiResponse } from "../types/apiResponse";
import type { Product, ProductQueryParams } from "../types/product";

const useProducts = (params: ProductQueryParams) => {
  const { data, isError, error, isPending } = useQuery<ApiResponse<Product[]>>({
    queryKey: ["products", params],
    queryFn: () => getProducts(params),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    refetchOnWindowFocus: false,
  });

  const products = data?.data ?? [];
  const meta = data?.meta;

  return { products, meta, isError, error, isPending };
};

export default useProducts;

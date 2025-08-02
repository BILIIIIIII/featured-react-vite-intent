export interface Meta {
  total: number;
  limit: number;
  offset: number;
  has_next: boolean;
  has_prev: boolean;
}

export interface ApiResponse<T> {
  status: "success" | "error";
  data: T | null;
  meta?: Meta;
  error?: { message: string } | null;
}

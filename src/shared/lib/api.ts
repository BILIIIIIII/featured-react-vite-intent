import { ApiClient } from "./apiClient";

const API_URL = import.meta.env.VITE_PUBLIC_API_URL;

if (!API_URL) {
  throw new Error(
    "Missing VITE_PUBLIC_API_URL environment variable. Please set it in your .env.local file."
  );
}

export const api = new ApiClient(API_URL, {});

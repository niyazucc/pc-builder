// src/api/shopee.ts
import axios from "axios";
import type { ShopeeProduct } from "../types";
import type { ProductWithSpecs } from "../types/product";

const BACKEND_URL = "http://localhost:3001/api/products";

export const fetchProductsByCategory = async (
  category: string
): Promise<ProductWithSpecs[]> => {
  const res = await fetch(
    `${BACKEND_URL}?category=${encodeURIComponent(category)}`
  );
  if (!res.ok) throw new Error("Failed to fetch");
  return res.json();
};

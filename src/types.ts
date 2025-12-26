// src/types.ts
export interface ShopeeProduct {
  id: string;
  name: string;
  price: string;
  priceMax: string | null;
  image: string;
  link: string;
  rating?: number;
  sold?: number;
}

export interface Build {
  [category: string]: ShopeeProduct | undefined;
}
export interface ProductWithSpecs {
  id: number;
  name: string;
  brand: string;
  price: string;          // string from Decimal in Prisma
  link: string;
  imageUrl: string | null;
  rating: number | null;
  category: { description: string };
  specs: any;             // You can refine this later (e.g., Cpu | Gpu | etc.)
}

// Build now uses the new type
export type Build = {
  [category: string]: ProductWithSpecs | undefined;
};
export type Size = "S" | "M" | "L" | "XL" | "XXL";

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  currency: string;
  images: string[];
  sizes: Size[];
  category: string;
  tags: string[];
  isFeatured: boolean;
  isNew: boolean;
  inStock: boolean;
  createdAt: string;
}

export interface CartItem {
  product: Product;
  size: Size;
  quantity: number;
}

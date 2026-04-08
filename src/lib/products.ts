import productsData from "@/data/products.json";
import { Product } from "@/types";

const products = productsData.products as Product[];

export function getAllProducts(): Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.isFeatured);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}

export function getProductsByTag(tag: string): Product[] {
  return products.filter((p) => p.tags.includes(tag));
}

export function getAllCategories(): string[] {
  return Array.from(new Set(products.map((p) => p.category)));
}

export function getAllTags(): string[] {
  return Array.from(new Set(products.flatMap((p) => p.tags)));
}

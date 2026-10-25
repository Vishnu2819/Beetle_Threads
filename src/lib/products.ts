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

// Same category first, then anything sharing a tag.
export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const score = (p: Product) =>
    (p.category === product.category ? 2 : 0) +
    p.tags.filter((t) => product.tags.includes(t)).length;
  return products
    .filter((p) => p.id !== product.id)
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit);
}

import { Product } from "@/types";
import { isConfigured, getStoreProducts, getStoreProduct } from "./printful/client";
import { mapPrintfulToProduct, getVariantMap as getVariantMapFromCache } from "./printful/mapper";
import productsData from "@/data/products.json";

const staticProducts = productsData.products as Product[];

export async function getAllProducts(): Promise<Product[]> {
  if (!isConfigured()) return staticProducts;

  try {
    const storeProducts = await getStoreProducts();
    const products = await Promise.all(
      storeProducts.map(async (sp) => {
        const detail = await getStoreProduct(sp.id);
        return mapPrintfulToProduct(detail);
      })
    );
    return products;
  } catch (error) {
    console.error("Failed to fetch from Printful, using static data:", error);
    return staticProducts;
  }
}

export async function getProductBySlug(
  slug: string
): Promise<Product | undefined> {
  const all = await getAllProducts();
  return all.find((p) => p.slug === slug);
}

export async function getFeaturedProducts(): Promise<Product[]> {
  const all = await getAllProducts();
  return all.filter((p) => p.isFeatured);
}

export async function getProductsByCategory(
  category: string
): Promise<Product[]> {
  const all = await getAllProducts();
  return all.filter((p) => p.category === category);
}

export async function getProductsByTag(tag: string): Promise<Product[]> {
  const all = await getAllProducts();
  return all.filter((p) => p.tags.includes(tag));
}

export async function getAllCategories(): Promise<string[]> {
  const all = await getAllProducts();
  return Array.from(new Set(all.map((p) => p.category)));
}

export async function getAllTags(): Promise<string[]> {
  const all = await getAllProducts();
  return Array.from(new Set(all.flatMap((p) => p.tags)));
}

export function getVariantMap(
  slug: string
): Record<string, number> | undefined {
  return getVariantMapFromCache(slug);
}

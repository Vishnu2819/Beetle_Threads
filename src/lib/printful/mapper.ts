import { Product, Size } from "@/types";
import { PrintfulStoreProductDetail, PrintfulSyncVariant } from "./types";
import productMeta from "@/data/product-meta.json";

const VALID_SIZES: Size[] = ["S", "M", "L", "XL", "XXL"];

// Module-level cache: product slug → { size → sync_variant_id }
const variantMapCache = new Map<string, Record<string, number>>();

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function extractSize(variantName: string): Size | null {
  // Printful variant names typically end with "- Size" or "/ Size"
  // e.g., "Beetle Rise Tee - Black / XL" or "Beetle Rise Tee - XL"
  const parts = variantName.split(/[\/-]/).map((s) => s.trim());

  for (let i = parts.length - 1; i >= 0; i--) {
    const upper = parts[i].toUpperCase();
    if (VALID_SIZES.includes(upper as Size)) {
      return upper as Size;
    }
  }

  return null;
}

function parsePriceToCents(priceStr: string): number {
  return Math.round(parseFloat(priceStr) * 100);
}

function getPreviewImages(variants: PrintfulSyncVariant[]): string[] {
  const seen = new Set<string>();
  const images: string[] = [];

  for (const variant of variants) {
    for (const file of variant.files) {
      if (file.type === "preview" && file.preview_url && !seen.has(file.preview_url)) {
        seen.add(file.preview_url);
        images.push(file.preview_url);
      }
    }
  }

  // Fallback to product images if no previews
  if (images.length === 0) {
    for (const variant of variants) {
      if (variant.product.image && !seen.has(variant.product.image)) {
        seen.add(variant.product.image);
        images.push(variant.product.image);
      }
    }
  }

  return images;
}

interface ProductMeta {
  [printfulId: string]: {
    category?: string;
    tags?: string[];
    isFeatured?: boolean;
    isNew?: boolean;
    tagline?: string;
  };
}

const meta = productMeta as ProductMeta;

export function mapPrintfulToProduct(
  detail: PrintfulStoreProductDetail
): Product {
  const { sync_product, sync_variants } = detail;
  const slug = slugify(sync_product.name);
  const productId = sync_product.id.toString();

  // Extract sizes and build variant map
  const sizes: Size[] = [];
  const variantMap: Record<string, number> = {};

  for (const variant of sync_variants) {
    if (variant.is_ignored) continue;

    const size = extractSize(variant.name);
    if (size && !sizes.includes(size)) {
      sizes.push(size);
    }
    if (size) {
      variantMap[size] = variant.id;
    }
  }

  // Sort sizes in standard order
  sizes.sort(
    (a, b) => VALID_SIZES.indexOf(a) - VALID_SIZES.indexOf(b)
  );

  // Cache the variant map
  variantMapCache.set(slug, variantMap);

  // Get price from first non-ignored variant
  const firstVariant = sync_variants.find((v) => !v.is_ignored);
  const price = firstVariant
    ? parsePriceToCents(firstVariant.retail_price)
    : 0;
  const currency = firstVariant?.currency || "USD";

  // Get images
  const images = getPreviewImages(sync_variants);
  if (images.length === 0 && sync_product.thumbnail_url) {
    images.push(sync_product.thumbnail_url);
  }

  // Get metadata overlay
  const productMeta = meta[productId] || {};

  return {
    id: productId,
    slug,
    name: sync_product.name,
    tagline: productMeta.tagline || "",
    description: "", // Printful doesn't have a description in sync products
    price,
    currency,
    images,
    sizes,
    category: productMeta.category || "uncategorized",
    tags: productMeta.tags || [],
    isFeatured: productMeta.isFeatured || false,
    isNew: productMeta.isNew || false,
    inStock: sync_variants.some((v) => !v.is_ignored),
    createdAt: new Date().toISOString().split("T")[0],
  };
}

export function getVariantMap(
  slug: string
): Record<string, number> | undefined {
  return variantMapCache.get(slug);
}

export function getVariantId(
  slug: string,
  size: Size
): number | undefined {
  const map = variantMapCache.get(slug);
  return map?.[size];
}

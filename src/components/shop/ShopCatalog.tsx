"use client";

import { useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Product } from "@/types";
import FilterBar from "./FilterBar";
import ProductGrid from "./ProductGrid";

interface ShopCatalogProps {
  products: Product[];
  categories: string[];
  tags: string[];
}

const SORTS = {
  featured: "Featured",
  newest: "Newest",
  "price-asc": "Price: Low to High",
  "price-desc": "Price: High to Low",
} as const;
type SortKey = keyof typeof SORTS;

export default function ShopCatalog({ products, categories, tags }: ShopCatalogProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const category = searchParams.get("category") || "";
  const tag = searchParams.get("tag") || "";
  const sort = (searchParams.get("sort") as SortKey) || "featured";

  const visible = useMemo(() => {
    let list = products;
    if (category) list = list.filter((p) => p.category === category);
    if (tag) list = list.filter((p) => p.tags.includes(tag));
    const sorted = [...list];
    switch (sort) {
      case "newest":
        sorted.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
        break;
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      default:
        sorted.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
    }
    return sorted;
  }, [products, category, tag, sort]);

  function setSort(value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "featured") params.delete("sort");
    else params.set("sort", value);
    const qs = params.toString();
    router.push(qs ? `/shop?${qs}` : "/shop", { scroll: false });
  }

  return (
    <>
      <FilterBar categories={categories} tags={tags} />
      <div className="mt-6 flex items-center justify-between gap-4">
        <p className="text-text-secondary text-sm">
          {visible.length} {visible.length === 1 ? "product" : "products"}
        </p>
        <label className="flex items-center gap-2 text-sm text-text-secondary">
          <span className="uppercase tracking-wider">Sort</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="bg-bg-elevated text-text-primary border border-border rounded px-3 py-2 focus:outline-none focus:border-accent"
          >
            {Object.entries(SORTS).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="mt-8">
        <ProductGrid products={visible} />
      </div>
    </>
  );
}

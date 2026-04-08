import { Suspense } from "react";
import { Metadata } from "next";
import { getAllProducts, getAllCategories, getAllTags } from "@/lib/products";
import FilterBar from "@/components/shop/FilterBar";
import ProductGrid from "@/components/shop/ProductGrid";

export const metadata: Metadata = {
  title: "Shop | Beetle Threads",
  description: "Browse our full collection of oversized streetwear.",
};

interface ShopPageProps {
  searchParams: { category?: string; tag?: string };
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const [allProducts, categories, tags] = await Promise.all([
    getAllProducts(),
    getAllCategories(),
    getAllTags(),
  ]);

  let filtered = allProducts;

  if (searchParams.category) {
    filtered = filtered.filter((p) => p.category === searchParams.category);
  }
  if (searchParams.tag) {
    filtered = filtered.filter((p) => p.tags.includes(searchParams.tag!));
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <h1 className="font-display text-display-lg uppercase mb-8">Shop</h1>
      <Suspense>
        <FilterBar categories={categories} tags={tags} />
      </Suspense>
      <div className="mt-8">
        <ProductGrid products={filtered} />
      </div>
    </div>
  );
}

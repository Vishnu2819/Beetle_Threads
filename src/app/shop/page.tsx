import { Suspense } from "react";
import { Metadata } from "next";
import { getAllProducts, getAllCategories, getAllTags } from "@/lib/products";
import ShopCatalog from "@/components/shop/ShopCatalog";
import ProductGrid from "@/components/shop/ProductGrid";

export const metadata: Metadata = {
  title: "Shop | Beetle Threads",
  description: "Browse our full collection of oversized streetwear.",
};

// Filtering happens client-side from the URL so the page can be statically exported.
export default function ShopPage() {
  const products = getAllProducts();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <h1 className="font-display text-display-lg uppercase mb-8">Shop</h1>
      <Suspense fallback={<ProductGrid products={products} />}>
        <ShopCatalog
          products={products}
          categories={getAllCategories()}
          tags={getAllTags()}
        />
      </Suspense>
    </div>
  );
}

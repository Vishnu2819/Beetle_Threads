import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getAllProducts, getProductBySlug, getRelatedProducts } from "@/lib/products";
import ProductDetails from "@/components/product/ProductDetails";
import ProductCard from "@/components/shop/ProductCard";

interface ProductPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: ProductPageProps): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) return { title: "Product Not Found" };

  return {
    title: `${product.name} | Beetle Threads`,
    description: product.description,
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <ProductDetails product={product} />

      <section className="mt-20">
        <h2 className="font-display text-2xl uppercase tracking-wider mb-6">
          You may also like
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          {getRelatedProducts(product).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}

import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getAllProducts, getProductBySlug, getVariantMap } from "@/lib/products";
import ProductDetails from "@/components/product/ProductDetails";

interface ProductPageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  const products = await getAllProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const product = await getProductBySlug(params.slug);
  if (!product) return { title: "Product Not Found" };

  return {
    title: `${product.name} | Beetle Threads`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  const variantMap = getVariantMap(params.slug);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <ProductDetails product={product} variantMap={variantMap} />
    </div>
  );
}

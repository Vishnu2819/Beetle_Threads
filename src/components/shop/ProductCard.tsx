import Link from "next/link";
import Image from "next/image";
import { Product } from "@/types";
import { asset, formatPrice } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/product/${product.slug}`} className="group block">
      <div className="relative aspect-[3/4] bg-bg-secondary rounded-lg overflow-hidden">
        <Image
          src={asset(product.images[0])}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {product.isNew && (
            <span className="bg-accent text-bg-primary text-xs font-bold px-2 py-1 rounded uppercase">
              New
            </span>
          )}
          {product.tags.includes("limited-edition") && (
            <span className="bg-text-primary text-bg-primary text-xs font-bold px-2 py-1 rounded uppercase">
              Limited
            </span>
          )}
        </div>
      </div>

      <div className="mt-3 space-y-1">
        <h3 className="font-medium text-sm sm:text-base group-hover:text-accent transition-colors">
          {product.name}
        </h3>
        <p className="text-text-secondary text-sm">{formatPrice(product.price)}</p>
      </div>
    </Link>
  );
}

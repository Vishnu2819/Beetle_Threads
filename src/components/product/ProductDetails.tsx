"use client";

import { useState } from "react";
import { Product, Size } from "@/types";
import { formatPrice } from "@/lib/utils";
import ImageGallery from "./ImageGallery";
import SizeSelector from "./SizeSelector";
import AddToCartButton from "./AddToCartButton";

interface ProductDetailsProps {
  product: Product;
}

export default function ProductDetails({ product }: ProductDetailsProps) {
  const [selectedSize, setSelectedSize] = useState<Size | null>(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
      <ImageGallery images={product.images} productName={product.name} />

      <div className="space-y-6">
        <div>
          <h1 className="font-display text-display-lg uppercase">
            {product.name}
          </h1>
          <p className="text-text-secondary text-lg mt-1">{product.tagline}</p>
          <p className="font-display text-2xl mt-4">
            {formatPrice(product.price)}
          </p>
        </div>

        <SizeSelector
          sizes={product.sizes}
          selected={selectedSize}
          onSelect={setSelectedSize}
        />

        <AddToCartButton product={product} selectedSize={selectedSize} />

        <div className="pt-6 border-t border-border space-y-4">
          <p className="text-text-secondary leading-relaxed">
            {product.description}
          </p>
          <ul className="text-sm text-text-secondary space-y-1">
            <li>Free standard shipping on orders over $100</li>
            <li>30-day returns on unworn items</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

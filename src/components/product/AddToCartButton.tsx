"use client";

import { useState } from "react";
import { Product, Size } from "@/types";
import { useCartStore } from "@/store/cart-store";

interface AddToCartButtonProps {
  product: Product;
  selectedSize: Size | null;
  variantId?: number;
}

export default function AddToCartButton({
  product,
  selectedSize,
  variantId,
}: AddToCartButtonProps) {
  const addItem = useCartStore((s) => s.addItem);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    if (!selectedSize) return;
    addItem(product, selectedSize, 1, variantId);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <button
      onClick={handleAdd}
      disabled={!selectedSize}
      className={`w-full py-4 rounded font-display text-lg uppercase tracking-wider transition-all ${
        !selectedSize
          ? "bg-bg-elevated text-text-secondary cursor-not-allowed"
          : added
          ? "bg-green-500 text-white"
          : "bg-accent text-bg-primary hover:bg-accent/90"
      }`}
    >
      {!selectedSize
        ? "Select a Size"
        : added
        ? "Added to Cart!"
        : "Add to Cart"}
    </button>
  );
}

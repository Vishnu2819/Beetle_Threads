"use client";

import Image from "next/image";
import { CartItem as CartItemType } from "@/types";
import { asset, formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const removeItem = useCartStore((s) => s.removeItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);

  return (
    <div className="flex gap-4 sm:gap-6 py-6 border-b border-border">
      <div className="relative w-24 h-32 sm:w-32 sm:h-40 flex-shrink-0 bg-bg-secondary rounded-lg overflow-hidden">
        <Image
          src={asset(item.product.images[0])}
          alt={item.product.name}
          fill
          className="object-cover"
          sizes="128px"
        />
      </div>

      <div className="flex-1 flex flex-col justify-between min-w-0">
        <div>
          <h3 className="font-medium text-base sm:text-lg truncate">
            {item.product.name}
          </h3>
          <p className="text-text-secondary text-sm mt-1">Size: {item.size}</p>
          <p className="text-text-secondary text-sm">
            {formatPrice(item.product.price)} each
          </p>
        </div>

        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() =>
                updateQuantity(item.product.id, item.size, item.quantity - 1)
              }
              className="w-8 h-8 flex items-center justify-center bg-bg-elevated rounded text-sm hover:bg-bg-elevated/80 transition-colors"
            >
              -
            </button>
            <span className="w-8 text-center">{item.quantity}</span>
            <button
              onClick={() =>
                updateQuantity(item.product.id, item.size, item.quantity + 1)
              }
              className="w-8 h-8 flex items-center justify-center bg-bg-elevated rounded text-sm hover:bg-bg-elevated/80 transition-colors"
            >
              +
            </button>
          </div>

          <div className="flex items-center gap-4">
            <p className="font-medium">
              {formatPrice(item.product.price * item.quantity)}
            </p>
            <button
              onClick={() => removeItem(item.product.id, item.size)}
              className="text-text-secondary hover:text-red-400 transition-colors"
              aria-label="Remove item"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

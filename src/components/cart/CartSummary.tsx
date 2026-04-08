"use client";

import { useCartStore } from "@/store/cart-store";
import { formatPrice } from "@/lib/utils";

export default function CartSummary() {
  const totalPrice = useCartStore((s) => s.totalPrice());
  const totalItems = useCartStore((s) => s.totalItems());

  return (
    <div className="bg-bg-secondary rounded-lg p-6 space-y-4">
      <h2 className="font-display text-xl uppercase tracking-wider">
        Order Summary
      </h2>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-text-secondary">
            Items ({totalItems})
          </span>
          <span>{formatPrice(totalPrice)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-text-secondary">Shipping</span>
          <span className="text-text-secondary">Calculated at checkout</span>
        </div>
      </div>

      <div className="border-t border-border pt-4 flex justify-between items-center">
        <span className="font-display text-lg uppercase">Total</span>
        <span className="font-display text-xl">{formatPrice(totalPrice)}</span>
      </div>

      <button
        disabled
        className="w-full py-4 rounded font-display text-lg uppercase tracking-wider bg-bg-elevated text-text-secondary cursor-not-allowed"
      >
        Checkout Coming Soon
      </button>
    </div>
  );
}

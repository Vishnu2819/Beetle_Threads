"use client";

import Link from "next/link";
import { useCartStore } from "@/store/cart-store";
import {
  formatPrice,
  shippingFor,
  FREE_SHIPPING_THRESHOLD,
} from "@/lib/utils";

export default function CartSummary() {
  const totalPrice = useCartStore((s) => s.totalPrice());
  const totalItems = useCartStore((s) => s.totalItems());
  const shipping = shippingFor(totalPrice);
  const toFreeShipping = FREE_SHIPPING_THRESHOLD - totalPrice;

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
          <span className="text-text-secondary">Standard shipping</span>
          <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-text-secondary">Tax</span>
          <span className="text-text-secondary">Calculated at checkout</span>
        </div>
      </div>

      {toFreeShipping > 0 && (
        <p className="text-xs text-text-secondary">
          Add <span className="text-accent">{formatPrice(toFreeShipping)}</span>{" "}
          more for free shipping.
        </p>
      )}

      <div className="border-t border-border pt-4 flex justify-between items-center">
        <span className="font-display text-lg uppercase">Estimated total</span>
        <span className="font-display text-xl">
          {formatPrice(totalPrice + shipping)}
        </span>
      </div>

      <Link
        href="/checkout"
        className="block w-full py-4 rounded font-display text-lg uppercase tracking-wider text-center bg-accent text-bg-primary hover:bg-accent/90 transition-colors"
      >
        Checkout
      </Link>
    </div>
  );
}

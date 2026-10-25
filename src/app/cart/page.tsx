"use client";

import Link from "next/link";
import { useCartStore } from "@/store/cart-store";
import CartItemComponent from "@/components/cart/CartItem";
import CartSummary from "@/components/cart/CartSummary";
import { useHydrated } from "@/lib/use-hydrated";

export default function CartPage() {
  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clearCart);
  const hydrated = useHydrated();

  if (!hydrated) {
    return <div className="max-w-7xl mx-auto px-4 py-24" />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-display-lg uppercase">Cart</h1>
        {items.length > 0 && (
          <button
            onClick={clearCart}
            className="text-text-secondary hover:text-red-400 text-sm uppercase tracking-wider transition-colors"
          >
            Clear All
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-text-secondary text-lg mb-6">
            Your cart is empty
          </p>
          <Link
            href="/shop"
            className="inline-block bg-accent text-bg-primary font-display uppercase tracking-wider px-6 py-3 rounded hover:bg-accent/90 transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            {items.map((item) => (
              <CartItemComponent
                key={`${item.product.id}-${item.size}`}
                item={item}
              />
            ))}
          </div>
          <div>
            <CartSummary />
          </div>
        </div>
      )}
    </div>
  );
}

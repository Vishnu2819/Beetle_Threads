"use client";

import { useState } from "react";
import { useCartStore } from "@/store/cart-store";
import { formatPrice } from "@/lib/utils";

export default function CartSummary() {
  const items = useCartStore((s) => s.items);
  const totalPrice = useCartStore((s) => s.totalPrice());
  const totalItems = useCartStore((s) => s.totalItems());
  const clearCart = useCartStore((s) => s.clearCart);
  const [checkoutState, setCheckoutState] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const hasPrintfulItems = items.some((item) => item.variantId);

  async function handleCheckout() {
    if (!hasPrintfulItems) return;

    setCheckoutState("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          recipient: {
            name: "Test Customer",
            address1: "123 Test St",
            city: "Los Angeles",
            state_code: "CA",
            country_code: "US",
            zip: "90001",
            email: "test@beetlethreads.com",
          },
          items: items
            .filter((item) => item.variantId)
            .map((item) => ({
              variantId: item.variantId,
              quantity: item.quantity,
            })),
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Checkout failed");
      }

      setCheckoutState("success");
      clearCart();
    } catch (error) {
      setCheckoutState("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Something went wrong"
      );
    }
  }

  if (checkoutState === "success") {
    return (
      <div className="bg-bg-secondary rounded-lg p-6 text-center space-y-4">
        <div className="text-accent text-4xl">&#10003;</div>
        <h2 className="font-display text-xl uppercase tracking-wider">
          Order Placed!
        </h2>
        <p className="text-text-secondary text-sm">
          Your order has been submitted for fulfillment.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-bg-secondary rounded-lg p-6 space-y-4">
      <h2 className="font-display text-xl uppercase tracking-wider">
        Order Summary
      </h2>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-text-secondary">Items ({totalItems})</span>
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

      {checkoutState === "error" && (
        <p className="text-red-400 text-sm">{errorMessage}</p>
      )}

      <button
        onClick={handleCheckout}
        disabled={!hasPrintfulItems || checkoutState === "loading"}
        className={`w-full py-4 rounded font-display text-lg uppercase tracking-wider transition-all ${
          !hasPrintfulItems
            ? "bg-bg-elevated text-text-secondary cursor-not-allowed"
            : checkoutState === "loading"
            ? "bg-accent/50 text-bg-primary cursor-wait"
            : "bg-accent text-bg-primary hover:bg-accent/90"
        }`}
      >
        {checkoutState === "loading"
          ? "Processing..."
          : hasPrintfulItems
          ? "Checkout"
          : "Checkout (Connect Printful)"}
      </button>

      {!hasPrintfulItems && (
        <p className="text-text-secondary text-xs text-center">
          Connect your Printful API key to enable checkout
        </p>
      )}
    </div>
  );
}

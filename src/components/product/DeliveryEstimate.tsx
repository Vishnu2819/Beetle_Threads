"use client";

import { useEffect, useState } from "react";
import { ShippingRate, DeliveryEstimate as DeliveryEstimateType } from "@/types";
import { calculateDeliveryEstimate } from "@/lib/utils";

interface DeliveryEstimateProps {
  variantId?: number;
}

export default function DeliveryEstimate({ variantId }: DeliveryEstimateProps) {
  const [estimate, setEstimate] = useState<DeliveryEstimateType | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!variantId) {
      setEstimate(null);
      return;
    }

    let cancelled = false;
    setLoading(true);

    async function fetchEstimate() {
      try {
        const res = await fetch("/api/shipping/rates", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            address: { country_code: "US" },
            items: [{ variantId, quantity: 1 }],
          }),
        });

        if (!res.ok) {
          setEstimate(null);
          return;
        }

        const data = await res.json();
        const rates: ShippingRate[] = data.rates;

        if (rates && rates.length > 0) {
          // Use the cheapest rate for the estimate
          const cheapest = rates.reduce((a, b) =>
            a.rate < b.rate ? a : b
          );
          if (!cancelled) {
            setEstimate(calculateDeliveryEstimate(cheapest));
          }
        }
      } catch {
        // Silently fail — delivery estimate is non-critical
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchEstimate();
    return () => {
      cancelled = true;
    };
  }, [variantId]);

  if (!variantId) {
    return (
      <p className="text-text-secondary text-sm">
        Shipping calculated at checkout
      </p>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center gap-2 text-text-secondary text-sm">
        <svg
          className="animate-spin w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
          />
        </svg>
        Calculating delivery...
      </div>
    );
  }

  if (!estimate) {
    return (
      <p className="text-text-secondary text-sm">
        Shipping calculated at checkout
      </p>
    );
  }

  return (
    <div className="flex items-center gap-2 text-text-secondary text-sm">
      <svg
        className="w-4 h-4 flex-shrink-0"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"
        />
      </svg>
      {estimate.displayText}
    </div>
  );
}

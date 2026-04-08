import { ShippingRate, DeliveryEstimate } from "@/types";

export function formatPrice(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);
}

function addBusinessDays(date: Date, days: number): Date {
  const result = new Date(date);
  let added = 0;
  while (added < days) {
    result.setDate(result.getDate() + 1);
    const day = result.getDay();
    if (day !== 0 && day !== 6) {
      added++;
    }
  }
  return result;
}

function formatDateShort(date: Date): string {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export function calculateDeliveryEstimate(
  shippingRate: ShippingRate,
  productionMinDays = 2,
  productionMaxDays = 5
): DeliveryEstimate {
  const today = new Date();
  const minDays = productionMinDays + shippingRate.minDeliveryDays;
  const maxDays = productionMaxDays + shippingRate.maxDeliveryDays;

  const minDate = addBusinessDays(today, minDays);
  const maxDate = addBusinessDays(today, maxDays);

  const minStr = formatDateShort(minDate);
  const maxStr = formatDateShort(maxDate);

  const displayText =
    minDate.getMonth() === maxDate.getMonth()
      ? `Estimated delivery: ${minDate.toLocaleDateString("en-US", { month: "short" })} ${minDate.getDate()}\u2013${maxDate.getDate()}`
      : `Estimated delivery: ${minStr}\u2013${maxStr}`;

  return {
    minDate: minDate.toISOString().split("T")[0],
    maxDate: maxDate.toISOString().split("T")[0],
    displayText,
  };
}

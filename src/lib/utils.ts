export function formatPrice(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);
}

// next/image doesn't prefix basePath onto string srcs, so public assets go through here.
export function asset(path: string): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;
}

export const FREE_SHIPPING_THRESHOLD = 10000;
export const STANDARD_SHIPPING = 800;
export const EXPRESS_SHIPPING = 1800;
export const TAX_RATE = 0.08;

export function shippingFor(subtotal: number, method: "standard" | "express" = "standard"): number {
  if (method === "express") return EXPRESS_SHIPPING;
  return subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : STANDARD_SHIPPING;
}

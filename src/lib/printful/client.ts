import {
  PrintfulApiResponse,
  PrintfulStoreProduct,
  PrintfulStoreProductDetail,
  PrintfulOrderRequest,
  PrintfulOrderResponse,
  PrintfulShippingRequest,
  PrintfulShippingRate,
} from "./types";

const PRINTFUL_BASE = "https://api.printful.com";

function getApiKey(): string | undefined {
  return process.env.PRINTFUL_API_KEY;
}

export function isConfigured(): boolean {
  const key = getApiKey();
  return !!key && key !== "your_printful_api_key_here";
}

async function printfulFetch<T>(
  path: string,
  options?: RequestInit & { revalidate?: number }
): Promise<T> {
  const key = getApiKey();
  if (!key || key === "your_printful_api_key_here") {
    throw new Error("PRINTFUL_API_KEY not configured");
  }

  const { revalidate, ...fetchOptions } = options || {};

  const res = await fetch(`${PRINTFUL_BASE}${path}`, {
    ...fetchOptions,
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      ...fetchOptions?.headers,
    },
    next: revalidate ? { revalidate } : undefined,
  });

  if (!res.ok) {
    const errorBody = await res.text().catch(() => "");
    throw new Error(
      `Printful API error ${res.status}: ${res.statusText}. ${errorBody}`
    );
  }

  const json: PrintfulApiResponse<T> = await res.json();
  return json.result;
}

export async function getStoreProducts(): Promise<PrintfulStoreProduct[]> {
  return printfulFetch<PrintfulStoreProduct[]>("/store/products", {
    revalidate: 300, // 5 minutes
  });
}

export async function getStoreProduct(
  id: number
): Promise<PrintfulStoreProductDetail> {
  return printfulFetch<PrintfulStoreProductDetail>(`/store/products/${id}`, {
    revalidate: 120, // 2 minutes
  });
}

export async function createOrder(
  order: PrintfulOrderRequest
): Promise<PrintfulOrderResponse> {
  return printfulFetch<PrintfulOrderResponse>("/orders", {
    method: "POST",
    body: JSON.stringify(order),
  });
}

export async function getShippingRates(
  request: PrintfulShippingRequest
): Promise<PrintfulShippingRate[]> {
  return printfulFetch<PrintfulShippingRate[]>("/shipping/rates", {
    method: "POST",
    body: JSON.stringify(request),
  });
}

import { NextRequest, NextResponse } from "next/server";
import { isConfigured, getShippingRates } from "@/lib/printful/client";
import { ShippingRate } from "@/types";

interface RatesRequestBody {
  address: {
    country_code: string;
    state_code?: string;
    city?: string;
    zip?: string;
  };
  items: Array<{
    variantId: number;
    quantity: number;
  }>;
}

export async function POST(request: NextRequest) {
  if (!isConfigured()) {
    return NextResponse.json(
      { error: "Printful integration not configured" },
      { status: 503 }
    );
  }

  let body: RatesRequestBody;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  if (!body.address?.country_code || !body.items?.length) {
    return NextResponse.json(
      { error: "Missing required fields: address.country_code and items" },
      { status: 400 }
    );
  }

  for (const item of body.items) {
    if (!item.variantId || !item.quantity || item.quantity < 1) {
      return NextResponse.json(
        { error: "Each item must have a valid variantId and quantity >= 1" },
        { status: 400 }
      );
    }
  }

  try {
    const printfulRates = await getShippingRates({
      recipient: {
        country_code: body.address.country_code,
        state_code: body.address.state_code,
        city: body.address.city,
        zip: body.address.zip,
      },
      items: body.items.map((item) => ({
        variant_id: item.variantId,
        quantity: item.quantity,
      })),
    });

    const rates: ShippingRate[] = printfulRates.map((r) => ({
      id: r.id,
      name: r.name,
      rate: Math.round(parseFloat(r.rate) * 100),
      currency: r.currency,
      minDeliveryDays: r.minDeliveryDays,
      maxDeliveryDays: r.maxDeliveryDays,
    }));

    return NextResponse.json({ rates });
  } catch (error) {
    console.error("Shipping rates error:", error);
    return NextResponse.json(
      { error: "Failed to fetch shipping rates" },
      { status: 500 }
    );
  }
}

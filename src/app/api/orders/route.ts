import { NextRequest, NextResponse } from "next/server";
import { isConfigured, createOrder } from "@/lib/printful/client";
import { ShippingAddress } from "@/types";

interface OrderRequestBody {
  recipient: ShippingAddress;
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

  let body: OrderRequestBody;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const { recipient, items } = body;

  if (
    !recipient?.name ||
    !recipient?.address1 ||
    !recipient?.city ||
    !recipient?.country_code ||
    !recipient?.zip ||
    !recipient?.email
  ) {
    return NextResponse.json(
      {
        error:
          "Missing required recipient fields: name, address1, city, country_code, zip, email",
      },
      { status: 400 }
    );
  }

  if (!items?.length) {
    return NextResponse.json(
      { error: "Order must have at least one item" },
      { status: 400 }
    );
  }

  for (const item of items) {
    if (!item.variantId || !item.quantity || item.quantity < 1) {
      return NextResponse.json(
        { error: "Each item must have a valid variantId and quantity >= 1" },
        { status: 400 }
      );
    }
  }

  try {
    const order = await createOrder({
      recipient: {
        name: recipient.name,
        address1: recipient.address1,
        address2: recipient.address2,
        city: recipient.city,
        state_code: recipient.state_code,
        country_code: recipient.country_code,
        zip: recipient.zip,
        email: recipient.email,
        phone: recipient.phone,
      },
      items: items.map((item) => ({
        sync_variant_id: item.variantId,
        quantity: item.quantity,
      })),
    });

    return NextResponse.json({
      orderId: order.id,
      status: order.status,
      costs: order.costs,
    });
  } catch (error) {
    console.error("Order creation error:", error);
    return NextResponse.json(
      { error: "Failed to create order" },
      { status: 500 }
    );
  }
}

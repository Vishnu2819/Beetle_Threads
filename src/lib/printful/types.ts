// Raw Printful API response types — internal, never exposed to components

export interface PrintfulApiResponse<T> {
  code: number;
  result: T;
}

export interface PrintfulStoreProduct {
  id: number;
  external_id: string;
  name: string;
  variants: number;
  synced: number;
  thumbnail_url: string;
  is_ignored: boolean;
}

export interface PrintfulStoreProductDetail {
  sync_product: PrintfulSyncProduct;
  sync_variants: PrintfulSyncVariant[];
}

export interface PrintfulSyncProduct {
  id: number;
  external_id: string;
  name: string;
  variants: number;
  synced: number;
  thumbnail_url: string;
  is_ignored: boolean;
}

export interface PrintfulSyncVariant {
  id: number;
  external_id: string;
  sync_product_id: number;
  name: string;
  synced: boolean;
  variant_id: number;
  retail_price: string;
  currency: string;
  is_ignored: boolean;
  sku: string;
  product: {
    variant_id: number;
    product_id: number;
    image: string;
    name: string;
  };
  files: PrintfulFile[];
  options: PrintfulOption[];
  main_category_id: number;
  warehouse_product_variant_id: number | null;
}

export interface PrintfulFile {
  type: string;
  id: number;
  url: string;
  options: PrintfulFileOption[];
  hash: string;
  filename: string;
  mime_type: string;
  size: number;
  width: number;
  height: number;
  dpi: number;
  status: string;
  created: number;
  thumbnail_url: string;
  preview_url: string;
  visible: boolean;
  is_temporary: boolean;
}

export interface PrintfulFileOption {
  id: string;
  value: string;
}

export interface PrintfulOption {
  id: string;
  value: string;
}

export interface PrintfulOrderRequest {
  recipient: {
    name: string;
    address1: string;
    address2?: string;
    city: string;
    state_code: string;
    country_code: string;
    zip: string;
    email: string;
    phone?: string;
  };
  items: Array<{
    sync_variant_id: number;
    quantity: number;
  }>;
}

export interface PrintfulOrderResponse {
  id: number;
  external_id: string;
  status: string;
  shipping: string;
  created: number;
  updated: number;
  recipient: PrintfulOrderRequest["recipient"];
  items: Array<{
    id: number;
    external_id: string;
    variant_id: number;
    sync_variant_id: number;
    quantity: number;
    price: string;
    retail_price: string;
    name: string;
    product: { variant_id: number; product_id: number; name: string };
  }>;
  costs: {
    currency: string;
    subtotal: string;
    discount: string;
    shipping: string;
    tax: string;
    total: string;
  };
}

export interface PrintfulShippingRequest {
  recipient: {
    country_code: string;
    state_code?: string;
    city?: string;
    zip?: string;
  };
  items: Array<{
    variant_id: number;
    quantity: number;
  }>;
}

export interface PrintfulShippingRate {
  id: string;
  name: string;
  rate: string;
  currency: string;
  minDeliveryDays: number;
  maxDeliveryDays: number;
  minDeliveryDate: string;
  maxDeliveryDate: string;
}

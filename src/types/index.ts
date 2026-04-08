export type Size = "S" | "M" | "L" | "XL" | "XXL";

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  currency: string;
  images: string[];
  sizes: Size[];
  category: string;
  tags: string[];
  isFeatured: boolean;
  isNew: boolean;
  inStock: boolean;
  createdAt: string;
}

export interface CartItem {
  product: Product;
  size: Size;
  quantity: number;
  variantId?: number;
}

export interface ShippingRate {
  id: string;
  name: string;
  rate: number;
  currency: string;
  minDeliveryDays: number;
  maxDeliveryDays: number;
}

export interface DeliveryEstimate {
  minDate: string;
  maxDate: string;
  displayText: string;
}

export interface ShippingAddress {
  name: string;
  address1: string;
  address2?: string;
  city: string;
  state_code: string;
  country_code: string;
  zip: string;
  email: string;
  phone?: string;
}

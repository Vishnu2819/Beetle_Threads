export interface CheckoutForm {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  shipping: "standard" | "express";
  cardNumber: string;
  expiry: string;
  cvc: string;
}

export type CheckoutErrors = Partial<Record<keyof CheckoutForm, string>>;

export const EMPTY_FORM: CheckoutForm = {
  email: "",
  firstName: "",
  lastName: "",
  address: "",
  city: "",
  state: "",
  zip: "",
  shipping: "standard",
  cardNumber: "",
  expiry: "",
  cvc: "",
};

export function luhnValid(num: string): boolean {
  const digits = num.replace(/\D/g, "");
  if (digits.length < 13 || digits.length > 19) return false;
  let sum = 0;
  for (let i = 0; i < digits.length; i++) {
    let d = Number(digits[digits.length - 1 - i]);
    if (i % 2 === 1) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
  }
  return sum % 10 === 0;
}

export function expiryValid(value: string, now = new Date()): boolean {
  const m = value.match(/^(\d{2})\s*\/\s*(\d{2})$/);
  if (!m) return false;
  const month = Number(m[1]);
  const year = 2000 + Number(m[2]);
  if (month < 1 || month > 12) return false;
  // Cards are valid through the end of their expiry month.
  return new Date(year, month, 1) > now;
}

export function validate(form: CheckoutForm): CheckoutErrors {
  const e: CheckoutErrors = {};
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email";
  if (!form.firstName.trim()) e.firstName = "Required";
  if (!form.lastName.trim()) e.lastName = "Required";
  if (!form.address.trim()) e.address = "Required";
  if (!form.city.trim()) e.city = "Required";
  if (!/^[A-Za-z]{2}$/.test(form.state.trim())) e.state = "2-letter code";
  if (!/^\d{5}(-\d{4})?$/.test(form.zip.trim())) e.zip = "Enter a valid ZIP";
  if (!luhnValid(form.cardNumber)) e.cardNumber = "Card number is invalid";
  if (!expiryValid(form.expiry)) e.expiry = "Use MM/YY, not expired";
  if (!/^\d{3,4}$/.test(form.cvc)) e.cvc = "3–4 digits";
  return e;
}

export function formatCardNumber(value: string): string {
  return value
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, "$1 ");
}

export function formatExpiry(value: string): string {
  const d = value.replace(/\D/g, "").slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
}

export function orderNumber(): string {
  return `BT-${Date.now().toString(36).toUpperCase().slice(-6)}`;
}

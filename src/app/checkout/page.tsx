"use client";

import Link from "next/link";
import Image from "next/image";
import { FormEvent, useState } from "react";
import { useCartStore } from "@/store/cart-store";
import { useHydrated } from "@/lib/use-hydrated";
import { asset, formatPrice, shippingFor, TAX_RATE } from "@/lib/utils";
import {
  CheckoutErrors,
  CheckoutForm,
  EMPTY_FORM,
  formatCardNumber,
  formatExpiry,
  orderNumber,
  validate,
} from "@/lib/checkout";
import { CartItem } from "@/types";

interface PlacedOrder {
  id: string;
  email: string;
  items: CartItem[];
  total: number;
}

export default function CheckoutPage() {
  const hydrated = useHydrated();
  const items = useCartStore((s) => s.items);
  const subtotal = useCartStore((s) => s.totalPrice());
  const clearCart = useCartStore((s) => s.clearCart);

  const [form, setForm] = useState<CheckoutForm>(EMPTY_FORM);
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [order, setOrder] = useState<PlacedOrder | null>(null);

  const shipping = shippingFor(subtotal, form.shipping);
  const tax = Math.round(subtotal * TAX_RATE);
  const total = subtotal + shipping + tax;

  function update<K extends keyof CheckoutForm>(key: K, value: CheckoutForm[K]) {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      document.querySelector<HTMLInputElement>(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }
    setSubmitting(true);
    // Demo store: simulate the payment round-trip instead of calling a processor.
    setTimeout(() => {
      setOrder({ id: orderNumber(), email: form.email, items, total });
      clearCart();
      setSubmitting(false);
      window.scrollTo({ top: 0 });
    }, 900);
  }

  if (!hydrated) return <div className="max-w-7xl mx-auto px-4 py-24" />;

  if (order) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16 sm:py-24 text-center">
        <p className="text-accent font-display uppercase tracking-widest">Order confirmed</p>
        <h1 className="font-display text-display-lg uppercase mt-2">Thanks for the support</h1>
        <p className="text-text-secondary mt-4">
          Order <span className="text-text-primary font-medium">{order.id}</span> is
          in. A confirmation would be sent to{" "}
          <span className="text-text-primary">{order.email}</span>.
        </p>
        <div className="bg-bg-secondary rounded-lg p-6 mt-10 text-left space-y-3">
          {order.items.map((item) => (
            <div key={`${item.product.id}-${item.size}`} className="flex justify-between text-sm">
              <span>
                {item.product.name} · {item.size} × {item.quantity}
              </span>
              <span>{formatPrice(item.product.price * item.quantity)}</span>
            </div>
          ))}
          <div className="border-t border-border pt-3 flex justify-between font-display text-lg">
            <span className="uppercase">Paid</span>
            <span>{formatPrice(order.total)}</span>
          </div>
        </div>
        <p className="text-xs text-text-secondary mt-6">
          This is a portfolio demo. No payment was taken and nothing will ship.
        </p>
        <Link
          href="/shop"
          className="inline-block mt-8 bg-accent text-bg-primary font-display uppercase tracking-wider px-6 py-3 rounded hover:bg-accent/90 transition-colors"
        >
          Keep shopping
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-display-lg uppercase">Checkout</h1>
        <p className="text-text-secondary text-lg my-6">Your cart is empty</p>
        <Link
          href="/shop"
          className="inline-block bg-accent text-bg-primary font-display uppercase tracking-wider px-6 py-3 rounded hover:bg-accent/90 transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <h1 className="font-display text-display-lg uppercase mb-8">Checkout</h1>

      <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
        <div className="lg:col-span-2 space-y-10">
          <Fieldset title="Contact">
            <Field label="Email" name="email" type="email" autoComplete="email" value={form.email} error={errors.email} onChange={(v) => update("email", v)} className="sm:col-span-2" />
          </Fieldset>

          <Fieldset title="Shipping address">
            <Field label="First name" name="firstName" autoComplete="given-name" value={form.firstName} error={errors.firstName} onChange={(v) => update("firstName", v)} />
            <Field label="Last name" name="lastName" autoComplete="family-name" value={form.lastName} error={errors.lastName} onChange={(v) => update("lastName", v)} />
            <Field label="Address" name="address" autoComplete="street-address" value={form.address} error={errors.address} onChange={(v) => update("address", v)} className="sm:col-span-2" />
            <Field label="City" name="city" autoComplete="address-level2" value={form.city} error={errors.city} onChange={(v) => update("city", v)} />
            <div className="grid grid-cols-2 gap-4">
              <Field label="State" name="state" autoComplete="address-level1" value={form.state} error={errors.state} onChange={(v) => update("state", v.toUpperCase().slice(0, 2))} />
              <Field label="ZIP" name="zip" autoComplete="postal-code" inputMode="numeric" value={form.zip} error={errors.zip} onChange={(v) => update("zip", v)} />
            </div>
          </Fieldset>

          <Fieldset title="Delivery">
            {(["standard", "express"] as const).map((m) => (
              <label
                key={m}
                className={`flex items-center justify-between gap-4 rounded border px-4 py-3 cursor-pointer transition-colors sm:col-span-2 ${
                  form.shipping === m ? "border-accent" : "border-border hover:border-text-secondary"
                }`}
              >
                <span className="flex items-center gap-3">
                  <input type="radio" name="shipping" value={m} checked={form.shipping === m} onChange={() => update("shipping", m)} className="accent-[#E5FF00]" />
                  <span>
                    <span className="block capitalize">{m}</span>
                    <span className="block text-xs text-text-secondary">
                      {m === "standard" ? "5–7 business days" : "1–2 business days"}
                    </span>
                  </span>
                </span>
                <span className="text-sm">
                  {shippingFor(subtotal, m) === 0 ? "Free" : formatPrice(shippingFor(subtotal, m))}
                </span>
              </label>
            ))}
          </Fieldset>

          <Fieldset title="Payment">
            <p className="sm:col-span-2 text-xs text-text-secondary bg-bg-elevated border border-border rounded px-3 py-2">
              Demo store: no real payment is processed. Use test card{" "}
              <button type="button" className="text-accent underline" onClick={() => setForm((f) => ({ ...f, cardNumber: "4242 4242 4242 4242", expiry: "12/30", cvc: "123" }))}>
                4242 4242 4242 4242
              </button>
              .
            </p>
            <Field label="Card number" name="cardNumber" autoComplete="cc-number" inputMode="numeric" value={form.cardNumber} error={errors.cardNumber} onChange={(v) => update("cardNumber", formatCardNumber(v))} className="sm:col-span-2" />
            <Field label="Expiry (MM/YY)" name="expiry" autoComplete="cc-exp" inputMode="numeric" value={form.expiry} error={errors.expiry} onChange={(v) => update("expiry", formatExpiry(v))} />
            <Field label="CVC" name="cvc" autoComplete="cc-csc" inputMode="numeric" value={form.cvc} error={errors.cvc} onChange={(v) => update("cvc", v.replace(/\D/g, "").slice(0, 4))} />
          </Fieldset>
        </div>

        <aside className="bg-bg-secondary rounded-lg p-6 space-y-4 h-fit lg:sticky lg:top-24">
          <h2 className="font-display text-xl uppercase tracking-wider">Your order</h2>
          <ul className="space-y-3">
            {items.map((item) => (
              <li key={`${item.product.id}-${item.size}`} className="flex gap-3 items-center">
                <div className="relative w-12 h-16 flex-shrink-0 rounded overflow-hidden bg-bg-primary">
                  <Image src={asset(item.product.images[0])} alt={item.product.name} fill className="object-cover" sizes="48px" />
                </div>
                <div className="flex-1 min-w-0 text-sm">
                  <p className="truncate">{item.product.name}</p>
                  <p className="text-text-secondary text-xs">
                    {item.size} × {item.quantity}
                  </p>
                </div>
                <span className="text-sm">{formatPrice(item.product.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="border-t border-border pt-4 space-y-2 text-sm">
            <Row label="Subtotal" value={formatPrice(subtotal)} />
            <Row label="Shipping" value={shipping === 0 ? "Free" : formatPrice(shipping)} />
            <Row label={`Tax (${TAX_RATE * 100}%)`} value={formatPrice(tax)} />
          </div>
          <div className="border-t border-border pt-4 flex justify-between items-center">
            <span className="font-display text-lg uppercase">Total</span>
            <span className="font-display text-xl">{formatPrice(total)}</span>
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full py-4 rounded font-display text-lg uppercase tracking-wider bg-accent text-bg-primary hover:bg-accent/90 transition-colors disabled:opacity-60 disabled:cursor-wait"
          >
            {submitting ? "Placing order…" : `Pay ${formatPrice(total)}`}
          </button>
        </aside>
      </form>
    </div>
  );
}

function Fieldset({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="font-display text-xl uppercase tracking-wider mb-4">{title}</legend>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">{children}</div>
    </fieldset>
  );
}

interface FieldProps {
  label: string;
  name: keyof CheckoutForm;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
  inputMode?: "numeric" | "text" | "email";
  className?: string;
}

function Field({ label, name, value, onChange, error, type = "text", autoComplete, inputMode, className = "" }: FieldProps) {
  const id = `checkout-${name}`;
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-xs uppercase tracking-wider text-text-secondary mb-1.5">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        autoComplete={autoComplete}
        inputMode={inputMode}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full bg-bg-elevated border rounded px-3 py-2.5 text-text-primary focus:outline-none transition-colors ${
          error ? "border-red-400" : "border-border focus:border-accent"
        }`}
      />
      {error && (
        <p id={`${id}-error`} className="text-red-400 text-xs mt-1">
          {error}
        </p>
      )}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-text-secondary">{label}</span>
      <span>{value}</span>
    </div>
  );
}

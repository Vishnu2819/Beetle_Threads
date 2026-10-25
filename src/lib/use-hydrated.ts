"use client";

import { useEffect, useState } from "react";

// The cart is persisted to localStorage, so anything derived from it must wait
// until after hydration or the server HTML (empty cart) won't match the client.
export function useHydrated(): boolean {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}

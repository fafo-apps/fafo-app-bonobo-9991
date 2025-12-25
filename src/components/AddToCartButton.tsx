"use client";

import { useState } from "react";
import { useCart } from "@/store/cart";

export type CartAddItem = {
  id: number;
  slug: string;
  name: string;
  price_cents: number;
  currency: string;
  image_url: string | null;
};

export function AddToCartButton(props: { item: CartAddItem; className?: string }) {
  const add = useCart((s) => s.add);
  const [added, setAdded] = useState(false);

  return (
    <button
      onClick={() => {
        add({ ...props.item, quantity: 1 });
        setAdded(true);
        setTimeout(() => setAdded(false), 1200);
      }}
      className={
        props.className ??
        "inline-flex h-10 items-center justify-center rounded-md bg-black px-4 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
      }
    >
      {added ? "Added ✓" : "Add to cart"}
    </button>
  );
}

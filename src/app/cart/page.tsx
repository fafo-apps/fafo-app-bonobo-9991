"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart, cartTotals } from "@/store/cart";
import { formatPrice } from "@/lib/format";

export default function CartPage() {
  const items = useCart((s) => s.items);
  const remove = useCart((s) => s.remove);
  const setQty = useCart((s) => s.setQty);
  const clear = useCart((s) => s.clear);
  const { subtotal_cents, total_qty } = cartTotals(items);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="mb-6 text-2xl font-semibold tracking-tight">Your Cart</h1>
      {items.length === 0 ? (
        <div className="rounded-lg border border-dashed border-zinc-300 p-8 text-zinc-600">
          Your cart is empty. <Link href="/" className="font-medium text-zinc-900 underline">Continue shopping</Link>.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="md:col-span-2">
            <ul className="divide-y divide-zinc-200 rounded-lg border border-zinc-200 bg-white">
              {items.map((item) => (
                <li key={item.id} className="flex items-center gap-4 p-4">
                  {item.image_url ? (
                    <Image src={item.image_url} alt={item.name} width={96} height={96} className="h-24 w-24 rounded object-cover" />
                  ) : (
                    <div className="flex h-24 w-24 items-center justify-center rounded bg-zinc-100 text-zinc-400">—</div>
                  )}
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-baseline justify-between gap-4">
                      <Link href={`/products/${item.slug}`} className="truncate text-sm font-medium text-zinc-900 hover:underline">
                        {item.name}
                      </Link>
                      <span className="text-sm font-semibold text-zinc-900">{formatPrice(item.price_cents, item.currency)}</span>
                    </div>
                    <div className="mt-2 flex items-center gap-3 text-sm">
                      <div className="inline-flex items-center gap-2 rounded border border-zinc-200 bg-white px-2 py-1">
                        <button
                          className="h-6 w-6 rounded bg-zinc-100 text-zinc-700"
                          onClick={() => setQty(item.id, Math.max(0, item.quantity - 1))}
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="w-6 text-center tabular-nums">{item.quantity}</span>
                        <button
                          className="h-6 w-6 rounded bg-zinc-100 text-zinc-700"
                          onClick={() => setQty(item.id, item.quantity + 1)}
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      <button className="text-sm text-zinc-600 underline" onClick={() => remove(item.id)}>
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="h-fit rounded-lg border border-zinc-200 bg-white p-4">
            <h2 className="mb-2 text-lg font-semibold">Order Summary</h2>
            <div className="flex items-center justify-between text-sm text-zinc-700">
              <span>Subtotal ({total_qty} items)</span>
              <span className="font-semibold text-zinc-900">{formatPrice(subtotal_cents)}</span>
            </div>
            <p className="mt-2 text-xs text-zinc-500">Shipping and taxes calculated at checkout.</p>
            <button
              className="mt-4 w-full rounded-md bg-black py-2 text-sm font-medium text-white hover:bg-zinc-800"
              onClick={() => alert("Checkout coming soon — we can wire up Stripe in the next step.")}
            >
              Checkout
            </button>
            <button className="mt-2 w-full rounded-md border border-zinc-300 py-2 text-sm" onClick={() => clear()}>
              Clear cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

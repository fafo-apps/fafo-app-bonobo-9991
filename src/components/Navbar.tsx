"use client";

import Link from "next/link";
import { useCart } from "@/store/cart";

export function Navbar() {
  const count = useCart((s) => s.items.reduce((sum, i) => sum + i.quantity, 0));

  return (
    <nav className="sticky top-0 z-30 border-b border-zinc-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <Link href="/" className="text-sm font-semibold tracking-tight text-zinc-900">
            Your Brand
          </Link>
          <Link href="/" className="text-sm text-zinc-600 hover:text-zinc-900">Shop</Link>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/cart" className="relative text-sm text-zinc-700 hover:text-zinc-900">
            Cart
            {count > 0 && (
              <span className="ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-black px-1 text-xs font-medium text-white">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}

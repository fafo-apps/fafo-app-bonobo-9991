import Image from "next/image";
import Link from "next/link";
import { AddToCartButton } from "@/components/AddToCartButton";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/db/repositories/ProductsRepository";

export function ProductCard({ product }: { product: Product }) {
  return (
    <div className="flex flex-col rounded-lg border border-zinc-200 bg-white p-3 shadow-sm">
      <Link href={`/products/${product.slug}`} className="group block overflow-hidden rounded-md bg-zinc-50">
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            width={640}
            height={800}
            className="h-64 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-64 items-center justify-center text-zinc-400">No image</div>
        )}
      </Link>
      <div className="mt-3 flex flex-1 flex-col gap-2">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="line-clamp-1 text-sm font-medium text-zinc-900">{product.name}</h3>
          <span className="text-sm font-semibold text-zinc-900">{formatPrice(product.price_cents, product.currency)}</span>
        </div>
        <p className="line-clamp-2 text-xs text-zinc-600">{product.description}</p>
        <div className="mt-auto pt-2">
          <AddToCartButton
            item={{
              id: product.id,
              slug: product.slug,
              name: product.name,
              price_cents: product.price_cents,
              currency: product.currency,
              image_url: product.image_url,
            }}
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
}

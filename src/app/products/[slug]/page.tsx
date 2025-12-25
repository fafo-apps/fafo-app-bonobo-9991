import Image from "next/image";
import { notFound } from "next/navigation";
import { getProductBySlug } from "@/db/repositories/ProductsRepository";
import { AddToCartButton } from "@/components/AddToCartButton";
import { formatPrice } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const product = await getProductBySlug(params.slug);
  if (!product) return notFound();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="overflow-hidden rounded-lg border border-zinc-200 bg-white">
          {product.image_url ? (
            <Image
              src={product.image_url}
              alt={product.name}
              width={1200}
              height={1500}
              className="h-auto w-full object-cover"
              priority
            />
          ) : (
            <div className="flex h-96 items-center justify-center text-zinc-400">No image</div>
          )}
        </div>
        <div className="flex flex-col gap-4">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">{product.name}</h1>
          <div className="text-lg font-bold text-zinc-900">{formatPrice(product.price_cents, product.currency)}</div>
          <p className="text-zinc-700">{product.description}</p>
          <div className="pt-2">
            <AddToCartButton
              item={{
                id: product.id,
                slug: product.slug,
                name: product.name,
                price_cents: product.price_cents,
                currency: product.currency,
                image_url: product.image_url,
              }}
            />
          </div>
          <div className="pt-4 text-sm text-zinc-500">Free returns within 30 days. Secure payments at checkout.</div>
        </div>
      </div>
    </div>
  );
}

import { listActiveProducts } from "@/db/repositories/ProductsRepository";
import { ProductCard } from "@/components/ProductCard";

export const dynamic = "force-dynamic";

export default async function Home() {
  const products = await listActiveProducts();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <section className="mb-8 rounded-xl bg-gradient-to-r from-zinc-100 to-white p-8">
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900">Elevated basics for everyday ease</h1>
        <p className="mt-2 max-w-2xl text-zinc-600">Your aesthetic clothing brand, presented with care. Clean silhouettes, soft textures, timeless colors.</p>
      </section>
      <section>
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="text-lg font-semibold">New Arrivals</h2>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}

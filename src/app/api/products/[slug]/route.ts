import { NextResponse } from "next/server";
import { getProductBySlug } from "@/db/repositories/ProductsRepository";

export async function GET(
  _req: Request,
  { params }: { params: { slug: string } }
) {
  const product = await getProductBySlug(params.slug);
  if (!product) {
    return new NextResponse("Not Found", { status: 404 });
  }
  return NextResponse.json(product);
}

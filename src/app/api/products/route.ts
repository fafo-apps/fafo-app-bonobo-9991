import { NextResponse } from "next/server";
import { listActiveProducts } from "@/db/repositories/ProductsRepository";

export async function GET() {
  const products = await listActiveProducts();
  return NextResponse.json(products);
}

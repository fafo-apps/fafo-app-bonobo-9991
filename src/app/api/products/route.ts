import { NextRequest, NextResponse } from "next/server";
import { listActiveProducts } from "@/db/repositories/ProductsRepository";

export async function GET(_req: NextRequest) {
  const products = await listActiveProducts();
  return NextResponse.json(products);
}

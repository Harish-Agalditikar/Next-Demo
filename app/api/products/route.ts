import { NextResponse } from "next/server";
import { getProducts } from "../../lib/products";

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const page = Math.max(1, Number(params.get("page")) || 1);

  try {
    return NextResponse.json(
      await getProducts({
        query: params.get("q") ?? "",
        category: params.get("category") ?? "",
        page,
      })
    );
  } catch {
    return NextResponse.json({ error: "Failed to load products" }, { status: 500 });
  }
}

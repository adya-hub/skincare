import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") || "";

  if (!query.trim()) {
    return NextResponse.json({ products: [] });
  }

  try {
    const products = await db.product.findMany({
      where: {
        OR: [
          { name: { contains: query, mode: "insensitive" } },
          { description: { contains: query, mode: "insensitive" } },
          { slug: { contains: query, mode: "insensitive" } },
        ],
      },
      include: {
        category: true,
      },
      take: 8,
    });

    return NextResponse.json({ products });
  } catch (error: any) {
    console.error("Search API error:", error);
    return NextResponse.json({ message: "Search failed", error: error.message }, { status: 550 });
  }
}

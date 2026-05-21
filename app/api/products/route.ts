import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const categorySlug = searchParams.get("category");
  const sort = searchParams.get("sort") || "newest";

  try {
    const whereClause: any = {};
    if (categorySlug && categorySlug !== "all") {
      whereClause.category = {
        slug: categorySlug,
      };
    }

    let orderBy: any = { createdAt: "desc" };
    if (sort === "price-asc") {
      orderBy = { price: "asc" };
    } else if (sort === "price-desc") {
      orderBy = { price: "desc" };
    } else if (sort === "name-asc") {
      orderBy = { name: "asc" };
    }

    const products = await db.product.findMany({
      where: whereClause,
      include: {
        category: true,
      },
      orderBy,
    });

    return NextResponse.json({ products });
  } catch (error: any) {
    console.error("Products API error:", error);
    return NextResponse.json({ message: "Failed to fetch products", error: error.message }, { status: 550 });
  }
}

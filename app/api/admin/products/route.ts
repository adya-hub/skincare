import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ message: "Forbidden" }, { status: 403 });
    }

    const products = await db.product.findMany({
      include: {
        category: true,
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ products });
  } catch (error: any) {
    console.error("Admin products fetch error:", error);
    return NextResponse.json({ message: "Failed to fetch products", error: error.message }, { status: 550 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ message: "Forbidden" }, { status: 403 });
    }

    const body = await request.json();
    const { name, slug, description, price, discountPrice, stock, categoryId, images, ingredients, howToUse } = body;

    if (!name || !slug || !price || !categoryId) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
    }

    const product = await db.product.create({
      data: {
        name,
        slug: slug.toLowerCase(),
        description,
        price: parseFloat(price),
        comparePrice: discountPrice ? parseFloat(discountPrice) : null,
        stock: parseInt(stock),
        sku: `SKU-${slug.toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`,
        categoryId,
        images: images || [],
        ingredients: Array.isArray(ingredients) ? ingredients.join(", ") : ingredients || "",
        howToUse,
      },
    });

    return NextResponse.json({ message: "Product created successfully", product }, { status: 201 });
  } catch (error: any) {
    console.error("Admin product creation error:", error);
    return NextResponse.json({ message: "Failed to create product", error: error.message }, { status: 550 });
  }
}

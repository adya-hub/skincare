import { db } from "@/lib/db";
import ProductGrid from "@/components/shop/ProductGrid";
import Link from "next/link";
import { notFound } from "next/navigation";

interface CategoryPageProps {
  params: {
    slug: string;
  };
}

export const revalidate = 60; // ISR validation

export async function generateStaticParams() {
  try {
    const categories = await db.category.findMany({
      select: { slug: true },
    });
    return categories.map((cat) => ({
      slug: cat.slug,
    }));
  } catch (error) {
    console.warn("generateStaticParams failed in category/[slug]:", error);
    return [];
  }
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = params;

  // Fetch active category
  const category = await db.category.findUnique({
    where: { slug: slug.toLowerCase() },
  });

  if (!category) {
    notFound();
  }

  // Fetch category products
  const products = await db.product.findMany({
    where: { categoryId: category.id },
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 min-h-screen">
      {/* Category Header */}
      <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
        <span className="text-luxury-gold-400 font-sans text-xs tracking-[0.3em] font-semibold uppercase block">
          CATEGORY FOCUS
        </span>
        <h1 className="font-serif text-3xl md:text-5xl text-neutral-900 dark:text-white tracking-wide uppercase">
          {category.name}
        </h1>
        <p className="font-sans text-neutral-500 text-xs md:text-sm leading-relaxed">
          High-performance skincare solutions tailored to your skin ritual.
        </p>
      </div>

      {/* Grid */}
      <div className="space-y-10">
        <div className="text-xs font-sans tracking-widest text-neutral-450 dark:text-neutral-400">
          <Link href="/products" className="hover:text-luxury-gold-400 transition-colors">
            COLLECTION
          </Link>
          <span className="mx-2">/</span>
          <span className="text-neutral-900 dark:text-white uppercase">{category.name} ({products.length})</span>
        </div>
        <ProductGrid products={products} />
      </div>
    </div>
  );
}

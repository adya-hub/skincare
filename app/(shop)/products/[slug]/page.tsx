import { db } from "@/lib/db";
import ProductDetail from "@/components/shop/ProductDetail";
import ProductGrid from "@/components/shop/ProductGrid";
import Link from "next/link";
import { notFound } from "next/navigation";

interface ProductPageProps {
  params: {
    slug: string;
  };
}

export const revalidate = 60; // ISR validation

export async function generateStaticParams() {
  try {
    const products = await db.product.findMany({
      select: { slug: true },
    });
    return products.map((prod) => ({
      slug: prod.slug,
    }));
  } catch (error) {
    console.warn("generateStaticParams failed in products/[slug]:", error);
    return [];
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = params;

  // Resolve product
  const product = await db.product.findUnique({
    where: { slug: slug.toLowerCase() },
    include: { category: true },
  });

  if (!product) {
    notFound();
  }

  // Resolve related products (same category, excluding current)
  const relatedProducts = await db.product.findMany({
    where: {
      categoryId: product.categoryId,
      NOT: { id: product.id },
    },
    take: 3,
    include: { category: true },
  });

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 min-h-screen space-y-24">
      {/* Breadcrumb / Back button */}
      <div className="text-xs font-sans tracking-widest text-neutral-400">
        <Link href="/products" className="hover:text-luxury-gold-400 transition-colors">
          COLLECTION
        </Link>
        <span className="mx-2">/</span>
        <span className="text-neutral-900 dark:text-white uppercase">{product.name}</span>
      </div>

      {/* Main product gallery and details */}
      <ProductDetail product={product} />

      {/* Related Products Grid */}
      {relatedProducts.length > 0 && (
        <div className="space-y-10 pt-10 border-t border-neutral-100 dark:border-neutral-850">
          <div className="text-center md:text-left space-y-2">
            <span className="text-luxury-gold-400 font-sans text-[10px] tracking-[0.25em] font-semibold uppercase block">
              COMPLETE THE RITUAL
            </span>
            <h2 className="font-serif text-2xl md:text-3xl text-neutral-900 dark:text-white tracking-wide">
              Complementary Elixirs
            </h2>
          </div>
          <ProductGrid products={relatedProducts} />
        </div>
      )}
    </div>
  );
}

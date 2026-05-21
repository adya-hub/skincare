import { db } from "@/lib/db";
import ProductFilters from "@/components/shop/ProductFilters";
import ProductGrid from "@/components/shop/ProductGrid";

interface ProductsPageProps {
  searchParams: {
    category?: string;
    sort?: string;
  };
}

export const revalidate = 0; // Dynamic rendering

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const categorySlug = searchParams.category;
  const sort = searchParams.sort || "newest";

  // Build DB query clauses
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

  // Fetch data concurrently on server
  const [products, categories] = await Promise.all([
    db.product.findMany({
      where: whereClause,
      include: {
        category: true,
      },
      orderBy,
    }),
    db.category.findMany(),
  ]);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 min-h-screen">
      {/* Title Header */}
      <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
        <span className="text-luxury-gold-400 font-sans text-xs tracking-[0.3em] font-semibold uppercase block">
          THE COMPLETE COLLECTION
        </span>
        <h1 className="font-serif text-3xl md:text-5xl text-neutral-900 dark:text-white tracking-wide">
          Botanical Elixirs
        </h1>
        <p className="font-sans text-neutral-500 text-xs md:text-sm leading-relaxed">
          High-performance skincare solutions crafted with raw organic extracts and molecular science.
        </p>
      </div>

      {/* Grid and Filters */}
      <div className="space-y-10">
        <ProductFilters
          categories={categories}
          currentCategory={categorySlug}
          currentSort={sort}
        />
        <ProductGrid products={products} />
      </div>
    </div>
  );
}

"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Category } from "@/types";

interface ProductFiltersProps {
  categories: Category[];
  currentCategory?: string;
  currentSort?: string;
}

export default function ProductFilters({
  categories,
  currentCategory = "all",
  currentSort = "newest",
}: ProductFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleCategoryChange = (slug: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (slug === "all") {
      params.delete("category");
    } else {
      params.set("category", slug);
    }
    router.push(`/products?${params.toString()}`);
  };

  const handleSortChange = (sort: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("sort", sort);
    router.push(`/products?${params.toString()}`);
  };

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-neutral-100 dark:border-neutral-800 font-sans text-xs">
      {/* Categories Filters List */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => handleCategoryChange("all")}
          className={`px-4 py-2.5 rounded-full tracking-wider font-semibold border transition-all ${
            currentCategory === "all"
              ? "bg-neutral-900 border-neutral-900 text-white dark:bg-white dark:border-white dark:text-neutral-950"
              : "border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:border-neutral-400"
          }`}
        >
          ALL PRODUCTS
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => handleCategoryChange(cat.slug)}
            className={`px-4 py-2.5 rounded-full tracking-wider font-semibold border transition-all uppercase ${
              currentCategory === cat.slug
                ? "bg-neutral-900 border-neutral-900 text-white dark:bg-white dark:border-white dark:text-neutral-950"
                : "border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:border-neutral-400"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Sort Select */}
      <div className="flex items-center space-x-3 self-end md:self-auto">
        <span className="text-neutral-400 tracking-wider">SORT BY:</span>
        <select
          value={currentSort}
          onChange={(e) => handleSortChange(e.target.value)}
          className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-sm px-3 py-2 text-xs tracking-wider focus:outline-none focus:border-luxury-gold-400 text-neutral-800 dark:text-neutral-200 uppercase cursor-pointer"
        >
          <option value="newest">NEW ARRIVALS</option>
          <option value="price-asc">PRICE: LOW TO HIGH</option>
          <option value="price-desc">PRICE: HIGH TO LOW</option>
          <option value="name-asc">NAME: A-Z</option>
        </select>
      </div>
    </div>
  );
}

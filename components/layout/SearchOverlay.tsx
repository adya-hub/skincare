"use client";

import { useState, useEffect, useRef } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X, Search } from "lucide-react";
import { useUIStore } from "@/store/uiStore";
import { Product } from "@/types";
import Image from "next/image";
import Link from "next/link";

export default function SearchOverlay() {
  const { isSearchOpen, setSearchOpen } = useUIStore();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    setLoading(true);

    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    debounceTimerRef.current = setTimeout(async () => {
      try {
        const response = await fetch(`/api/products/search?q=${encodeURIComponent(query)}`);
        if (response.ok) {
          const data = await response.json();
          setResults(data.products || []);
        }
      } catch (error) {
        console.error("Search failed:", error);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, [query]);

  if (!isSearchOpen) return null;

  return (
    <Dialog.Root open={isSearchOpen} onOpenChange={setSearchOpen}>
      <Dialog.Portal>
        {/* Overlay */}
        <Dialog.Overlay className="fixed inset-0 bg-neutral-950/80 z-50 backdrop-blur-md animate-fade-in" />

        {/* Content */}
        <Dialog.Content className="fixed inset-x-0 top-0 bg-white dark:bg-neutral-900 border-b border-neutral-200/40 dark:border-neutral-800/40 z-50 p-6 shadow-2xl focus:outline-none animate-slide-down">
          <div className="max-w-3xl mx-auto space-y-6 relative">
            {/* Header / Input Row */}
            <div className="flex items-center space-x-3 border-b border-neutral-200 dark:border-neutral-800 pb-3">
              <Search className="text-neutral-450 dark:text-neutral-400" size={20} />
              <input
                type="text"
                placeholder="SEARCH ELIXIRS AND PRODUCTS..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoFocus
                className="flex-1 bg-transparent text-sm font-sans tracking-widest placeholder:text-neutral-500 text-neutral-900 dark:text-white focus:outline-none uppercase"
              />
              <Dialog.Close className="text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors">
                <X size={20} />
              </Dialog.Close>
            </div>

            {/* Results Grid */}
            <div className="max-h-[300px] overflow-y-auto space-y-4">
              {loading ? (
                <p className="text-xs font-sans tracking-wide text-neutral-500 py-4">
                  Searching formulas...
                </p>
              ) : results.length > 0 ? (
                results.map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.slug}`}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center space-x-4 p-2 rounded-sm hover:bg-neutral-50 dark:hover:bg-neutral-950/40 transition-colors"
                  >
                    <div className="relative w-12 h-12 bg-neutral-100 dark:bg-neutral-800 rounded-sm overflow-hidden flex-shrink-0">
                      <Image
                        src={product.images[0] || ""}
                        alt={product.name}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                    <div className="font-sans text-xs">
                      <p className="text-neutral-900 dark:text-white font-semibold">
                        {product.name}
                      </p>
                      <p className="text-luxury-gold-500 font-medium">
                        ${(product.discountPrice || product.price).toFixed(2)}
                      </p>
                    </div>
                  </Link>
                ))
              ) : query.trim() ? (
                <p className="text-xs font-sans tracking-wide text-neutral-500 py-4">
                  No matching formulas found.
                </p>
              ) : (
                <p className="text-xs font-sans tracking-wide text-neutral-400 py-4">
                  Type to start searching our botanical elixirs...
                </p>
              )}
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";

interface ImageGalleryProps {
  images: string[];
  name: string;
}

export default function ImageGallery({ images, name }: ImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const displayImages = images && images.length > 0
    ? images
    : ["data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400'><rect width='400' height='400' fill='%23eaeaea'/></svg>"];

  return (
    <div className="space-y-4">
      {/* Main Image Container */}
      <div className="relative aspect-square w-full bg-neutral-50 dark:bg-neutral-950 rounded-sm overflow-hidden border border-neutral-200/40 dark:border-neutral-800/40 shadow-sm">
        <Image
          src={displayImages[activeIndex]}
          alt={`${name} view ${activeIndex + 1}`}
          fill
          sizes="(max-width: 1024px) 100vw, 600px"
          priority
          className="object-cover"
        />
      </div>

      {/* Thumbnails Row (Only if multiple exist) */}
      {displayImages.length > 1 && (
        <div className="flex gap-3 overflow-x-auto py-1">
          {displayImages.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`relative w-20 aspect-square rounded-sm overflow-hidden bg-neutral-100 dark:bg-neutral-900 border flex-shrink-0 transition-colors ${
                idx === activeIndex
                  ? "border-luxury-gold-400"
                  : "border-neutral-200 dark:border-neutral-800 hover:border-neutral-400"
              }`}
              aria-label={`View thumbnail ${idx + 1}`}
            >
              <Image
                src={img}
                alt={`${name} thumbnail ${idx + 1}`}
                fill
                sizes="80px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

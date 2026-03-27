"use client";

import { useState } from "react";
import Image from "next/image";

const categories = ["All", "Residential", "Commercial", "Interior", "Exterior"] as const;

type Category = (typeof categories)[number];

interface GalleryItem {
  id: number;
  src: string;
  alt: string;
  category: Exclude<Category, "All">;
}

const galleryItems: GalleryItem[] = [
  { id: 1, src: "https://picsum.photos/seed/paint1/600/400", alt: "Residential exterior painting", category: "Residential" },
  { id: 2, src: "https://picsum.photos/seed/paint2/600/400", alt: "Commercial office painting", category: "Commercial" },
  { id: 3, src: "https://picsum.photos/seed/paint3/600/400", alt: "Interior living room", category: "Interior" },
  { id: 4, src: "https://picsum.photos/seed/paint4/600/400", alt: "Exterior house painting", category: "Exterior" },
  { id: 5, src: "https://picsum.photos/seed/paint5/600/400", alt: "Residential bedroom", category: "Residential" },
  { id: 6, src: "https://picsum.photos/seed/paint6/600/400", alt: "Commercial retail space", category: "Commercial" },
  { id: 7, src: "https://picsum.photos/seed/paint7/600/400", alt: "Interior kitchen repaint", category: "Interior" },
  { id: 8, src: "https://picsum.photos/seed/paint8/600/400", alt: "Exterior fence painting", category: "Exterior" },
  { id: 9, src: "https://picsum.photos/seed/paint9/600/400", alt: "Residential bathroom", category: "Residential" },
  { id: 10, src: "https://picsum.photos/seed/paint10/600/400", alt: "Commercial warehouse", category: "Commercial" },
  { id: 11, src: "https://picsum.photos/seed/paint11/600/400", alt: "Interior hallway", category: "Interior" },
  { id: 12, src: "https://picsum.photos/seed/paint12/600/400", alt: "Exterior deck staining", category: "Exterior" },
];

export default function GalleryGrid() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filtered =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <div>
      {/* Category tabs */}
      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
              activeCategory === cat
                ? "bg-gold text-white"
                : "bg-white text-charcoal hover:bg-gold/10"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="group relative overflow-hidden rounded-lg shadow-md"
          >
            <Image
              src={item.src}
              alt={item.alt}
              width={600}
              height={400}
              className="h-64 w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100">
              <p className="p-4 text-sm font-medium text-white">{item.alt}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

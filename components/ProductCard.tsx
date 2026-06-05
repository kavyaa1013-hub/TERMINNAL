"use client";

import { useState } from "react";
import Image from "next/image";
import { Eye, ShoppingBag } from "lucide-react";
import type { Product } from "@/data/products";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const [hovered, setHovered] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <div
      className="group relative bg-card-bg border border-white/5 overflow-hidden card-hover cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
        {product.isNew && (
          <span className="bg-electric-blue text-white text-[10px] font-bold tracking-widest uppercase px-2 py-1">
            New
          </span>
        )}
        {product.isBestSeller && (
          <span className="bg-white text-black text-[10px] font-bold tracking-widest uppercase px-2 py-1">
            Best Seller
          </span>
        )}
      </div>

      {/* Image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-dark-gray">
        {!imageError ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className={`object-cover transition-transform duration-700 ${
              hovered ? "scale-110" : "scale-100"
            }`}
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-dark-gray">
            <span className="text-white/20 text-5xl font-black tracking-widest">T</span>
          </div>
        )}

        {/* Overlay on hover */}
        <div
          className={`absolute inset-0 bg-black/40 flex items-center justify-center gap-3 transition-all duration-300 ${
            hovered ? "opacity-100" : "opacity-0"
          }`}
        >
          <button
            aria-label="Quick view"
            className="w-10 h-10 bg-white text-black flex items-center justify-center hover:bg-electric-blue hover:text-white transition-colors duration-200"
          >
            <Eye size={16} />
          </button>
          <button
            aria-label="Add to cart"
            className="w-10 h-10 bg-electric-blue text-white flex items-center justify-center hover:bg-blue-glow transition-colors duration-200"
          >
            <ShoppingBag size={16} />
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-4 border-t border-white/5">
        <h3 className="text-white text-sm font-semibold tracking-wide truncate mb-1">
          {product.name}
        </h3>
        <p className="text-electric-blue text-sm font-bold">${product.price}</p>
      </div>

      {/* Blue bottom accent on hover */}
      <div
        className={`absolute bottom-0 left-0 h-0.5 bg-electric-blue transition-all duration-500 ${
          hovered ? "w-full" : "w-0"
        }`}
      />
    </div>
  );
}

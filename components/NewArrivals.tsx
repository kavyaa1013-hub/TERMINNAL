"use client";

import { newArrivals } from "@/data/products";
import ProductCard from "./ProductCard";
import { ArrowRight } from "lucide-react";

export default function NewArrivals() {
  return (
    <section className="py-24 section-padding bg-dark-gray">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
          <div>
            <p className="text-electric-blue text-xs font-bold tracking-[0.4em] uppercase mb-3">
              Just Dropped
            </p>
            <h2 className="text-4xl md:text-5xl font-black tracking-wide text-white blue-line">
              New Arrivals
            </h2>
          </div>
          <a
            href="#shop"
            className="flex items-center gap-2 text-sm font-bold tracking-widest uppercase text-white/50 hover:text-electric-blue transition-colors duration-200 group"
          >
            View All
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
          </a>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

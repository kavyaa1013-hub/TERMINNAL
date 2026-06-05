"use client";

import { bestSellers } from "@/data/products";
import ProductCard from "./ProductCard";
import { ArrowRight, TrendingUp } from "lucide-react";

export default function BestSellers() {
  return (
    <section className="py-24 section-padding bg-black">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
          <div>
            <p className="text-electric-blue text-xs font-bold tracking-[0.4em] uppercase mb-3 flex items-center gap-2">
              <TrendingUp size={14} />
              Most Wanted
            </p>
            <h2 className="text-4xl md:text-5xl font-black tracking-wide text-white blue-line">
              Best Sellers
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
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Stats bar */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5">
          {[
            { number: "10K+", label: "Happy Customers" },
            { number: "500+", label: "Products" },
            { number: "50+", label: "Countries Shipped" },
            { number: "4.9★", label: "Average Rating" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-dark-gray px-6 py-8 text-center group hover:bg-electric-blue/5 transition-colors duration-300"
            >
              <p className="text-3xl md:text-4xl font-black text-electric-blue mb-2 group-hover:scale-110 transition-transform duration-300">
                {stat.number}
              </p>
              <p className="text-white/40 text-xs font-bold tracking-[0.2em] uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

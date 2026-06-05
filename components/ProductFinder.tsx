"use client";

import { useState } from "react";
import { products } from "@/data/products";
import ProductCard from "./ProductCard";
import { ChevronRight } from "lucide-react";

type MainCategory = "clothing" | "jewelry" | null;
type Gender = "men" | "women" | "unisex";

const clothingSubcategories: Record<Gender, { label: string; value: string }[]> = {
  men: [
    { label: "All Men's", value: "all" },
    { label: "T-Shirts", value: "t-shirts" },
    { label: "Hoodies", value: "hoodies" },
    { label: "Jackets", value: "jackets" },
    { label: "Pants", value: "pants" },
  ],
  women: [
    { label: "All Women's", value: "all" },
    { label: "Tops", value: "tops" },
    { label: "Hoodies", value: "hoodies" },
    { label: "Dresses", value: "dresses" },
    { label: "Bottoms", value: "bottoms" },
  ],
  unisex: [
    { label: "All Unisex", value: "all" },
    { label: "T-Shirts", value: "t-shirts" },
    { label: "Hoodies", value: "hoodies" },
    { label: "Jackets", value: "jackets" },
    { label: "Pants", value: "pants" },
  ],
};

const jewelrySubcategories = [
  { label: "All Jewelry", value: "all" },
  { label: "Rings", value: "rings" },
  { label: "Chains", value: "chains" },
  { label: "Bracelets", value: "bracelets" },
  { label: "Necklaces", value: "necklaces" },
  { label: "Earrings", value: "earrings" },
];

const genders: { label: string; value: Gender }[] = [
  { label: "Men", value: "men" },
  { label: "Women", value: "women" },
  { label: "Unisex", value: "unisex" },
];

export default function ProductFinder() {
  const [mainCat, setMainCat] = useState<MainCategory>(null);
  const [gender, setGender] = useState<Gender>("men");
  const [subcat, setSubcat] = useState("all");

  const handleMainCat = (cat: MainCategory) => {
    setMainCat(cat);
    setGender("men");
    setSubcat("all");
  };

  const handleGender = (g: Gender) => {
    setGender(g);
    setSubcat("all");
  };

  const filteredProducts = products.filter((p) => {
    if (!mainCat) return false;
    if (p.category !== mainCat) return false;
    if (mainCat === "clothing") {
      if (p.gender !== gender) return false;
      if (subcat !== "all" && p.subcategory !== subcat) return false;
    } else {
      if (subcat !== "all" && p.subcategory !== subcat) return false;
    }
    return true;
  });

  const currentSubcats =
    mainCat === "clothing"
      ? clothingSubcategories[gender]
      : mainCat === "jewelry"
      ? jewelrySubcategories
      : [];

  return (
    <section id="shop" className="py-24 section-padding bg-black">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-electric-blue text-xs font-bold tracking-[0.4em] uppercase mb-4">
            Browse
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-wide text-white blue-line-center">
            What Are You Looking For?
          </h2>
        </div>

        {/* Main Category Cards */}
        {!mainCat ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto animate-fade-up">
            {/* Clothing card */}
            <button
              onClick={() => handleMainCat("clothing")}
              className="group relative overflow-hidden aspect-[4/3] border border-white/10 hover:border-electric-blue/50 transition-all duration-500"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{
                  backgroundImage:
                    "url(https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=800&q=80)",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <div className="absolute inset-0 bg-electric-blue/0 group-hover:bg-electric-blue/10 transition-colors duration-500" />
              <div className="absolute inset-0 flex flex-col items-center justify-end p-8">
                <p className="text-white/60 text-xs font-bold tracking-[0.3em] uppercase mb-2">
                  Explore
                </p>
                <h3 className="text-4xl font-black tracking-widest text-white mb-4">
                  CLOTHING
                </h3>
                <div className="flex items-center gap-2 text-electric-blue text-sm font-bold tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                  Shop Now <ChevronRight size={16} />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-electric-blue group-hover:w-full transition-all duration-500" />
            </button>

            {/* Jewelry card */}
            <button
              onClick={() => handleMainCat("jewelry")}
              className="group relative overflow-hidden aspect-[4/3] border border-white/10 hover:border-electric-blue/50 transition-all duration-500"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{
                  backgroundImage:
                    "url(https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80)",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <div className="absolute inset-0 bg-electric-blue/0 group-hover:bg-electric-blue/10 transition-colors duration-500" />
              <div className="absolute inset-0 flex flex-col items-center justify-end p-8">
                <p className="text-white/60 text-xs font-bold tracking-[0.3em] uppercase mb-2">
                  Explore
                </p>
                <h3 className="text-4xl font-black tracking-widest text-white mb-4">
                  JEWELRY
                </h3>
                <div className="flex items-center gap-2 text-electric-blue text-sm font-bold tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                  Shop Now <ChevronRight size={16} />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-electric-blue group-hover:w-full transition-all duration-500" />
            </button>
          </div>
        ) : (
          <div className="animate-fade-up">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 mb-10 text-sm text-white/40">
              <button
                onClick={() => handleMainCat(null)}
                className="hover:text-electric-blue transition-colors duration-200 font-medium"
              >
                All
              </button>
              <ChevronRight size={14} />
              <span className="text-white font-semibold capitalize">{mainCat}</span>
              {mainCat === "clothing" && (
                <>
                  <ChevronRight size={14} />
                  <span className="text-white/70 capitalize">{gender}</span>
                </>
              )}
            </div>

            {/* Clothing: Gender tabs */}
            {mainCat === "clothing" && (
              <div className="flex gap-1 mb-6 border-b border-white/10">
                {genders.map((g) => (
                  <button
                    key={g.value}
                    onClick={() => handleGender(g.value)}
                    className={`px-6 py-3 text-sm font-bold tracking-widest uppercase transition-all duration-200 border-b-2 -mb-px ${
                      gender === g.value
                        ? "border-electric-blue text-electric-blue"
                        : "border-transparent text-white/40 hover:text-white"
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            )}

            {/* Subcategory filter pills */}
            <div className="flex flex-wrap gap-3 mb-10">
              {currentSubcats.map((s) => (
                <button
                  key={s.value}
                  onClick={() => setSubcat(s.value)}
                  className={`px-4 py-2 text-xs font-bold tracking-widest uppercase border transition-all duration-200 ${
                    subcat === s.value
                      ? "bg-electric-blue border-electric-blue text-white"
                      : "border-white/20 text-white/50 hover:border-white hover:text-white"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            {/* Product grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 text-white/30">
                <p className="text-lg tracking-widest uppercase">No products found</p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

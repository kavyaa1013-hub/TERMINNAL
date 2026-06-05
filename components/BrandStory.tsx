"use client";

import Image from "next/image";

export default function BrandStory() {
  return (
    <section id="about" className="py-24 section-padding bg-dark-gray">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image side */}
          <div className="relative">
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80"
                alt="TERMINN brand story"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
            {/* Blue accent corner */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-r-2 border-b-2 border-electric-blue" />
            <div className="absolute -top-4 -left-4 w-24 h-24 border-l-2 border-t-2 border-electric-blue" />

            {/* Floating stat */}
            <div className="absolute bottom-8 left-8 bg-black/90 border border-electric-blue/30 p-6 backdrop-blur-sm">
              <p className="text-electric-blue text-4xl font-black mb-1">2019</p>
              <p className="text-white/50 text-xs tracking-widest uppercase font-bold">Founded</p>
            </div>
          </div>

          {/* Text side */}
          <div>
            <p className="text-electric-blue text-xs font-bold tracking-[0.4em] uppercase mb-6">
              Our Story
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-wide text-white mb-8 leading-tight blue-line">
              Born From<br />
              <span className="text-gradient-blue">Rebellion</span>
            </h2>
            <div className="space-y-5 text-white/60 leading-relaxed">
              <p>
                TERMINN was born in 2019 from a simple truth: luxury and street culture were never meant to be separate worlds. We exist in the space between — where high craftsmanship meets raw authenticity.
              </p>
              <p>
                Every piece we create is a statement. From our hand-selected fabrics to our precision-crafted jewelry, we obsess over every detail so you don&apos;t have to compromise between looking elite and feeling free.
              </p>
              <p>
                Built beyond limits means pushing past what&apos;s expected — in design, in quality, in what streetwear can be.
              </p>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a href="#shop" className="btn-primary inline-block text-center">
                Shop the Vision
              </a>
              <a href="#contact" className="btn-outline inline-block text-center">
                Get in Touch
              </a>
            </div>

            {/* Values */}
            <div className="mt-12 grid grid-cols-3 gap-6 pt-12 border-t border-white/10">
              {[
                { icon: "⚡", label: "Innovation" },
                { icon: "◈", label: "Craftsmanship" },
                { icon: "∞", label: "Authenticity" },
              ].map((v) => (
                <div key={v.label} className="text-center">
                  <p className="text-electric-blue text-2xl mb-2">{v.icon}</p>
                  <p className="text-white/50 text-xs font-bold tracking-widest uppercase">
                    {v.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

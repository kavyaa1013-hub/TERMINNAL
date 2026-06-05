"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const videoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const onScroll = () => {
      const y = window.scrollY;
      el.style.transform = `translateY(${y * 0.4}px)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div ref={videoRef} className="absolute inset-0 will-change-transform">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" />
      </div>

      {/* Blue accent lines */}
      <div className="absolute left-0 top-1/4 w-px h-48 bg-gradient-to-b from-transparent via-electric-blue to-transparent opacity-60" />
      <div className="absolute right-0 top-1/3 w-px h-48 bg-gradient-to-b from-transparent via-electric-blue to-transparent opacity-60" />

      {/* Content */}
      <div className="relative z-10 text-center section-padding w-full">
        <div className="max-w-5xl mx-auto">
          {/* Pre-label */}
          <p
            className="text-electric-blue text-xs font-bold tracking-[0.4em] uppercase mb-6 animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            Premium Luxury Streetwear
          </p>

          {/* Main logo/title */}
          <h1
            className="text-[12vw] sm:text-[10vw] md:text-[8vw] lg:text-[7vw] font-black tracking-[0.2em] text-white leading-none mb-6 animate-fade-up"
            style={{ animationDelay: "0.4s" }}
          >
            TERMINN
          </h1>

          {/* Tagline */}
          <div className="flex items-center justify-center gap-4 mb-8 animate-fade-up" style={{ animationDelay: "0.6s" }}>
            <div className="h-px w-16 bg-electric-blue" />
            <p className="text-xl sm:text-2xl md:text-3xl font-light tracking-[0.3em] text-white/90 uppercase">
              Built Beyond Limits
            </p>
            <div className="h-px w-16 bg-electric-blue" />
          </div>

          <p
            className="text-white/50 text-sm sm:text-base tracking-widest max-w-xl mx-auto mb-12 animate-fade-up"
            style={{ animationDelay: "0.8s" }}
          >
            Crafted for those who refuse to conform. Every piece tells a story of rebellion and refinement.
          </p>

          {/* CTAs */}
          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up"
            style={{ animationDelay: "1s" }}
          >
            <a
              href="#shop"
              className="btn-primary inline-block animate-glow-pulse"
            >
              Explore Collection
            </a>
            <a href="#about" className="btn-outline inline-block">
              Our Story
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <p className="text-white/30 text-xs tracking-[0.3em] uppercase">Scroll</p>
          <div className="w-px h-12 bg-gradient-to-b from-electric-blue to-transparent" />
        </div>
      </div>
    </section>
  );
}

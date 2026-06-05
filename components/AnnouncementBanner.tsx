"use client";

import { useState } from "react";
import { X } from "lucide-react";

const messages = [
  "NEW DROP: SS25 COLLECTION — AVAILABLE NOW",
  "FREE SHIPPING ON ORDERS OVER $200",
  "USE CODE TERMINN10 FOR 10% OFF YOUR FIRST ORDER",
  "LIMITED EDITION: OBSIDIAN SIGNET RING — ONLY 50 PIECES",
];

export default function AnnouncementBanner() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="relative bg-electric-blue text-white overflow-hidden z-40">
      <div className="flex items-center overflow-hidden py-3 px-12">
        <div className="flex animate-marquee whitespace-nowrap gap-16">
          {[...messages, ...messages].map((msg, i) => (
            <span key={i} className="text-xs font-bold tracking-[0.2em] uppercase flex items-center gap-4">
              {msg}
              <span className="w-1 h-1 rounded-full bg-white/60" />
            </span>
          ))}
        </div>
      </div>
      <button
        onClick={() => setVisible(false)}
        aria-label="Close announcement"
        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors"
      >
        <X size={16} />
      </button>
    </div>
  );
}

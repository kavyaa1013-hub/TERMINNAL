"use client";

import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1000);
  };

  return (
    <section className="py-24 section-padding relative overflow-hidden bg-black">
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full bg-electric-blue/5 blur-[120px]" />
      </div>

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <p className="text-electric-blue text-xs font-bold tracking-[0.4em] uppercase mb-4">
          Stay Connected
        </p>
        <h2 className="text-4xl md:text-5xl font-black tracking-wide text-white mb-4">
          First to Know.<br />First to Drop.
        </h2>
        <p className="text-white/40 mb-10 tracking-wide max-w-md mx-auto">
          Subscribe to get early access to new drops, exclusive offers, and insider updates from TERMINN.
        </p>

        {submitted ? (
          <div className="flex items-center justify-center gap-3 text-electric-blue animate-fade-up">
            <CheckCircle size={24} />
            <p className="text-lg font-semibold tracking-wide">
              You&apos;re in. Welcome to TERMINN.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-0 max-w-lg mx-auto"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              className="flex-1 bg-white/5 border border-white/20 text-white placeholder-white/20 px-6 py-4 text-sm outline-none focus:border-electric-blue transition-colors duration-200 sm:border-r-0"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-electric-blue text-white px-8 py-4 font-bold tracking-widest uppercase text-sm flex items-center justify-center gap-2 hover:bg-blue-glow transition-colors duration-200 disabled:opacity-60 whitespace-nowrap"
            >
              {loading ? (
                <span className="animate-spin w-4 h-4 border-2 border-white/30 border-t-white rounded-full" />
              ) : (
                <>
                  Subscribe <Send size={14} />
                </>
              )}
            </button>
          </form>
        )}

        <p className="mt-4 text-white/20 text-xs tracking-wide">
          No spam. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}

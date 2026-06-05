import { Instagram, Twitter, Youtube } from "lucide-react";

const footerLinks = {
  Shop: ["Clothing", "Jewelry", "New Arrivals", "Best Sellers", "Sale"],
  Company: ["About Us", "Brand Story", "Sustainability", "Press", "Careers"],
  Support: ["FAQ", "Shipping & Returns", "Size Guide", "Track Order", "Contact Us"],
};

export default function Footer() {
  return (
    <footer id="contact" className="bg-black border-t border-white/5">
      <div className="section-padding py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
            {/* Brand col */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-1 mb-4">
                <span className="text-2xl font-black tracking-[0.25em] text-white">TERMINN</span>
                <span className="w-1.5 h-1.5 rounded-full bg-electric-blue" />
              </div>
              <p className="text-white/40 text-sm leading-relaxed mb-6 max-w-xs">
                Premium luxury streetwear and jewelry. Built beyond limits for those who refuse to conform.
              </p>
              <div className="flex gap-4">
                {[
                  { icon: Instagram, label: "Instagram" },
                  { icon: Twitter, label: "Twitter/X" },
                  { icon: Youtube, label: "YouTube" },
                ].map(({ icon: Icon, label }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className="w-9 h-9 border border-white/10 flex items-center justify-center text-white/40 hover:border-electric-blue hover:text-electric-blue transition-all duration-200"
                  >
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </div>

            {/* Link columns */}
            {Object.entries(footerLinks).map(([heading, links]) => (
              <div key={heading}>
                <h4 className="text-white text-xs font-bold tracking-[0.25em] uppercase mb-5">
                  {heading}
                </h4>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-white/40 text-sm hover:text-electric-blue transition-colors duration-200"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white/20 text-xs tracking-wide">
              © {new Date().getFullYear()} TERMINN. All rights reserved.
            </p>
            <div className="flex gap-6">
              {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-white/20 text-xs hover:text-white/50 transition-colors duration-200"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

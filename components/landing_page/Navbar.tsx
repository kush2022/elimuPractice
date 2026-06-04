"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, ArrowRight, Menu, X } from "lucide-react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-light-gray/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-coral flex items-center justify-center text-white">
              <BookOpen size={20} strokeWidth={2.5} />
            </div>
            <span className="font-[family-name:var(--font-heading)] text-xl lg:text-2xl font-bold text-charcoal">
              Elimu<span className="text-coral">Practice</span>
            </span>
          </div>

          <ul className="hidden md:flex items-center gap-8">
            {["How it Works", "Curriculum", "Resources", "About"].map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase().replace(/\s/g, "-")}`}
                  className="text-sm font-semibold text-charcoal/80 hover:text-coral transition-colors"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:flex items-center gap-4">
            <a
              href="#"
              className="text-sm font-semibold text-charcoal hover:text-coral transition-colors"
            >
              Log In
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 bg-coral hover:bg-coral-light text-white text-sm font-bold px-5 py-2.5 rounded-xl transition-colors shadow-lg shadow-coral/20"
            >
              Get Started
              <ArrowRight size={16} />
            </a>
          </div>

          <button
            className="md:hidden p-2 text-charcoal"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="md:hidden bg-white border-t border-light-gray/60 px-4 py-4 space-y-3"
        >
          {["How it Works", "Curriculum", "Resources", "About"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s/g, "-")}`}
              className="block text-sm font-semibold text-charcoal/80 py-2"
              onClick={() => setMobileOpen(false)}
            >
              {item}
            </a>
          ))}
          <div className="pt-3 border-t border-light-gray/60 flex flex-col gap-3">
            <a href="#" className="text-sm font-semibold text-charcoal py-2">
              Log In
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center gap-2 bg-coral text-white text-sm font-bold px-5 py-2.5 rounded-xl"
            >
              Get Started <ArrowRight size={16} />
            </a>
          </div>
        </motion.div>
      )}
    </nav>
  );
}

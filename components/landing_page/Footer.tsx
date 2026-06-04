"use client";

import { BookOpen } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-light-gray/60 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-coral flex items-center justify-center text-white">
                <BookOpen size={20} strokeWidth={2.5} />
              </div>
              <span className="font-[family-name:var(--font-heading)] text-xl font-bold text-charcoal">
                Elimu<span className="text-coral">Practice</span>
              </span>
            </div>
            <p className="text-sm text-medium-gray leading-relaxed max-w-xs mb-6">
              Kenya&apos;s most trusted revision platform for CBC &amp; CBE learners. Practice
              smarter, score higher, build confidence.
            </p>
            <div className="flex gap-3">
              {["Twitter", "Facebook", "Instagram", "LinkedIn"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-9 h-9 rounded-xl bg-light-blue-bg flex items-center justify-center text-medium-gray hover:bg-coral hover:text-white transition-colors"
                >
                  <span className="text-[10px] font-bold">{social[0]}</span>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-charcoal mb-4 text-sm">Product</h4>
            <ul className="space-y-3">
              {["For Learners", "For Teachers", "For Parents", "Pricing", "Schools"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-medium-gray hover:text-coral transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-charcoal mb-4 text-sm">Curriculum</h4>
            <ul className="space-y-3">
              {["Pre-Primary", "Lower Primary", "Upper Primary", "Junior Secondary", "Senior School"].map(
                (item) => (
                  <li key={item}>
                    <a href="#" className="text-sm text-medium-gray hover:text-coral transition-colors">
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-charcoal mb-4 text-sm">Company</h4>
            <ul className="space-y-3">
              {["About Us", "Blog", "Careers", "Contact", "Privacy Policy"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-medium-gray hover:text-coral transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-light-gray/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-medium-gray">
            &copy; {new Date().getFullYear()} ElimuPractice. All rights reserved. Made with ❤️ in Kenya.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-medium-gray hover:text-charcoal transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-xs text-medium-gray hover:text-charcoal transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-xs text-medium-gray hover:text-charcoal transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

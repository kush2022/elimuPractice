"use client";

import { motion } from "framer-motion";
import { BookOpen, ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-charcoal-deep rounded-[2.5rem] overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-80 h-80 bg-coral/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-bright-blue/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3" />

          <div className="relative grid lg:grid-cols-2 gap-10 items-center p-10 lg:p-16">
            <div className="text-center lg:text-left">
              <span className="inline-block text-coral font-bold text-sm uppercase tracking-widest mb-4">
                Start Today
              </span>
              <h2 className="font-[family-name:var(--font-heading)] text-3xl lg:text-4xl font-bold text-white mb-4">
                Ready to Ace Your CBC Exams?
              </h2>
              <p className="text-white/70 leading-relaxed mb-8 max-w-md mx-auto lg:mx-0">
                Join thousands of Kenyan learners who are already practising smarter. It is free
                to start — no credit card required.
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                <a
                  href="#"
                  className="inline-flex items-center gap-2 bg-coral hover:bg-coral-light text-white font-bold px-7 py-3.5 rounded-2xl transition-all shadow-xl shadow-coral/20 hover:shadow-coral/30 hover:-translate-y-0.5"
                >
                  Create Free Account
                  <ArrowRight size={18} />
                </a>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold px-7 py-3.5 rounded-2xl transition-all border border-white/20"
                >
                  Contact Sales for Schools
                </a>
              </div>
            </div>

            <div className="hidden lg:flex justify-center">
              <div className="relative">
                <div className="w-64 h-64 rounded-full bg-gradient-to-br from-coral/30 to-bright-blue/30 flex items-center justify-center">
                  <div className="w-52 h-52 rounded-full bg-gradient-to-br from-coral/40 to-bright-blue/40 flex items-center justify-center">
                    <div className="w-40 h-40 rounded-full bg-charcoal-deep flex items-center justify-center border-2 border-white/10">
                      <BookOpen size={48} className="text-white" />
                    </div>
                  </div>
                </div>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0"
                >
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-coral rounded-full" />
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "./animations";

export default function StatsBanner() {
  return (
    <section className="bg-bright-blue relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-white rounded-full blur-3xl" />
      </div>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={staggerContainer}
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 text-center">
          {[
            { num: "50,000+", label: "Practice Questions" },
            { num: "12,000+", label: "Active Learners" },
            { num: "400+", label: "Kenyan Schools" },
            { num: "98%", label: "CBC Aligned" },
          ].map((stat, i) => (
            <motion.div key={i} variants={fadeInUp} className="space-y-2">
              <p className="font-[family-name:var(--font-heading)] text-3xl lg:text-4xl font-bold text-white">
                {stat.num}
              </p>
              <p className="text-sm font-medium text-white/80">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

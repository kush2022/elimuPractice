"use client";

import { motion } from "framer-motion";
import { Star, Zap, Play, CheckCircle2, Trophy, ArrowRight } from "lucide-react";
import { fadeInUp, staggerContainer } from "./animations";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-coral-bg rounded-full blur-3xl opacity-60 -translate-y-1/2 translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-bright-blue-bg rounded-full blur-3xl opacity-50 translate-y-1/3 -translate-x-1/4" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 lg:pt-20 pb-16 lg:pb-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="relative z-10"
          >
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 bg-coral-bg text-coral text-xs font-bold px-4 py-2 rounded-full mb-6"
            >
              <Star size={14} fill="currentColor" />
              #1 CBC Revision Platform in Kenya
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl lg:text-6xl font-bold text-charcoal leading-[1.1] tracking-tight"
            >
              Master Your CBC Exams,{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-coral">One Question</span>
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 300 12"
                  fill="none"
                >
                  <path
                    d="M2 8C50 2 150 2 298 8"
                    stroke="#FF5A2E"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{" "}
              at a Time
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="mt-6 text-base lg:text-lg text-medium-gray leading-relaxed max-w-lg"
            >
              ElimuPractice gives Kenyan learners from PP1 to Senior School
              thousands of curriculum-aligned quizzes, instant feedback, and
              progress tracking — all built for the CBC &amp; CBE journey.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="#"
                className="inline-flex items-center gap-2 bg-coral hover:bg-coral-light text-white font-bold px-7 py-3.5 rounded-2xl transition-all shadow-xl shadow-coral/20 hover:shadow-coral/30 hover:-translate-y-0.5"
              >
                <Zap size={18} fill="currentColor" />
                Start Practicing Free
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 bg-white hover:bg-bright-blue-bg text-charcoal font-bold px-7 py-3.5 rounded-2xl transition-all border-2 border-light-gray hover:border-bright-blue-light/30"
              >
                <Play size={18} fill="currentColor" className="text-coral" />
                Watch Demo
              </a>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="mt-10 flex items-center gap-6 text-sm"
            >
              <div className="flex -space-x-3">
                {["AK", "JM", "LN", "BW"].map((n, i) => (
                  <div
                    key={n}
                    className="w-10 h-10 rounded-full border-2 border-white text-white text-xs font-bold flex items-center justify-center"
                    style={{ backgroundColor: i % 2 === 0 ? "#FF5A2E" : "#2563EB" }}
                  >
                    {n}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-amber-500">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={14} fill="currentColor" />
                  ))}
                  <span className="text-charcoal font-bold ml-1">4.9</span>
                </div>
                <p className="text-medium-gray">
                  Trusted by <strong className="text-charcoal">12,000+</strong> learners
                </p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute inset-0 bg-coral/10 rounded-[2.5rem] rotate-3" />
              <div className="absolute inset-0 bg-bright-blue/10 rounded-[2.5rem] -rotate-3" />
              <div className="relative bg-white rounded-[2.5rem] border border-light-gray/80 shadow-2xl shadow-charcoal/5 overflow-hidden">
                <img
                  src="/1780030777.png"
                  alt="Kenyan student studying"
                  className="w-full h-[420px] object-cover"
                />

                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-6 -left-8 bg-white rounded-2xl shadow-xl shadow-charcoal/10 p-4 border border-light-gray/50"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-green/10 text-green flex items-center justify-center">
                      <CheckCircle2 size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-medium-gray font-medium">Quiz Completed</p>
                      <p className="text-sm font-bold text-charcoal">Mathematics — Grade 6</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute bottom-8 -right-6 bg-white rounded-2xl shadow-xl shadow-charcoal/10 p-4 border border-light-gray/50"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-coral/10 text-coral flex items-center justify-center">
                      <Trophy size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-medium-gray font-medium">Weekly Streak</p>
                      <p className="text-sm font-bold text-charcoal">7 days 🔥</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="absolute top-1/2 -right-10 bg-bright-blue text-white rounded-xl shadow-lg px-3 py-2 text-xs font-bold"
                >
                  94% Score
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

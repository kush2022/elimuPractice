"use client";

import { motion } from "framer-motion";
import { Target, Zap, BarChart3, TrendingUp, CheckCircle2 } from "lucide-react";
import { fadeInUp, staggerContainer } from "./animations";

export default function Features() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.p
              variants={fadeInUp}
              className="text-bright-blue font-bold text-sm uppercase tracking-widest mb-3"
            >
              Why ElimuPractice
            </motion.p>
            <motion.h2
              variants={fadeInUp}
              className="font-[family-name:var(--font-heading)] text-3xl lg:text-4xl font-bold text-charcoal mb-6"
            >
              Learning That Sticks —{" "}
              <span className="text-coral">Fast, Fun & Effective</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-medium-gray mb-10 leading-relaxed">
              Our platform is designed around how Kenyan learners actually study: short bursts of
              practice, instant feedback, and rewards that keep motivation high.
            </motion.p>

            <motion.div variants={staggerContainer} className="space-y-6">
              {[
                {
                  icon: <Target size={22} />,
                  title: "CBC-Aligned Question Banks",
                  desc: "Every question is tagged to specific CBC learning outcomes and strands.",
                },
                {
                  icon: <Zap size={22} />,
                  title: "Instant Feedback & Explanations",
                  desc: "Learners see why an answer is right or wrong immediately — no waiting.",
                },
                {
                  icon: <BarChart3 size={22} />,
                  title: "Smart Progress Tracking",
                  desc: "Visual dashboards show strengths, weaknesses, and weekly growth trends.",
                },
                {
                  icon: <TrendingUp size={22} />,
                  title: "Gamified Learning Streaks",
                  desc: "Earn badges, maintain daily streaks, and compete on school leaderboards.",
                },
              ].map((feat, i) => (
                <motion.div key={i} variants={fadeInUp} className="flex gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-coral-bg text-coral flex items-center justify-center shrink-0 group-hover:bg-coral group-hover:text-white transition-colors">
                    {feat.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-charcoal mb-1">{feat.title}</h4>
                    <p className="text-sm text-medium-gray leading-relaxed">{feat.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative bg-light-blue-bg rounded-[2rem] p-8 lg:p-10 border border-light-gray/60">
              <div className="space-y-4">
                <div className="bg-white rounded-2xl p-5 border border-light-gray/60 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-coral bg-coral-bg px-3 py-1 rounded-full">
                      Mathematics &bull; Grade 6
                    </span>
                    <span className="text-xs text-medium-gray font-medium">Q3 of 10</span>
                  </div>
                  <p className="text-sm font-semibold text-charcoal mb-4">
                    A rectangular field measures 120 m by 80 m. What is its area in hectares?
                  </p>
                  <div className="space-y-2">
                    {["9,600 ha", "0.96 ha", "96 ha", "960 ha"].map((opt, i) => (
                      <div
                        key={i}
                        className={`flex items-center gap-3 p-3 rounded-xl text-sm font-medium transition-colors ${
                          i === 1
                            ? "bg-green/10 text-green border border-green/20"
                            : "bg-light-blue-bg text-charcoal border border-transparent hover:border-light-gray"
                        }`}
                      >
                        <div
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center text-[10px] font-bold ${
                            i === 1 ? "border-green" : "border-light-gray-alt"
                          }`}
                        >
                          {i === 1 && <CheckCircle2 size={12} />}
                        </div>
                        {opt}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-light-gray/60 shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-bold text-charcoal">Weekly Progress</span>
                    <span className="text-xs font-bold text-green">+12% vs last week</span>
                  </div>
                  <div className="flex items-end gap-2 h-24">
                    {[40, 55, 45, 70, 60, 85, 78].map((h, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center gap-1">
                        <div
                          className="w-full rounded-t-md bg-coral/20 relative overflow-hidden"
                          style={{ height: `${h}%` }}
                        >
                          <motion.div
                            initial={{ height: 0 }}
                            whileInView={{ height: "100%" }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: i * 0.1 }}
                            className="absolute bottom-0 left-0 right-0 bg-coral rounded-t-md"
                          />
                        </div>
                        <span className="text-[10px] text-medium-gray font-medium">
                          {["M", "T", "W", "T", "F", "S", "S"][i]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

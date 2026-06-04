"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "./animations";

export default function Curriculum() {
  return (
    <section id="curriculum" className="py-20 lg:py-28 bg-coral-bg/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <motion.p
            variants={fadeInUp}
            className="text-coral font-bold text-sm uppercase tracking-widest mb-3"
          >
            Full CBC Coverage
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="font-[family-name:var(--font-heading)] text-3xl lg:text-4xl font-bold text-charcoal"
          >
            Every Stage,{" "}
            <span className="text-coral">Every Subject</span>
          </motion.h2>
          <motion.p variants={fadeInUp} className="mt-4 text-medium-gray">
            From Pre-Primary to Junior Secondary and beyond — our question banks grow with your
            learner.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {[
            {
              stage: "Pre-Primary",
              grades: "PP1 — PP2",
              subjects: "Language, Maths, Environmental Activities",
              color: "bg-purple/10 text-purple border-purple/20",
              dot: "bg-purple",
            },
            {
              stage: "Lower Primary",
              grades: "Grade 1 — 3",
              subjects: "Literacy, Numeracy, Hygiene, Creative Arts",
              color: "bg-green/10 text-green border-green/20",
              dot: "bg-green",
            },
            {
              stage: "Upper Primary",
              grades: "Grade 4 — 6",
              subjects: "Maths, English, Science, SST, CRE/IRE, Arts",
              color: "bg-coral/10 text-coral border-coral/20",
              dot: "bg-coral",
            },
            {
              stage: "Junior Secondary",
              grades: "Grade 7 — 9",
              subjects: "Integrated Science, Humanities, Pre-Technical, Languages",
              color: "bg-bright-blue/10 text-bright-blue border-bright-blue/20",
              dot: "bg-bright-blue",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              whileHover={{ y: -4 }}
              className="bg-white rounded-3xl border border-light-gray/80 p-6 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className={`w-3 h-3 rounded-full ${item.dot}`} />
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${item.color}`}>
                  {item.stage}
                </span>
              </div>
              <p className="font-[family-name:var(--font-heading)] text-2xl font-bold text-charcoal mb-2">
                {item.grades}
              </p>
              <p className="text-sm text-medium-gray leading-relaxed">{item.subjects}</p>
              <div className="mt-5 pt-4 border-t border-light-gray/60 flex items-center justify-between">
                <span className="text-xs font-semibold text-medium-gray">Questions available</span>
                <span className="text-sm font-bold text-charcoal">
                  {["2,400+", "5,100+", "8,300+", "6,200+"][i]}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

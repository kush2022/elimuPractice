"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { fadeInUp, staggerContainer } from "./animations";

export default function Testimonials() {
  return (
    <section className="py-20 lg:py-28 bg-peach">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <motion.p variants={fadeInUp} className="text-coral font-bold text-sm uppercase tracking-widest mb-3">
            Testimonials
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="font-[family-name:var(--font-heading)] text-3xl lg:text-4xl font-bold text-charcoal"
          >
            Loved by Learners,{" "}
            <span className="text-bright-blue">Teachers & Parents</span>
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid md:grid-cols-3 gap-6"
        >
          {[
            {
              name: "Amina K.",
              role: "Grade 6 Learner, Nairobi",
              text: "I used to hate revising for exams, but ElimuPractice makes it feel like a game. I love earning badges and seeing my streak grow!",
              rating: 5,
              color: "bg-coral",
            },
            {
              name: "Mr. James Mwangi",
              role: "Maths Teacher, Kiambu County",
              text: "The progress dashboards helped me identify exactly which learners were struggling with fractions. My class average went up by 18%.",
              rating: 5,
              color: "bg-bright-blue",
            },
            {
              name: "Grace Ochieng",
              role: "Parent, Kisumu",
              text: "I can finally see what my son is learning every week. The reports are simple and the app works great even on my older phone.",
              rating: 5,
              color: "bg-green",
            },
          ].map((t, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              whileHover={{ y: -4 }}
              className="bg-white rounded-3xl p-8 border border-light-gray/60 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, s) => (
                  <Star key={s} size={16} className="text-amber-500" fill="currentColor" />
                ))}
              </div>
              <p className="text-sm text-charcoal/80 leading-relaxed mb-6">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div
                  className={`w-11 h-11 rounded-full ${t.color} text-white flex items-center justify-center text-sm font-bold`}
                >
                  {t.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .substring(0, 2)}
                </div>
                <div>
                  <p className="text-sm font-bold text-charcoal">{t.name}</p>
                  <p className="text-xs text-medium-gray">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

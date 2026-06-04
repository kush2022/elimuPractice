"use client";

import { motion } from "framer-motion";
import { Brain, GraduationCap, Users, CheckCircle2 } from "lucide-react";
import { fadeInUp, staggerContainer } from "./animations";

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 lg:py-28 bg-white">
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
            Built for Everyone
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="font-[family-name:var(--font-heading)] text-3xl lg:text-4xl font-bold text-charcoal"
          >
            Practice, Learn &amp;{" "}
            <span className="text-bright-blue">Grow</span>
          </motion.h2>
          <motion.p variants={fadeInUp} className="mt-4 text-medium-gray">
            Whether you are a learner revising for exams, a teacher creating assignments, or a
            parent tracking progress — we have got you covered.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid md:grid-cols-3 gap-8"
        >
          {[
            {
              icon: <Brain size={28} />,
              color: "bg-coral/10 text-coral",
              title: "For Learners",
              desc: "Access thousands of CBC-aligned quizzes across all subjects and grades. Get instant feedback and watch your scores climb.",
              features: ["Personalised revision paths", "Instant explanations", "Badges & streaks"],
            },
            {
              icon: <GraduationCap size={28} />,
              color: "bg-bright-blue/10 text-bright-blue",
              title: "For Teachers",
              desc: "Assign practice exercises to your class, track completion rates, and identify learning gaps in real time.",
              features: ["Class assignments", "Progress dashboards", "Weak-area reports"],
            },
            {
              icon: <Users size={28} />,
              color: "bg-green/10 text-green",
              title: "For Parents",
              desc: "Follow your child&rsquo;s learning journey with detailed progress reports. Celebrate wins and support growth areas.",
              features: ["Weekly reports", "Subject breakdowns", "Time-spent insights"],
            },
          ].map((card, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              whileHover={{ y: -6 }}
              className="group relative bg-white rounded-3xl border border-light-gray/80 p-8 hover:shadow-xl hover:shadow-charcoal/5 transition-all duration-300"
            >
              <div
                className={`w-14 h-14 rounded-2xl ${card.color} flex items-center justify-center mb-6`}
              >
                {card.icon}
              </div>
              <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold text-charcoal mb-3">
                {card.title}
              </h3>
              <p className="text-medium-gray text-sm leading-relaxed mb-6">{card.desc}</p>
              <ul className="space-y-2.5">
                {card.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2.5 text-sm text-charcoal/80">
                    <CheckCircle2 size={16} className="text-green shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

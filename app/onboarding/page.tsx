"use client";

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen, ChevronRight, ChevronLeft, Sparkles, Calculator,
  Globe, Library, FlaskConical, Palette, Sprout, Trophy,
  Heart, Languages, User, Smile, Stars, GraduationCap,
  ArrowRight,
} from "lucide-react";

const grades = [
  "Grade 1", "Grade 2", "Grade 3",
  "Grade 4", "Grade 5", "Grade 6",
  "Grade 7", "Grade 8", "Grade 9",
];

const subjects = [
  { label: "Mathematics", icon: <Calculator size={18} />, color: "bg-coral/10 text-coral" },
  { label: "English", icon: <BookOpen size={18} />, color: "bg-bright-blue/10 text-bright-blue" },
  { label: "Kiswahili", icon: <Library size={18} />, color: "bg-green/10 text-green" },
  { label: "Science & Tech", icon: <FlaskConical size={18} />, color: "bg-purple/10 text-purple" },
  { label: "Social Studies", icon: <Globe size={18} />, color: "bg-amber-500/10 text-amber-600" },
  { label: "Creative Arts", icon: <Palette size={18} />, color: "bg-pink-500/10 text-pink-600" },
  { label: "Agriculture & Home Science", icon: <Sprout size={18} />, color: "bg-emerald-500/10 text-emerald-600" },
  { label: "Physical Education", icon: <Trophy size={18} />, color: "bg-orange-500/10 text-orange-600" },
  { label: "Religious Education", icon: <Heart size={18} />, color: "bg-indigo-500/10 text-indigo-600" },
];

const languages = [
  { code: "en", label: "English", desc: "All content in English" },
  { code: "sw", label: "Kiswahili", desc: "Maudhui yote kwa Kiswahili" },
  { code: "both", label: "Both (Bilingual)", desc: "Switch between English & Kiswahili" },
];

const stepIcons = [
  <Sparkles size={14} key="welcome" />, <User size={14} key="name" />,
  <GraduationCap size={14} key="grade" />, <BookOpen size={14} key="subjects" />,
  <Languages size={14} key="language" />, <Smile size={14} key="ready" />,
];

const stepLabels = ["Welcome", "Name", "Grade", "Subjects", "Language", "Ready"];

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [grade, setGrade] = useState("");
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [language, setLanguage] = useState("");

  const canProceed = () => {
    switch (step) {
      case 1: return name.trim().length > 0;
      case 2: return grade !== "";
      case 3: return selectedSubjects.length > 0;
      case 4: return language !== "";
      default: return true;
    }
  };

  const toggleSubject = (label: string) => {
    setSelectedSubjects((prev) =>
      prev.includes(label) ? prev.filter((s) => s !== label) : [...prev, label]
    );
  };

  const handleNext = useCallback(() => {
    if (step < 5 && canProceed()) setStep((s) => s + 1);
  }, [step, canProceed]);

  const handleFinish = () => {
    const data = { name, grade, subjects: selectedSubjects, language };
    localStorage.setItem("elimu_onboarding", JSON.stringify(data));
    window.location.href = "/dashboard";
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        if (step < 5 && canProceed()) handleNext();
        else if (step === 5) handleFinish();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step, canProceed, handleNext]);

  return (
    <div className="min-h-dvh bg-gradient-to-br from-amber-50 via-white to-coral/5 flex flex-col items-center justify-center p-4">
      {/* Logo */}
      <div className="fixed top-6 left-6 flex items-center gap-2.5">
        <div className="w-8 h-8 flex items-center justify-center">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <path d="M16 2L30 16L16 30L2 16L16 2Z" fill="#FF5A2E" />
            <path d="M16 8L24 16L16 24L8 16L16 8Z" fill="white" />
          </svg>
        </div>
        <span className="font-[family-name:var(--font-heading)] text-lg font-bold text-charcoal">
          Elimu<span className="text-coral">Practice</span>
        </span>
      </div>

      {/* Decorative circles */}
      <div className="fixed top-20 right-10 w-64 h-64 rounded-full bg-coral/3 blur-3xl pointer-events-none" />
      <div className="fixed bottom-20 left-10 w-48 h-48 rounded-full bg-bright-blue/5 blur-3xl pointer-events-none" />

      {/* Card */}
      <div className="w-full max-w-lg relative">
        {/* Steps indicator */}
        <div className="flex items-center justify-center gap-1 mb-8">
          {stepLabels.map((label, i) => (
            <div key={i} className="flex items-center gap-1">
              {i > 0 && (
                <div className={`w-5 sm:w-8 h-0.5 rounded-full transition-colors duration-300 ${i <= step ? "bg-coral" : "bg-light-gray"}`} />
              )}
              <div className="flex flex-col items-center gap-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                    i <= step
                      ? "bg-coral text-white shadow-sm shadow-coral/20"
                      : "bg-light-gray/50 text-medium-gray"
                  }`}
                >
                  {i < step ? (
                    <Sparkles size={14} className="text-white" />
                  ) : (
                    stepIcons[i]
                  )}
                </div>
                <span className={`text-[10px] font-semibold leading-tight text-center max-w-12 transition-colors duration-300 ${
                  i === step ? "text-coral" : "text-medium-gray"
                }`}>
                  {label}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl shadow-lg border border-light-gray/40 p-6 sm:p-10">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div
                key="welcome"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.15, type: "spring", damping: 12, stiffness: 200 }}
                  className="w-24 h-24 rounded-3xl bg-gradient-to-br from-coral to-amber-500 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-coral/20"
                >
                  <BookOpen size={40} className="text-white" />
                </motion.div>
                <h1 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-bold text-charcoal leading-tight">
                  Welcome to <br />
                  <span className="text-coral">ElimuPractice</span>
                </h1>
                <p className="text-medium-gray mt-4 leading-relaxed max-w-sm mx-auto">
                  Your personal CBC revision companion. Practice at your own pace, track your progress, and master every subject with confidence.
                </p>
                <div className="flex items-center justify-center gap-3 mt-6 text-xs text-medium-gray">
                  {["CBC-aligned", "Self-paced", "Fun"].map((tag) => (
                    <span key={tag} className="px-3 py-1.5 rounded-full bg-peach text-coral font-semibold">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div
                key="name"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="w-16 h-16 rounded-2xl bg-bright-blue/10 flex items-center justify-center mb-5">
                  <User size={28} className="text-bright-blue" />
                </div>
                <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-charcoal">
                  What should we call you?
                </h2>
                <p className="text-medium-gray mt-2 text-sm">Enter your name so we can personalise your revision experience.</p>
                <div className="mt-6">
                  <label className="block text-xs font-semibold text-charcoal mb-2">Your name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Grace Wanjiku"
                    className="w-full px-5 py-4 rounded-2xl bg-light-blue border border-light-gray/60 text-charcoal text-sm placeholder:text-medium-gray outline-none focus:border-coral/50 focus:ring-2 focus:ring-coral/10 transition-all"
                    autoFocus
                  />
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="grade"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="w-16 h-16 rounded-2xl bg-green/10 flex items-center justify-center mb-5">
                  <GraduationCap size={28} className="text-green" />
                </div>
                <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-charcoal">
                  Which grade are you in?
                </h2>
                <p className="text-medium-gray mt-2 text-sm">We'll tailor every question to your level.</p>
                <div className="grid grid-cols-3 gap-2.5 mt-6">
                  {grades.map((g) => (
                    <button
                      key={g}
                      onClick={() => setGrade(g)}
                      className={`py-3.5 px-3 rounded-2xl text-sm font-semibold transition-all border ${
                        grade === g
                          ? "bg-coral text-white border-coral shadow-sm shadow-coral/20 scale-[1.02]"
                          : "bg-light-blue text-charcoal border-light-gray/40 hover:border-coral/30 hover:bg-white"
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="subjects"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="w-16 h-16 rounded-2xl bg-purple/10 flex items-center justify-center mb-5">
                  <BookOpen size={28} className="text-purple" />
                </div>
                <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-charcoal">
                  Pick your subjects
                </h2>
                <p className="text-medium-gray mt-2 text-sm">Choose the ones you want to practice — you can always change later.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-6 max-h-[320px] overflow-y-auto pr-1 scrollbar-thin">
                  {subjects.map((s) => {
                    const active = selectedSubjects.includes(s.label);
                    return (
                      <button
                        key={s.label}
                        onClick={() => toggleSubject(s.label)}
                        className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-semibold transition-all border text-left ${
                          active
                            ? "bg-coral text-white border-coral shadow-sm shadow-coral/20"
                            : "bg-light-blue text-charcoal border-light-gray/40 hover:border-coral/30 hover:bg-white"
                        }`}
                      >
                        <span className={active ? "text-white" : s.color.split(" ")[1]}>
                          {s.icon}
                        </span>
                        <span>{s.label}</span>
                      </button>
                    );
                  })}
                </div>
                {selectedSubjects.length > 0 && (
                  <motion.p
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xs text-medium-gray mt-3 text-center"
                  >
                    {selectedSubjects.length} subject{selectedSubjects.length > 1 ? "s" : ""} selected
                  </motion.p>
                )}
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="language"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="w-16 h-16 rounded-2xl bg-amber-500/10 flex items-center justify-center mb-5">
                  <Languages size={28} className="text-amber-600" />
                </div>
                <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-charcoal">
                  Choose your language
                </h2>
                <p className="text-medium-gray mt-2 text-sm">Pick how you'd like to see questions and explanations.</p>
                <div className="space-y-3 mt-6">
                  {languages.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => setLanguage(l.code)}
                      className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-left transition-all border ${
                        language === l.code
                          ? "bg-coral text-white border-coral shadow-sm shadow-coral/20"
                          : "bg-light-blue text-charcoal border-light-gray/40 hover:border-coral/30 hover:bg-white"
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold shrink-0 ${
                        language === l.code ? "bg-white/20" : "bg-white border border-light-gray/40"
                      }`}>
                        {l.code === "en" ? "EN" : l.code === "sw" ? "SW" : "EN/SW"}
                      </div>
                      <div>
                        <p className="font-bold text-sm">{l.label}</p>
                        <p className={`text-xs mt-0.5 ${language === l.code ? "text-white/70" : "text-medium-gray"}`}>
                          {l.desc}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 5 && (
              <motion.div
                key="ready"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="text-center"
              >
                <motion.div
                  initial={{ rotate: -15, scale: 0 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ type: "spring", damping: 10, stiffness: 150, delay: 0.1 }}
                  className="w-24 h-24 rounded-3xl bg-gradient-to-br from-green to-emerald-500 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green/20"
                >
                  <Stars size={44} className="text-white" />
                </motion.div>

                <div className="flex justify-center gap-1.5 mb-5">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + i * 0.08 }}
                      className="text-xl"
                    >
                      🎉
                    </motion.span>
                  ))}
                </div>

                <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-charcoal leading-tight">
                  You're all set,{" "}
                  <span className="text-coral">{name || "Learner"}</span>
                </h2>
                <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
                  <span className="px-3 py-1.5 rounded-full bg-coral/10 text-coral text-xs font-semibold">
                    {grade}
                  </span>
                  <span className="px-3 py-1.5 rounded-full bg-bright-blue/10 text-bright-blue text-xs font-semibold">
                    {selectedSubjects.length} subjects
                  </span>
                  <span className="px-3 py-1.5 rounded-full bg-green/10 text-green text-xs font-semibold">
                    {languages.find((l) => l.code === language)?.label}
                  </span>
                </div>
                <p className="text-medium-gray text-sm mt-5">
                  Your learning journey begins now!
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-light-gray/40">
            {step > 0 ? (
              <button
                onClick={() => setStep((s) => s - 1)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-medium-gray hover:text-charcoal transition-colors px-4 py-2.5 rounded-xl hover:bg-light-gray/20"
              >
                <ChevronLeft size={16} />
                Back
              </button>
            ) : (
              <div />
            )}

            {step < 5 ? (
              <button
                onClick={handleNext}
                disabled={!canProceed()}
                className={`inline-flex items-center gap-1.5 px-6 py-3 rounded-2xl text-sm font-bold transition-all ${
                  canProceed()
                    ? "bg-coral text-white hover:bg-coral-light shadow-sm shadow-coral/20 active:scale-[0.97]"
                    : "bg-light-gray/50 text-medium-gray cursor-not-allowed"
                }`}
              >
                {step === 0 ? "Get Started" : "Continue"}
                <ChevronRight size={16} />
              </button>
            ) : (
              <button
                onClick={handleFinish}
                className="inline-flex items-center gap-1.5 px-7 py-3.5 rounded-2xl bg-coral text-white text-sm font-bold hover:bg-coral-light shadow-md shadow-coral/20 transition-all active:scale-[0.97]"
              >
                Start Learning
                <ArrowRight size={16} />
              </button>
            )}
          </div>
        </div>

        <p className="text-center text-xs text-medium-gray mt-6 flex items-center justify-center gap-1.5">
          <span>Step {step + 1} of 6</span>
          <span className="w-1 h-1 rounded-full bg-light-gray" />
          <span>Press <kbd className="px-1.5 py-0.5 rounded bg-light-gray/50 text-[10px] font-semibold">Enter</kbd> to continue</span>
        </p>
      </div>
    </div>
  );
}

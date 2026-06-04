"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ArrowRight, Sparkles, ChevronLeft } from "lucide-react";
import { DATA } from "@/lib/revision-data";

function masteryColor(pct: number) {
  if (pct >= 80) return "#1A7A4A";
  if (pct >= 60) return "#1D4ED8";
  if (pct >= 40) return "#D97706";
  return "#DC2626";
}

const masteryLabels: Record<string, [string, string, string]> = {
  mastered: ["bg-green/10", "text-green", "Mastered"],
  progressing: ["bg-bright-blue/10", "text-bright-blue", "Progressing"],
  struggling: ["bg-red-50", "text-red-600", "Needs work"],
};

const diffStyles: Record<string, string> = {
  easy: "bg-green/10 text-green",
  medium: "bg-bright-blue/10 text-bright-blue",
  hard: "bg-red-50 text-red-600",
};

function SubjectIcon({ id }: { id: string }) {
  if (id === "maths") return <svg viewBox="0 0 24 24" stroke="#1D4ED8" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>;
  if (id === "science") return <svg viewBox="0 0 24 24" stroke="#1A7A4A" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M10 2v7.31" /><path d="M14 9.3V2" /><path d="M8.79 9.57a5 5 0 1 0 6.42 0" /><line x1="12" y1="2" x2="12" y2="9" /></svg>;
  if (id === "english") return <svg viewBox="0 0 24 24" stroke="#7C3AED" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" /></svg>;
  if (id === "kiswahili") return <svg viewBox="0 0 24 24" stroke="#D97706" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>;
  if (id === "social") return <svg viewBox="0 0 24 24" stroke="#0EA5E9" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>;
  return null;
}

type View = "subjects" | "strands" | "questions";

export default function RevisionPage() {
  const [grade, setGrade] = useState(6);
  const [view, setView] = useState<View>("subjects");
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [selectedStrandIdx, setSelectedStrandIdx] = useState<number | null>(null);
  const [selectedSubstrand, setSelectedSubstrand] = useState<string | null>(null);
  const [openStrands, setOpenStrands] = useState<Record<number, boolean>>({});
  const [answeredQs, setAnsweredQs] = useState<Record<string, number>>({});
  const [diffFilter, setDiffFilter] = useState("all");
  const grades = [6, 7, 8, 9];

  const subject = selectedSubject ? DATA[grade].subjects.find((s) => s.id === selectedSubject) : null;
  const strand = selectedStrandIdx !== null && subject?.strandList ? subject.strandList[selectedStrandIdx] : null;
  const ss = strand ? strand.substrands.find((s) => s.name === selectedSubstrand) : null;
  const allQs = strand && selectedSubstrand ? strand.questions?.[selectedSubstrand] ?? [] : [];
  const filteredQs = diffFilter === "all" ? allQs : allQs.filter((q) => q.diff === diffFilter);

  return (
    <div className="p-4 sm:p-6 lg:p-10 md:pl-6 lg:pl-10 pl-14 min-h-0 flex-1 overflow-y-auto">
      {/* Grade pills + back */}
      <div className="flex items-center gap-2 mb-6">
        {view !== "subjects" && (
          <button
            onClick={() => { if (view === "questions") { setView("strands"); setSelectedSubstrand(null); } else { setView("subjects"); setSelectedSubject(null); } }}
            className="w-8 h-8 rounded-lg border border-light-gray/60 flex items-center justify-center text-medium-gray hover:bg-white transition-colors shrink-0 shadow-sm"
          >
            <ChevronLeft size={16} />
          </button>
        )}
        <div className="flex gap-1.5">
          {grades.map((g) => (
            <button
              key={g}
              onClick={() => { setGrade(g); setView("subjects"); setSelectedSubject(null); setSelectedSubstrand(null); }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all shadow-sm ${
                grade === g
                  ? "bg-coral text-white border-coral"
                  : "bg-white text-medium-gray border-light-gray/60 hover:text-charcoal hover:border-coral/30"
              }`}
            >
              Grade {g}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {view === "subjects" && (
          <motion.div key="subjects" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
            <h1 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold text-charcoal leading-tight mb-1">
              Grade {grade} · All Subjects
            </h1>
            <p className="text-medium-gray text-sm mb-6">Select a subject to explore strands and sub-strands.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {DATA[grade].subjects.map((s) => (
                <button
                  key={s.id}
                  onClick={() => { setSelectedSubject(s.id); setOpenStrands({}); setView("strands"); }}
                  className="bg-white rounded-2xl p-5 text-left border border-light-gray/60 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: s.lightColor }}>
                      <SubjectIcon id={s.icon} />
                    </div>
                    <div className="min-w-0">
                      <p className="font-[family-name:var(--font-heading)] text-sm font-bold text-charcoal">{s.name}</p>
                      <p className="text-xs text-medium-gray">{s.strandList ? s.strandList.length : s.strands} strands</p>
                    </div>
                  </div>
                  <div className="h-1.5 bg-light-gray/50 rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${s.mastery}%`, background: s.color }} />
                  </div>
                  <p className="text-xs font-semibold mt-1.5" style={{ color: masteryColor(s.mastery) }}>{s.mastery}% mastery</p>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {view === "strands" && subject?.strandList && (
          <motion.div key="strands" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
            <h1 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold text-charcoal leading-tight mb-1">{subject.name}</h1>
            <p className="text-medium-gray text-sm mb-6">Grade {grade} · {subject.strandList.length} strands · {subject.mastery}% average mastery</p>
            <div className="space-y-3">
              {subject.strandList.map((st, idx) => {
                const open = openStrands[idx];
                return (
                  <div key={idx} className="bg-white rounded-2xl border border-light-gray/60 shadow-sm overflow-hidden">
                    <button
                      onClick={() => setOpenStrands((p) => ({ ...p, [idx]: !p[idx] }))}
                      className="w-full flex items-center gap-3.5 px-5 py-4 text-left hover:bg-light-gray/20 transition-colors"
                    >
                      <div className="w-8 h-8 rounded-lg bg-coral/10 text-coral flex items-center justify-center text-xs font-bold shrink-0">
                        {st.num}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-charcoal">{st.name}</p>
                        <p className="text-xs text-medium-gray">{st.substrands.length} sub-strands</p>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-sm font-bold" style={{ color: masteryColor(st.mastery) }}>{st.mastery}%</span>
                        <ChevronRight size={16} className={`text-medium-gray transition-transform duration-200 ${open ? "rotate-90" : ""}`} />
                      </div>
                    </button>
                    <AnimatePresence>
                      {open && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden border-t border-light-gray/40">
                          <div className="p-3 space-y-1.5">
                            {st.substrands.map((ssItem) => {
                              const [bg, fg, label] = masteryLabels[ssItem.status];
                              const hasQs = st.questions?.[ssItem.name]?.length > 0;
                              return (
                                <button
                                  key={ssItem.name}
                                  onClick={() => { setSelectedSubstrand(ssItem.name); setSelectedStrandIdx(idx); setDiffFilter("all"); setView("questions"); }}
                                  className="w-full flex items-center gap-3 px-4 py-3 bg-white border border-light-gray/40 rounded-xl text-left hover:border-coral/30 hover:shadow-sm transition-all"
                                >
                                  <div className="w-2 h-2 rounded-full shrink-0" style={{ background: masteryColor(ssItem.mastery) }} />
                                  <span className="text-sm text-charcoal flex-1 min-w-0">
                                    <span className="font-medium">{ssItem.name}</span>
                                    {hasQs && <span className="ml-1.5 text-xs text-coral">✦ questions</span>}
                                  </span>
                                  <div className="flex items-center gap-2 shrink-0 text-xs">
                                    <span className="text-medium-gray">{ssItem.qs} Qs</span>
                                    <span className="font-semibold" style={{ color: masteryColor(ssItem.mastery) }}>{ssItem.mastery}%</span>
                                    <span className={`px-2 py-0.5 rounded-full font-medium ${bg} ${fg}`}>{label}</span>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {view === "questions" && subject && strand && ss && (
          <motion.div key="questions" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
            <div className="flex items-start justify-between gap-4 mb-3">
              <div>
                <h1 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold text-charcoal leading-tight">{selectedSubstrand}</h1>
                <p className="text-medium-gray text-sm">{subject.name} · Strand {strand.num}: {strand.name}</p>
              </div>
              <button className="shrink-0 inline-flex items-center gap-1.5 bg-coral text-white text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-coral-light transition-colors shadow-sm shadow-coral/20">
                Start adaptive set
                <ArrowRight size={14} />
              </button>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              <span className="px-3 py-1 rounded-full bg-white border border-light-gray/60 shadow-sm text-xs text-medium-gray">Grade {grade}</span>
              <span className="px-3 py-1 rounded-full bg-white border border-light-gray/60 shadow-sm text-xs text-medium-gray">{ss.qs} questions in bank</span>
              <span className={`px-3 py-1 rounded-full text-xs font-medium border shadow-sm ${masteryLabels[ss.status][0]} ${masteryLabels[ss.status][1]} border-transparent`}>
                {ss.mastery}% mastery · {masteryLabels[ss.status][2]}
              </span>
            </div>

            <div className="flex gap-2 mb-5">
              {["all", "easy", "medium", "hard"].map((d) => (
                <button
                  key={d}
                  onClick={() => setDiffFilter(d)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all shadow-sm ${
                    diffFilter === d
                      ? "bg-coral text-white border-coral"
                      : "bg-white text-medium-gray border-light-gray/60 hover:border-coral/30"
                  }`}
                >
                  {d === "all" ? "All difficulties" : d.charAt(0).toUpperCase() + d.slice(1)}
                </button>
              ))}
            </div>

            {allQs.length === 0 ? (
              <div className="bg-white rounded-2xl border border-light-gray/60 shadow-sm p-10 text-center">
                <div className="w-12 h-12 rounded-xl bg-light-gray/30 flex items-center justify-center mx-auto mb-3">
                  <Sparkles size={20} className="text-medium-gray" />
                </div>
                <p className="text-sm font-semibold text-charcoal mb-1">Questions loading</p>
                <p className="text-xs text-medium-gray max-w-sm mx-auto">Sample questions for this sub-strand are shown only for highlighted sub-strands. The full bank is built by your content team.</p>
              </div>
            ) : filteredQs.length === 0 ? (
              <p className="text-sm text-medium-gray">No {diffFilter} questions for this sub-strand yet.</p>
            ) : (
              <div className="space-y-3">
                {filteredQs.map((q, i) => {
                  const key = `${grade}-${selectedSubject}-${selectedSubstrand}-${q.id}`;
                  const ans = answeredQs[key];
                  return (
                    <div
                      key={q.id}
                      className={`bg-white rounded-2xl p-5 border shadow-sm transition-all ${
                        ans !== undefined
                          ? ans === q.correct ? "border-green/30 border-l-[3px]" : "border-red-300/50 border-l-[3px] border-l-red-400"
                          : "border-light-gray/60 hover:shadow-md"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3 mb-3">
                        <span className="text-[11px] font-semibold text-medium-gray uppercase tracking-wider">Q{i + 1}</span>
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-0.5 rounded-full text-[11px] font-medium ${diffStyles[q.diff]}`}>{q.diff}</span>
                          {ans !== undefined && (
                            <span className={`px-2 py-0.5 rounded-full text-[11px] font-medium ${ans === q.correct ? "bg-green/10 text-green" : "bg-red-50 text-red-600"}`}>
                              {ans === q.correct ? "✓ Correct" : "✗ Wrong"}
                            </span>
                          )}
                        </div>
                      </div>
                      <p className="text-sm text-charcoal leading-relaxed mb-4">{q.text}</p>
                      {q.diagram && (
                        <div className="mb-4 flex justify-center" dangerouslySetInnerHTML={{ __html: q.diagram }} />
                      )}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.opts.map((opt, j) => {
                          let cls = "bg-light-gray/30 border border-light-gray/60 text-medium-gray hover:bg-coral/10 hover:border-coral/30 hover:text-coral";
                          if (ans !== undefined) {
                            if (j === q.correct) cls = "bg-green/10 border-green/40 text-green font-medium";
                            else if (j === ans && ans !== q.correct) cls = "bg-red-50 border-red-300/50 text-red-600";
                            cls += " cursor-default";
                          }
                          return (
                            <button
                              key={j}
                              onClick={() => { if (ans === undefined) { const k = `${grade}-${selectedSubject}-${selectedSubstrand}-${q.id}`; setAnsweredQs((p) => ({ ...p, [k]: j })); } }}
                              className={`px-4 py-2.5 rounded-xl text-sm text-left transition-all ${cls}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {ans !== undefined && (
                        <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="mt-4 p-3 rounded-xl bg-green/5 border border-green/20 text-xs text-green-700 leading-relaxed">
                          {q.explanation}
                        </motion.div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

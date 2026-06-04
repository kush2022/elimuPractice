"use client";

import { motion } from "framer-motion";
import {
  Search, Bell, MoreHorizontal, Plus, Sun,
  Sparkles, CheckCircle2, Clock, BookOpen,
} from "lucide-react";

function GeometricIcon({ type }: { type: string }) {
  if (type === "data") {
    return (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className="mb-4">
        <rect x="6" y="22" width="10" height="18" rx="2" fill="white" fillOpacity="0.25" />
        <rect x="19" y="12" width="10" height="28" rx="2" fill="white" fillOpacity="0.4" />
        <rect x="32" y="6" width="10" height="34" rx="2" fill="white" fillOpacity="0.55" />
        <circle cx="11" cy="44" r="2" fill="white" fillOpacity="0.5" />
        <circle cx="24" cy="44" r="2" fill="white" fillOpacity="0.5" />
        <circle cx="37" cy="44" r="2" fill="white" fillOpacity="0.5" />
      </svg>
    );
  }
  if (type === "graphic") {
    return (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className="mb-4">
        <circle cx="24" cy="24" r="14" stroke="white" strokeWidth="2" fill="white" fillOpacity="0.15" />
        <circle cx="24" cy="24" r="6" fill="white" fillOpacity="0.3" />
        <path d="M24 10L28 18H20L24 10Z" fill="white" fillOpacity="0.4" />
        <path d="M24 38L20 30H28L24 38Z" fill="white" fillOpacity="0.2" />
      </svg>
    );
  }
  if (type === "app") {
    return (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className="mb-4">
        <rect x="12" y="6" width="24" height="36" rx="4" stroke="white" strokeWidth="2" fill="white" fillOpacity="0.15" />
        <rect x="16" y="12" width="16" height="20" rx="1" fill="white" fillOpacity="0.25" />
        <circle cx="24" cy="38" r="2" fill="white" fillOpacity="0.5" />
        <line x1="20" y1="16" x2="28" y2="16" stroke="white" strokeWidth="1.5" strokeOpacity="0.4" />
        <line x1="20" y1="20" x2="26" y2="20" stroke="white" strokeWidth="1.5" strokeOpacity="0.4" />
      </svg>
    );
  }
  if (type === "strategy") {
    return (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className="mb-4">
        <path d="M24 6L30 18H18L24 6Z" fill="white" fillOpacity="0.3" />
        <rect x="20" y="22" width="8" height="18" rx="2" fill="white" fillOpacity="0.4" />
        <path d="M12 28L24 26L36 28L38 42H10L12 28Z" fill="white" fillOpacity="0.2" />
        <circle cx="24" cy="44" r="2" fill="white" fillOpacity="0.5" />
      </svg>
    );
  }
  return null;
}

function RingProgress({
  pct, color, trackColor = "#E5E7EB", size = 100, stroke = 7,
  label, detail, status, delay = 0,
}: {
  pct: number; color: string; trackColor?: string; size?: number; stroke?: number;
  label: string; detail: string; status?: string; delay?: number;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const o = c - (pct / 100) * c;
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={trackColor} strokeWidth={stroke} />
          <motion.circle
            cx={size / 2} cy={size / 2} r={r} fill="none"
            stroke={color} strokeWidth={stroke} strokeLinecap="round"
            strokeDasharray={c}
            initial={{ strokeDashoffset: c }}
            whileInView={{ strokeDashoffset: o }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-[family-name:var(--font-heading)] text-lg font-bold text-charcoal">{pct}%</span>
        </div>
      </div>
      <p className="font-bold text-sm text-charcoal">{label}</p>
      <p className="text-xs text-medium-gray">{detail}</p>
      {status && (
        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-medium-gray">
          {status}
        </span>
      )}
    </div>
  );
}

function CourseCard({ type, title, instructor, gradient }: { type: string; title: string; instructor: string; gradient: string }) {
  return (
    <div className={`shrink-0 w-[200px] rounded-2xl p-5 text-white ${gradient} cursor-pointer hover:-translate-y-1 transition-transform`}>
      <GeometricIcon type={type} />
      <p className="font-bold text-sm leading-tight mb-1">{title}</p>
      <p className="text-white/70 text-xs">{instructor}</p>
    </div>
  );
}

function AssignmentRow({ title, pct, time, due, done }: { title: string; pct: number; time: string; due: string; done: boolean }) {
  return (
    <div className="flex items-center gap-4 py-3 px-4 bg-white rounded-xl border border-light-gray/60">
      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${done ? "bg-green/10 text-green" : "bg-amber-500/10 text-amber-600"}`}>
        {done ? <CheckCircle2 size={16} /> : <Clock size={16} />}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-charcoal truncate">{title}</p>
        <div className="flex items-center gap-3 mt-1 text-[11px] text-medium-gray">
          <span>{time}</span>
          <span>Due {due}</span>
        </div>
      </div>
      <div className="w-20 sm:w-28 shrink-0 hidden sm:block">
        <div className="flex items-center gap-2">
          <div className="flex-1 h-2 bg-light-gray rounded-full overflow-hidden">
            <motion.div
              className={`h-full rounded-full ${done ? "bg-coral" : "bg-amber-500"}`}
              initial={{ width: 0 }}
              whileInView={{ width: `${pct}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
          <span className="text-xs font-bold text-charcoal shrink-0">{pct}%</span>
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <>
      <header className="bg-transparent px-4 sm:px-6 lg:px-10 md:pl-6 lg:pl-10 pl-14 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4 shrink-0">
        <div className="flex-1 max-w-md relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-medium-gray" />
          <input
            type="text"
            placeholder="Search courses, assignments..."
            className="w-full pl-10 pr-4 py-2 bg-white rounded-xl text-sm text-charcoal placeholder:text-medium-gray outline-none border border-light-gray/50 focus:border-coral/40 transition-colors shadow-sm"
          />
        </div>
        <div className="hidden md:flex items-center gap-2">
          {["Mathematics", "Sciences", "Languages"].map((cat) => (
            <button key={cat} className="px-4 py-1.5 rounded-full text-xs font-semibold bg-peach text-coral hover:bg-coral hover:text-white transition-colors">
              {cat}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1 sm:gap-3">
          <button className="p-2 rounded-xl text-medium-gray hover:bg-white transition-colors">
            <Sun size={18} />
          </button>
          <button className="p-2 rounded-xl text-medium-gray hover:bg-white transition-colors relative">
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-coral rounded-full" />
          </button>
          <a href="#" className="hidden sm:inline-flex items-center gap-2 bg-coral hover:bg-coral-light text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors shadow-sm shadow-coral/20">
            <Plus size={14} />
            <span className="hidden lg:inline">Add New Board</span>
            <span className="inline lg:hidden">New</span>
          </a>
        </div>
      </header>

      <div className="flex-1 flex gap-6 p-4 sm:p-6 lg:p-10 overflow-auto">
        <div className="flex-1 min-w-0 space-y-6 sm:space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="font-[family-name:var(--font-heading)] text-3xl lg:text-4xl font-bold text-charcoal leading-tight flex items-center gap-2">
              Hi, Michael!
              <Sparkles size={24} className="text-amber-500" />
            </h1>
            <p className="text-medium-gray mt-2">What do you want to learn today?</p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4 lg:gap-8 bg-white rounded-2xl p-4 sm:p-6 lg:p-8 border border-light-gray/60 shadow-sm"
          >
            <RingProgress pct={90} color="#FF5A2E" label="Marketing" detail="All assignments done" />
            <RingProgress pct={60} color="#F59E0B" label="Typography" detail="2 assignments left" delay={0.15} />
            <RingProgress pct={30} color="#6B7280" label="Colors" detail="4 assignments left" delay={0.3} />
          </motion.div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-[family-name:var(--font-heading)] text-lg font-bold text-charcoal">Your Courses</h2>
              <a href="#" className="text-xs font-semibold text-coral hover:underline">View all</a>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-2 -mx-2 px-2">
              <CourseCard type="data" title="Data Research" instructor="Grace Akinyi" gradient="bg-gradient-to-br from-coral to-coral-light" />
              <CourseCard type="graphic" title="Graphic Design" instructor="James Mwangi" gradient="bg-gradient-to-br from-bright-blue to-blue-600" />
              <CourseCard type="app" title="App Design" instructor="Faith Wanjiku" gradient="bg-gradient-to-br from-green to-emerald-600" />
              <CourseCard type="strategy" title="Strategy" instructor="Peter Kamau" gradient="bg-gradient-to-br from-purple to-violet-600" />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-[family-name:var(--font-heading)] text-lg font-bold text-charcoal">To-Do List</h2>
              <div className="flex items-center gap-3 text-xs font-semibold">
                {["Low", "Edit", "Share"].map((a) => (
                  <button key={a} className="text-medium-gray hover:text-charcoal transition-colors">{a}</button>
                ))}
              </div>
            </div>
            <div className="space-y-3">
              <div className="bg-charcoal rounded-2xl p-5 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-coral/10 rounded-full blur-2xl translate-x-1/4 -translate-y-1/4" />
                <div className="relative flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-coral to-amber-500 flex items-center justify-center shrink-0 text-xs font-bold shadow-sm">
                    DW
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-sm mb-2">Create a digital logo for a small business</p>
                    <div className="flex flex-wrap items-center gap-3 text-[11px]">
                      <span className="px-2 py-0.5 rounded-full bg-coral/20 text-coral font-semibold">Logo design</span>
                      <span className="text-white/50">David Wilson</span>
                      <span className="px-2 py-0.5 rounded-full bg-white/10 text-white/60 font-semibold">Low</span>
                    </div>
                  </div>
                  <MoreHorizontal size={16} className="text-white/40 shrink-0" />
                </div>
              </div>
              <div className="bg-white rounded-2xl p-5 border border-light-gray/60 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shrink-0 text-xs font-bold text-white shadow-sm">
                    RL
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-sm text-charcoal mb-2">Design a packaging concept for a new product</p>
                    <div className="flex flex-wrap items-center gap-3 text-[11px]">
                      <span className="px-2 py-0.5 rounded-full bg-coral/10 text-coral font-semibold">Package design</span>
                      <span className="text-medium-gray">Rachel Lee</span>
                      <span className="px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 font-semibold">High</span>
                    </div>
                  </div>
                  <MoreHorizontal size={16} className="text-light-gray shrink-0" />
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-[family-name:var(--font-heading)] text-lg font-bold text-charcoal">My Assignments</h2>
              <button className="inline-flex items-center gap-1.5 text-xs font-bold text-coral hover:underline">
                <Plus size={14} />
                Add new assignment
              </button>
            </div>
            <div className="space-y-2">
              <AssignmentRow title="Graphic test" pct={90} time="02h 45m" due="3 June" done />
              <AssignmentRow title="Marker research test" pct={50} time="04h 15m" due="5 May" done={false} />
            </div>
          </div>
        </div>

        <aside className="hidden lg:block w-[280px] shrink-0 space-y-6">
          <div className="bg-white rounded-2xl p-5 border border-light-gray/60 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-sm text-charcoal">April 2021</h3>
              <div className="flex gap-1">
                <button className="p-1 rounded-md text-medium-gray hover:bg-light-gray/40 transition-colors">{`<`}</button>
                <button className="p-1 rounded-md text-medium-gray hover:bg-light-gray/40 transition-colors">{`>`}</button>
              </div>
            </div>
            <div className="grid grid-cols-7 text-center text-[11px] mb-2">
              {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
                <span key={d} className="text-medium-gray font-semibold py-1">{d}</span>
              ))}
            </div>
            <div className="grid grid-cols-7 text-center text-xs">
              {Array.from({ length: 30 }, (_, i) => i + 1).map((d) => (
                <span key={d} className={`py-1.5 rounded-lg font-semibold ${d === 18 ? "bg-coral text-white" : "text-charcoal hover:bg-light-gray/40"}`}>
                  {d}
                </span>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-light-gray/60 space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-coral mt-1.5 shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-charcoal">10:30 - 12:00</p>
                  <p className="text-[11px] text-medium-gray">Team meeting</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-green mt-1.5 shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-charcoal">12:30 - 13:30</p>
                  <p className="text-[11px] text-medium-gray">Meeting with supervisor</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-light-gray/60 shadow-sm">
            <h3 className="font-bold text-sm text-charcoal mb-4">Upcoming Events</h3>
            <div className="space-y-4">
              <div>
                <p className="text-[11px] font-semibold text-coral uppercase tracking-wider">Tomorrow</p>
                <p className="text-xs font-bold text-charcoal mt-1">Product design meeting</p>
                <p className="text-[11px] text-medium-gray">Wed, 20 Apr &bull; 11:00 - 11:45 AM</p>
                <div className="flex gap-2 mt-3">
                  <button className="flex-1 text-center text-xs font-bold text-charcoal border border-light-gray py-2 rounded-xl hover:bg-light-gray/40 transition-colors">Reschedule</button>
                  <button className="flex-1 text-center text-xs font-bold text-white bg-coral hover:bg-coral-light py-2 rounded-xl transition-colors shadow-sm shadow-coral/20">Accept invite</button>
                </div>
              </div>
              <div className="pt-4 border-t border-light-gray/60">
                <p className="text-[11px] font-semibold text-medium-gray uppercase tracking-wider">Next Week</p>
                <p className="text-xs font-bold text-charcoal mt-1">Board meeting</p>
                <p className="text-[11px] text-medium-gray">March 20 at 9:00 PM</p>
                <p className="text-[11px] text-medium-gray mt-1">Meeting with Ann Perkins, Logan T.</p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}

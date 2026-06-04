"use client";

import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard, BookOpen, BarChart3, Users,
  CalendarDays, Bell, MessageSquare, ChevronDown,
  X,
} from "lucide-react";

const navItems = [
  { icon: <LayoutDashboard size={18} />, label: "Dashboard", href: "/dashboard" },
  { icon: <BookOpen size={18} />, label: "Revision", href: "/dashboard/revision" },
  { icon: <BarChart3 size={18} />, label: "Statistics", href: "#" },
  { icon: <Users size={18} />, label: "Contacts", href: "#" },
  { icon: <CalendarDays size={18} />, label: "Calendar", href: "#" },
  { icon: <Bell size={18} />, label: "Notifications", href: "#", dot: true },
  { icon: <MessageSquare size={18} />, label: "Messages", href: "#" },
];

export default function Sidebar({
  mobileOpen,
  onClose,
}: {
  mobileOpen: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/dashboard") return pathname === "/dashboard";
    if (href === "#") return false;
    return pathname.startsWith(href);
  };

  const renderContent = () => (
    <div className="h-full bg-white rounded-2xl shadow-sm border border-light-gray/40 flex flex-col overflow-hidden">
      <div className="px-5 pt-7 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 flex items-center justify-center">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <path d="M16 2L30 16L16 30L2 16L16 2Z" fill="#FF5A2E" />
              <path d="M16 8L24 16L16 24L8 16L16 8Z" fill="white" />
            </svg>
          </div>
          <span className="font-[family-name:var(--font-heading)] text-xl font-bold text-charcoal">
            Elimu<span className="text-coral">Practice</span>
          </span>
        </div>
        <div className="mt-8 flex items-center gap-3">
          <div className="w-14 h-14 rounded-full bg-coral/10 text-coral flex items-center justify-center text-lg font-bold shrink-0 border-2 border-coral/20">
            MS
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <p className="text-sm font-bold text-charcoal truncate">Michael Scott</p>
              <ChevronDown size={14} className="text-medium-gray shrink-0" />
            </div>
            <p className="text-xs text-medium-gray">New York, USA</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 space-y-0.5">
        {navItems.map((item) => {
          const active = isActive(item.href);
          return (
            <a
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3.5 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                active
                  ? "bg-coral text-white shadow-sm shadow-coral/20"
                  : "text-medium-gray hover:text-charcoal hover:bg-light-gray/30"
              }`}
            >
              <span className="shrink-0">{item.icon}</span>
              <span className="flex-1">{item.label}</span>
              {item.dot && <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />}
            </a>
          );
        })}
      </nav>

      <div className="px-3 pb-5 pt-3">
        <div className="relative p-5 bg-charcoal rounded-2xl text-white overflow-hidden">
          <svg className="absolute bottom-0 left-0 w-full h-16 text-white/5" viewBox="0 0 228 56" fill="none">
            <path d="M0 28C30 10 60 40 90 28C120 16 150 46 180 28C210 10 228 28 228 28V56H0V28Z" fill="currentColor" />
          </svg>
          <div className="relative z-10 inline-flex items-center justify-center w-8 h-8 rounded-full bg-coral text-white text-xs font-bold mb-3">
            9
          </div>
          <p className="relative z-10 font-bold text-sm mb-1">Help center</p>
          <p className="relative z-10 text-white/50 text-[11px] mb-4">Having trouble? Contact support.</p>
          <a href="#" className="relative z-10 block w-full text-center bg-white hover:bg-white/90 text-charcoal text-xs font-bold py-2.5 rounded-xl transition-colors">
            Contact us
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden md:block w-[256px] shrink-0 py-5 pl-4 h-screen sticky top-0">
        {renderContent()}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/30" onClick={onClose} />
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ type: "spring", damping: 25, stiffness: 260 }}
            className="relative w-[256px] h-full p-4"
          >
            <div className="h-full flex flex-col">
              <div className="flex justify-end mb-2">
                <button onClick={onClose} className="p-2 text-medium-gray">
                  <X size={20} />
                </button>
              </div>
              {renderContent()}
            </div>
          </motion.aside>
        </div>
      )}
    </>
  );
}

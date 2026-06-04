"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import Sidebar from "@/components/dashboard/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileSidebar, setMobileSidebar] = useState(false);

  return (
    <div className="h-screen bg-[#F5F5F5] flex gap-0 overflow-hidden">
      {/* Mobile hamburger */}
      <button
        className="md:hidden fixed top-3 left-3 z-50 p-2 bg-white rounded-xl shadow-md border border-light-gray/60"
        onClick={() => setMobileSidebar(true)}
      >
        <Menu size={20} className="text-charcoal" />
      </button>

      <Sidebar
        mobileOpen={mobileSidebar}
        onClose={() => setMobileSidebar(false)}
      />
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        {children}
      </main>
    </div>
  );
}

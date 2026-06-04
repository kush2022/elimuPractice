"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";

export default function FloatingInstallButton() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    setIsStandalone(window.matchMedia("(display-mode: standalone)").matches);
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener("beforeinstallprompt", handler);
    window.addEventListener("appinstalled", () => setIsStandalone(true));
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  if (isStandalone) return null;

  const handleInstall = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const result = await deferredPrompt.userChoice;
      if (result.outcome === "accepted") setIsStandalone(true);
      setDeferredPrompt(null);
    } else {
      window.location.href = "/manifest.webmanifest";
    }
  };

  return (
    <button
      onClick={handleInstall}
      className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-coral text-white shadow-lg shadow-coral/30 flex items-center justify-center hover:bg-coral-light hover:scale-110 active:scale-95 transition-all animate-bobble"
      aria-label="Install app"
    >
      <Download size={22} />
      <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-white text-coral text-[10px] font-bold flex items-center justify-center shadow-sm">
        +
      </span>
    </button>
  );
}

"use client";

import { useEffect, useState } from "react";
import { X, Download, Share2 } from "lucide-react";

export default function PwaInstallBanner() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isStandalone, setIsStandalone] = useState(false);
  const [dismissed, setDismissed] = useState(false);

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

  if (isStandalone || dismissed) return null;

  const handleInstall = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const result = await deferredPrompt.userChoice;
      if (result.outcome === "accepted") setIsStandalone(true);
      setDeferredPrompt(null);
    }
  };

  const isIOS = /iphone|ipad|ipod/i.test(
    typeof navigator !== "undefined" ? navigator.userAgent : ""
  );

  return (
    <div className="relative z-50 bg-gradient-to-r from-coral to-amber-500 text-white">
      <div className="mx-auto max-w-7xl flex items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 flex items-center justify-center shrink-0">
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
              <path d="M16 2L30 16L16 30L2 16L16 2Z" fill="white" />
              <path d="M16 8L24 16L16 24L8 16L16 8Z" fill="#FF5A2E" />
            </svg>
          </div>
          <p className="text-sm font-semibold truncate">
            {isIOS
              ? "Add ElimuPractice to your home screen"
              : "Install ElimuPractice for the best experience"}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {deferredPrompt ? (
            <button
              onClick={handleInstall}
              className="inline-flex items-center gap-1.5 bg-white text-coral text-xs font-bold px-4 py-1.5 rounded-full hover:bg-white/90 transition-colors shadow-sm"
            >
              <Download size={14} />
              Install
            </button>
          ) : (
            <button
              onClick={handleInstall}
              className="inline-flex items-center gap-1.5 bg-white/20 text-white text-xs font-bold px-4 py-1.5 rounded-full hover:bg-white/30 transition-colors"
            >
              <Share2 size={14} />
              {isIOS ? "Share → Home Screen" : "Install"}
            </button>
          )}
          <button
            onClick={() => setDismissed(true)}
            className="p-1.5 text-white/70 hover:text-white transition-colors"
            aria-label="Dismiss"
          >
            <X size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

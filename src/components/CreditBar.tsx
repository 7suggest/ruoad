"use client";

import { useLanguage } from "@/lib/LanguageContext";

export default function CreditBar() {
  const { isRTL } = useLanguage();

  return (
    <div className="w-full bg-blue-300 backdrop-blur-sm border-b border-slate-800/50">
      <div className="max-w-[1440px] mx-auto px-4 py-1.5 flex items-center justify-center">
        <p className="font-['Work_Sans'] text-[11px] tracking-wide text-slate-500">
          {isRTL ? "تم التصميم والتطوير بواسطة " : "Designed & Developed by "}
          <a
            href="https://x.com/cold_abdul"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-white transition-colors duration-200 underline underline-offset-2 decoration-slate-600 hover:decoration-white"
          >
            Abdul Wahab
          </a>
        </p>
      </div>
    </div>
  );
}

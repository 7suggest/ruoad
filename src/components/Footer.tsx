"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { translations, t } from "@/lib/translations";

export default function Footer() {
  const { locale, isRTL } = useLanguage();

  return (
    <footer className="bg-slate-900 w-full border-t border-slate-800">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-16 px-12 py-20 max-w-[1440px] mx-auto">
        <div>
          <img src="/logo.png" alt="Ruoad Logo" className="h-12 md:h-14 w-auto object-contain mb-6 brightness-0 invert" />
          <p className="font-['Work_Sans'] text-sm font-light text-slate-400">
            {t(translations.footer.copyright, locale)}
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <a className={`font-['Work_Sans'] text-sm font-medium text-slate-300 hover:text-white transition-all duration-200 ease-in-out ${isRTL ? "hover:-translate-x-1" : "hover:translate-x-1"}`} href="#">{t(translations.footer.strategicGoals, locale)}</a>
          <a className={`font-['Work_Sans'] text-sm font-medium text-slate-300 hover:text-white transition-all duration-200 ease-in-out ${isRTL ? "hover:-translate-x-1" : "hover:translate-x-1"}`} href="#">{t(translations.footer.safetyReports, locale)}</a>
          <a className={`font-['Work_Sans'] text-sm font-medium text-slate-300 hover:text-white transition-all duration-200 ease-in-out ${isRTL ? "hover:-translate-x-1" : "hover:translate-x-1"}`} href="#">{t(translations.footer.projectPortfolio, locale)}</a>
        </div>
        <div className="flex flex-col gap-4">
          <a className={`font-['Work_Sans'] text-sm font-medium text-slate-300 hover:text-white transition-all duration-200 ease-in-out ${isRTL ? "hover:-translate-x-1" : "hover:translate-x-1"}`} href="#">{t(translations.footer.sustainabilityPlan, locale)}</a>
          <a className={`font-['Work_Sans'] text-sm font-medium text-slate-300 hover:text-white transition-all duration-200 ease-in-out ${isRTL ? "hover:-translate-x-1" : "hover:translate-x-1"}`} href="#">{t(translations.footer.contactHQ, locale)}</a>
          <a className={`font-['Work_Sans'] text-sm font-medium text-slate-300 hover:text-white transition-all duration-200 ease-in-out flex items-center gap-2 ${isRTL ? "hover:-translate-x-1" : "hover:translate-x-1"}`} href="mailto:operation@ruoad.com">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 shrink-0"><path d="M3 4a2 2 0 0 0-2 2v1.161l8.441 4.221a1.25 1.25 0 0 0 1.118 0L19 7.162V6a2 2 0 0 0-2-2H3Z" /><path d="m19 8.839-7.77 3.885a2.75 2.75 0 0 1-2.46 0L1 8.839V14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.839Z" /></svg>
            operation@ruoad.com
          </a>
        </div>
      </div>
      
      {/* Credit Bar */}
      <div className="w-full bg-slate-950/50 border-t border-slate-800/50">
        <div className="max-w-[1440px] mx-auto px-4 py-3 flex items-center justify-center">
          <p className="font-['Work_Sans'] text-xs tracking-wide text-slate-500">
            {isRTL ? "تم التصميم والتطوير بواسطة " : "Designed & Developed by "}
            <a
              href="https://x.com/cold_abdul"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white transition-colors duration-200 underline underline-offset-2 decoration-slate-600 hover:decoration-white font-medium"
            >
              Abdul Wahab
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

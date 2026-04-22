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
        </div>
      </div>
    </footer>
  );
}

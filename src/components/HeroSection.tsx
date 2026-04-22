"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { translations, t } from "@/lib/translations";

export default function HeroSection() {
  const { locale, isRTL } = useLanguage();

  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden pt-24 px-6 md:px-12 lg:px-24 rounded-b-[40px] md:rounded-b-[80px] bg-slate-900 border-b border-outline-variant/10 shadow-2xl">
      {/* Background Image & Gradient Overlays */}
      <div className="absolute inset-0 z-0">
        <img 
          alt="Modern industrial facility management operations" 
          className={`w-full h-full object-cover object-center opacity-60 mix-blend-overlay transition-transform duration-700 ${isRTL ? "-scale-x-100" : ""}`}
          src="https://images.unsplash.com/photo-1565008447742-97f6f38c985c?q=80&w=2400&auto=format&fit=crop"
        />
        <div className={`absolute inset-0 ${isRTL ? "bg-gradient-to-l" : "bg-gradient-to-r"} from-slate-900 via-slate-900/80 to-transparent`}></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/20 to-slate-900 border-b border-white/5"></div>
        <div className={`absolute top-0 ${isRTL ? "left-0 -translate-x-1/2" : "right-0 translate-x-1/2"} w-[800px] h-[800px] bg-primary-container/20 rounded-full blur-[120px] mix-blend-screen -translate-y-1/2`}></div>
      </div>

      <div className="relative z-10 w-full max-w-4xl space-y-8 lg:space-y-10 py-12">
        {/* Glow Badge */}
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10 shadow-[0_0_20px_rgba(37,99,235,0.2)]">
          <span className="w-2 h-2 rounded-full bg-secondary animate-pulse shadow-[0_0_10px_rgba(234,88,12,0.8)]"></span>
          <span className="text-white/90 text-sm font-medium tracking-wide uppercase font-label">
            {t(translations.hero.badge, locale)}
          </span>
        </div>

        {/* Main Typography */}
        <h1 className={`text-5xl sm:text-6xl md:text-7xl lg:text-[80px] font-black font-headline text-white tracking-tighter leading-[1.05] drop-shadow-lg ${isRTL ? "font-['Noto_Sans_Arabic',sans-serif]" : ""}`}>
          {t(translations.hero.titleLine1, locale)} <br className="hidden md:block"/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-fixed to-tertiary-fixed-dim">{t(translations.hero.titleLine2, locale)}</span>
        </h1>
        
        <p className={`text-lg md:text-xl text-slate-300 max-w-2xl font-body leading-relaxed ${isRTL ? "border-r-2 border-primary/50 pr-6" : "border-l-2 border-primary/50 pl-6"}`}>
          {t(translations.hero.subtitle, locale)}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-5 pt-6">
          <button className="relative px-8 py-4 bg-primary text-white rounded-full font-bold shadow-[0_0_30px_rgba(30,58,138,0.4)] hover:shadow-[0_0_40px_rgba(30,58,138,0.6)] hover:bg-primary/90 transition-all duration-300 scale-100 active:scale-95 group overflow-hidden flex items-center justify-center gap-2">
            <span className="relative z-10">{t(translations.hero.getQuote, locale)}</span>
            <svg className={`w-5 h-5 relative z-10 transition-transform ${isRTL ? "rotate-180 group-hover:-translate-x-1" : "group-hover:translate-x-1"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 pointer-events-none"></div>
          </button>
          
          <button className="px-8 py-4 bg-white/5 text-white backdrop-blur-md rounded-full font-bold border border-white/10 shadow-lg hover:bg-white/10 transition-all duration-300 scale-100 active:scale-95 flex items-center justify-center">
            {t(translations.hero.bookConsultation, locale)}
          </button>
        </div>
      </div>
    </section>
  );
}

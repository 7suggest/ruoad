"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { translations, t } from "@/lib/translations";

export default function StrategicGoals() {
  const { locale, isRTL } = useLanguage();

  return (
    <section id="sustainability" className="py-24 px-6 md:px-12 lg:px-24 bg-surface relative overflow-hidden">
      {/* Decorative background element */}
      <div 
        className={`absolute top-0 ${isRTL ? "left-0" : "right-0"} w-1/3 h-full bg-surface-container-low ${isRTL ? "skew-x-12 -translate-x-1/4" : "-skew-x-12 translate-x-1/4"} z-0`}
      ></div>
      
      <div className="max-w-[1440px] mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Image Column */}
          <div 
            className="lg:col-span-5 relative h-[500px] lg:h-[650px] rounded-[32px] overflow-hidden shadow-[0_30px_60px_rgba(30,58,138,0.15)] group"
          >
            <img 
              alt={t(translations.goals.vision2030, locale)} 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
              src="https://images.unsplash.com/photo-1554469384-e58fac16e23a?q=80&w=2000&auto=format&fit=crop"
            />
            {/* Elegant overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent mix-blend-multiply"></div>
            
            {/* Floating glassmorphic info box */}
            <div 
              className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-2xl transform translate-y-0 transition-transform duration-500 hover:-translate-y-2"
            >
              <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(234,88,12,0.4)]">
                <span className="material-symbols-outlined text-white">visibility</span>
              </div>
              <h3 className="text-white font-bold text-2xl mb-2 font-headline drop-shadow-md">{t(translations.goals.vision2030, locale)}</h3>
              <p className="text-white/90 text-sm font-medium leading-relaxed drop-shadow-sm">{t(translations.goals.vision2030Desc, locale)}</p>
            </div>
          </div>

          {/* Content Column */}
          <div className="lg:col-span-7">
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-8 h-[2px] bg-secondary inline-block"></span>
                <p className="text-secondary font-bold uppercase text-sm tracking-wider font-label">{t(translations.goals.label, locale)}</p>
              </div>
              <h2 className="text-4xl lg:text-5xl font-black font-headline text-on-surface tracking-tighter leading-tight">{t(translations.goals.title, locale)}</h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Goal 1 */}
              <div className="p-8 bg-white rounded-2xl shadow-[0_10px_30px_rgba(24,28,30,0.04)] hover:shadow-[0_20px_40px_rgba(30,58,138,0.08)] hover:-translate-y-2 transition-all duration-300 border border-outline-variant/30 group">
                <div className="w-14 h-14 rounded-xl bg-primary/5 flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <span className="material-symbols-outlined text-3xl">precision_manufacturing</span>
                </div>
                <h3 className="text-xl font-bold font-headline text-slate-800 mb-3 group-hover:text-primary transition-colors">{t(translations.goals.goal1.title, locale)}</h3>
                <p className="text-slate-500 text-sm leading-relaxed font-body">{t(translations.goals.goal1.desc, locale)}</p>
              </div>
              
              {/* Goal 2 */}
              <div className="p-8 bg-white rounded-2xl shadow-[0_10px_30px_rgba(24,28,30,0.04)] hover:shadow-[0_20px_40px_rgba(30,58,138,0.08)] hover:-translate-y-2 transition-all duration-300 border border-outline-variant/30 group">
                <div className="w-14 h-14 rounded-xl bg-secondary/5 flex items-center justify-center mb-6 text-secondary group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
                  <span className="material-symbols-outlined text-3xl">energy_savings_leaf</span>
                </div>
                <h3 className="text-xl font-bold font-headline text-slate-800 mb-3 group-hover:text-secondary transition-colors">{t(translations.goals.goal2.title, locale)}</h3>
                <p className="text-slate-500 text-sm leading-relaxed font-body">{t(translations.goals.goal2.desc, locale)}</p>
              </div>
              
              {/* Goal 3 */}
              <div className="p-8 bg-white rounded-2xl shadow-[0_10px_30px_rgba(24,28,30,0.04)] hover:shadow-[0_20px_40px_rgba(30,58,138,0.08)] hover:-translate-y-2 transition-all duration-300 border border-outline-variant/30 group">
                <div className="w-14 h-14 rounded-xl bg-tertiary-container/5 flex items-center justify-center mb-6 text-tertiary-container group-hover:bg-tertiary-container group-hover:text-white transition-colors duration-300">
                  <span className="material-symbols-outlined text-3xl">health_and_safety</span>
                </div>
                <h3 className="text-xl font-bold font-headline text-slate-800 mb-3 group-hover:text-tertiary-container transition-colors">{t(translations.goals.goal3.title, locale)}</h3>
                <p className="text-slate-500 text-sm leading-relaxed font-body">{t(translations.goals.goal3.desc, locale)}</p>
              </div>
              
              {/* Goal 4 */}
              <div className="p-8 bg-white rounded-2xl shadow-[0_10px_30px_rgba(24,28,30,0.04)] hover:shadow-[0_20px_40px_rgba(30,58,138,0.08)] hover:-translate-y-2 transition-all duration-300 border border-outline-variant/30 group">
                <div className="w-14 h-14 rounded-xl bg-primary/5 flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <span className="material-symbols-outlined text-3xl">handshake</span>
                </div>
                <h3 className="text-xl font-bold font-headline text-slate-800 mb-3 group-hover:text-primary transition-colors">{t(translations.goals.goal4.title, locale)}</h3>
                <p className="text-slate-500 text-sm leading-relaxed font-body">{t(translations.goals.goal4.desc, locale)}</p>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}

"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { translations, t } from "@/lib/translations";

export default function MessageSection() {
  const { locale, isRTL } = useLanguage();

  return (
    <section id="facilities" className="py-24 px-12 md:px-24 bg-surface-container-low overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div 
            className={`relative ${isRTL ? "pl-8 pb-8" : "pr-8 pb-8"}`}
          >
            <div className={`absolute -inset-4 bg-primary/10 transform ${isRTL ? "skew-y-3" : "-skew-y-3"} rounded-3xl z-0 hidden md:block`}></div>
            {/* Primary Image: Executive Leadership */}
            <img alt={t(translations.message.leadership, locale)} className="relative z-10 rounded-2xl shadow-xl w-[85%] h-[450px] object-cover" src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1600&auto=format&fit=crop"/>
            {/* Secondary Overlapping Image: Industrial Facility/Vision */}
            <img 
              alt={t(translations.message.title, locale)} 
              className={`absolute z-20 rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.2)] w-[55%] h-[280px] object-cover bottom-[-10%] border-8 border-surface-container-low ${isRTL ? "left-[-5%]" : "right-[-5%]"}`} 
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop"
            />
          </div>
          <div 
            className="flex flex-col justify-center space-y-8"
          >
            <div>
              <p className="text-secondary font-semibold uppercase text-sm font-label mb-2">{t(translations.message.label, locale)}</p>
              <h2 className="text-4xl font-bold font-headline text-on-surface tracking-tight mb-6">{t(translations.message.title, locale)}</h2>
            </div>
            <blockquote className={`${isRTL ? "border-r-4 border-secondary pr-6" : "border-l-4 border-secondary pl-6"} text-xl text-on-surface-variant font-medium italic leading-relaxed`}>
              {t(translations.message.quote, locale)}
            </blockquote>
            <div>
              <p className="font-bold text-on-surface text-lg">{t(translations.message.leadership, locale)}</p>
              <p className="text-on-surface-variant text-sm">{t(translations.message.company, locale)}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

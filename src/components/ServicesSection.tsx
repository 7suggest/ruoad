"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { translations, t } from "@/lib/translations";

export default function ServicesSection() {
  const { locale } = useLanguage();

  return (
    <section id="solutions" className="py-24 px-12 md:px-24 bg-surface">
      <div className="max-w-[1440px] mx-auto">
        <div className="mb-16 max-w-2xl text-start">
          <p className="text-secondary font-semibold uppercase text-sm font-label mb-2">{t(translations.services.label, locale)}</p>
          <h2 className="text-4xl font-bold font-headline text-on-surface tracking-tight">{t(translations.services.title, locale)}</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]">
          {/* Service 1: O&M */}
          <div className="col-span-1 lg:col-span-2 row-span-1 bg-surface-container-low rounded-xl relative overflow-hidden group shadow-[0_20px_40px_rgba(24,28,30,0.06)]">
            <img alt={t(translations.services.om.title, locale)} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2000&auto=format&fit=crop"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
            <div className="relative z-10 h-full flex flex-col justify-end p-8">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-3 drop-shadow-md">
                  <span className="material-symbols-outlined text-secondary-fixed-dim">settings</span>
                  {t(translations.services.om.title, locale)}
                </h3>
                <p className="text-white/90 max-w-md font-medium text-shadow-sm">{t(translations.services.om.desc, locale)}</p>
              </div>
            </div>
          </div>
          {/* Service 2: FM */}
          <div className="col-span-1 row-span-2 bg-surface-container-low rounded-xl relative overflow-hidden group shadow-[0_20px_40px_rgba(24,28,30,0.06)] text-white">
            <img alt={t(translations.services.fm.title, locale)} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10"></div>
            <div className="relative z-10 h-full flex flex-col justify-between p-8">
              <div className="w-16 h-16 rounded-full bg-black/20 flex items-center justify-center backdrop-blur-md border border-white/10 shadow-lg">
                <span className="material-symbols-outlined text-4xl text-secondary-fixed-dim leading-none">domain</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2 drop-shadow-md">{t(translations.services.fm.title, locale)}</h3>
                <p className="opacity-90 font-medium text-shadow-sm">{t(translations.services.fm.desc, locale)}</p>
              </div>
            </div>
          </div>
          {/* Service 3: Contracting */}
          <div className="col-span-1 bg-surface-container-low rounded-xl relative overflow-hidden group shadow-[0_20px_40px_rgba(24,28,30,0.06)]">
            <img alt={t(translations.services.contracting.title, locale)} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?q=80&w=2000&auto=format&fit=crop"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
            <div className="relative z-10 h-full flex flex-col justify-end p-8">
              <div>
                <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2 drop-shadow-md">
                  <span className="material-symbols-outlined text-secondary-fixed-dim text-2xl">construction</span>
                  {t(translations.services.contracting.title, locale)}
                </h3>
                <p className="text-sm text-white/90 font-medium tracking-wide">{t(translations.services.contracting.desc, locale)}</p>
              </div>
            </div>
          </div>
          {/* Service 4: Low Current */}
          <div className="col-span-1 bg-surface-container-low rounded-xl relative overflow-hidden group shadow-[0_20px_40px_rgba(24,28,30,0.06)]">
            <img alt={t(translations.services.lowCurrent.title, locale)} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2000&auto=format&fit=crop"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
            <div className="relative z-10 h-full flex flex-col justify-end p-8">
              <div>
                <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2 drop-shadow-md">
                  <span className="material-symbols-outlined text-secondary-fixed-dim text-2xl">router</span>
                  {t(translations.services.lowCurrent.title, locale)}
                </h3>
                <p className="text-sm text-white/90 font-medium tracking-wide">{t(translations.services.lowCurrent.desc, locale)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

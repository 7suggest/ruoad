"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { translations, t } from "@/lib/translations";

export default function LocationSection() {
  const { locale, isRTL } = useLanguage();

  return (
    <section id="company" className="py-24 px-6 md:px-12 lg:px-24 bg-surface-container relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto relative z-10">
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-8 h-[2px] bg-secondary inline-block"></span>
            <p className="text-secondary font-bold uppercase text-sm tracking-wider font-label">{t(translations.location.label, locale)}</p>
          </div>
          <h2 className="text-4xl lg:text-5xl font-black font-headline text-on-surface tracking-tighter leading-tight mb-4">{t(translations.location.title, locale)}</h2>
          <p className="text-on-surface-variant max-w-2xl text-lg">{t(translations.location.subtitle, locale)}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          
          {/* Info Card Column */}
          <div className="lg:col-span-4 flex flex-col justify-center">
            <div className="bg-white rounded-[24px] p-8 md:p-10 shadow-[0_20px_40px_rgba(30,58,138,0.06)] border border-outline-variant/30 relative overflow-hidden h-full flex flex-col">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary"></div>
              
              <div className="space-y-10 flex-1">
                {/* Address block */}
                <div className="group">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-12 h-12 bg-primary/5 rounded-full flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      <span className="material-symbols-outlined">location_on</span>
                    </div>
                    <h3 className="text-xl font-bold font-headline text-slate-800">{t(translations.location.addressLabel, locale)}</h3>
                  </div>
                  <p className="text-slate-500 leading-relaxed font-body whitespace-pre-line ml-16 rtl:mr-16 rtl:ml-0">
                    {t(translations.location.address, locale)}
                  </p>
                </div>

                {/* Contact block */}
                <div className="group">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-12 h-12 bg-secondary/5 rounded-full flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
                      <span className="material-symbols-outlined">contacts</span>
                    </div>
                    <h3 className="text-xl font-bold font-headline text-slate-800">{t(translations.location.contactLabel, locale)}</h3>
                  </div>
                  <div className="text-slate-500 leading-relaxed font-body ml-16 rtl:mr-16 rtl:ml-0 space-y-1">
                    <p className="flex items-center gap-2 hover:text-primary transition-colors duration-200 cursor-pointer"><span className="material-symbols-outlined text-sm">call</span> <span dir="ltr">{t(translations.location.phone, locale)}</span></p>
                    <p className="flex items-center gap-2 hover:text-secondary transition-colors duration-200 cursor-pointer"><span className="material-symbols-outlined text-sm">mail</span> {t(translations.location.email, locale)}</p>
                  </div>
                </div>

                {/* Hours block */}
                <div className="group">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-12 h-12 bg-tertiary-container/5 rounded-full flex items-center justify-center text-tertiary-container group-hover:bg-tertiary-container group-hover:text-white transition-colors duration-300">
                      <span className="material-symbols-outlined">schedule</span>
                    </div>
                    <h3 className="text-xl font-bold font-headline text-slate-800">{t(translations.location.hoursLabel, locale)}</h3>
                  </div>
                  <p className="text-slate-500 leading-relaxed font-body ml-16 rtl:mr-16 rtl:ml-0">
                    {t(translations.location.hours, locale)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Map Column */}
          <div className="lg:col-span-8 relative h-[400px] lg:h-auto min-h-[400px] rounded-[32px] overflow-hidden shadow-[0_20px_60px_rgba(30,58,138,0.12)] border border-outline-variant/30 group">
            {/* Elegant placeholder map visually aligned with corporate themes using an abstract professional city imagery */}
             <img 
              alt="Corporate Map Location" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2000&auto=format&fit=crop"
            />
            {/* Subtle blue overlay for branding */}
            <div className={`absolute inset-0 bg-primary/20 mix-blend-overlay`}></div>
            
            {/* Custom high-end map pin floating above the city */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center group-hover:-translate-y-3 transition-transform duration-500 drop-shadow-2xl">
               <div className="w-16 h-16 bg-white/10 backdrop-blur-xl border border-white/30 rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.4)] mx-auto relative z-10">
                 <div className="absolute inset-0 bg-secondary rounded-full animate-ping opacity-30"></div>
                 <span className="material-symbols-outlined text-4xl text-white drop-shadow-lg">local_police</span>
               </div>
               <div className="mt-4 bg-white/90 backdrop-blur-md px-6 py-2 rounded-full border border-white max-w-max mx-auto shadow-xl">
                 <p className="text-primary font-bold text-sm tracking-wide font-headline">Ruoad HQ</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

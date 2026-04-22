"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { translations, t } from "@/lib/translations";

export default function TrustBar() {
  const { locale } = useLanguage();
  const animationClass = locale === 'ar' ? 'animate-marquee-rtl' : 'animate-marquee-ltr';
  
  const logos = [
    { alt: "Trust 1", src: "/trustbar/1-1.png" },
    { alt: "Trust 2", src: "/trustbar/2.png" },
    { alt: "Trust 3", src: "/trustbar/3.png" },
    { alt: "Trust 4", src: "/trustbar/4.png" },
    { alt: "Trust 5", src: "/trustbar/5.png" },
    { alt: "Trust 6", src: "/trustbar/6.png" },
    { alt: "Trust 7", src: "/trustbar/7.png" },
    { alt: "Trust 8", src: "/trustbar/8.png" },
  ];

  return (
    <section id="safety" className="pt-24 bg-surface overflow-hidden relative">
      <div 
        className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 mb-16 flex items-center justify-center gap-3"
      >
        <span className="w-8 h-[2px] bg-secondary inline-block"></span>
        <h2 className="text-secondary font-bold uppercase text-sm md:text-base tracking-wider font-label">
          {t(translations.trustbar.title, locale)}
        </h2>
        <span className="w-8 h-[2px] bg-secondary inline-block"></span>
      </div>

      {/* Marquee Band */}
      <div 
        className="bg-slate-900 py-8 sm:py-16 border-t border-b border-outline-variant/10 shadow-inner mt-4 relative rounded-full overflow-hidden"
      >
        <div className="relative" dir="ltr">
        {/* Edge fade masks */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-slate-900 to-transparent z-10 pointer-events-none rounded-l-full"></div>
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-slate-900 to-transparent z-10 pointer-events-none rounded-r-full"></div>

        <div key={locale} className={`flex w-max ${animationClass} hover:[animation-play-state:paused]`}>
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex gap-8 md:gap-16 px-4 md:px-8 items-center justify-center min-w-max">
              {logos.map((logo, index) => (
                <img
                  key={index}
                  alt={logo.alt}
                  className="h-8 md:h-12 w-auto object-contain transition-transform duration-300 hover:scale-110 drop-shadow-sm"
                  src={logo.src}
                />
              ))}
            </div>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}


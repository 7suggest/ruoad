"use client";

import { useState, useEffect } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import { translations, t } from "@/lib/translations";

export default function TopNavBar() {
  const { locale, toggleLocale, isRTL } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Close menu when locale changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [locale]);

  // Prevent scrolling when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const navItems = [
    { label: t(translations.nav.solutions, locale), href: "#solutions" },
    { label: t(translations.nav.facilities, locale), href: "#facilities" },
    { label: t(translations.nav.sustainability, locale), href: "#sustainability" },
    { label: t(translations.nav.safety, locale), href: "#safety" },
    { label: t(translations.nav.company, locale), href: "#company" },
  ];

  return (
    <>
      <nav className="fixed top-0 w-full z-[60] bg-background/80 backdrop-blur-xl border-b border-outline-variant/30 transition-all duration-300">
        <div className="flex justify-between items-center px-8 md:px-16 py-3 w-full max-w-[1440px] mx-auto">
          {/* Logo */}
          <div className="flex items-center gap-2 group cursor-pointer">
            <img src="/logo.png" alt="Ruoad Logo" className="h-14 md:h-20 xl:h-24 w-auto object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-sm" />
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-2">
            {navItems.map((item) => (
              <a 
                key={item.href}
                className="relative px-5 py-2.5 font-body text-base font-semibold text-slate-600 outline-none group" 
                href={item.href}
              >
                <span className="relative z-10 group-hover:text-primary transition-colors duration-300">
                  {item.label}
                </span>
                <div className="absolute inset-0 bg-primary/10 rounded-full scale-75 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300"></div>
              </a>
            ))}
          </div>
          
          {/* Actions */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Language Toggle Button */}
            <button 
              onClick={toggleLocale}
              className="px-4 py-2 rounded-full border border-outline-variant/40 text-sm font-semibold text-slate-600 hover:bg-primary/10 hover:text-primary hover:border-primary/30 transition-all duration-300"
            >
              {t(translations.nav.langSwitch, locale)}
            </button>

            <button className="relative px-6 py-2.5 bg-primary text-on-primary rounded-full font-medium text-sm overflow-hidden group shadow-[0_4px_14px_rgba(30,58,138,0.3)] hover:shadow-[0_6px_20px_rgba(30,58,138,0.4)] transition-all duration-300 scale-95 hover:scale-100 active:scale-95">
              <span className="relative z-10 flex items-center gap-2">
                {t(translations.nav.requestQuote, locale)}
                <svg className={`w-4 h-4 transition-transform duration-300 ${isRTL ? "rotate-180 group-hover:-translate-x-1" : "group-hover:translate-x-1"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary-container to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-3">
            <button 
              onClick={toggleLocale}
              className="px-3 py-1.5 rounded-full border border-outline-variant/40 text-xs font-semibold text-slate-600 hover:bg-primary/10 transition-all duration-300"
            >
              {t(translations.nav.langSwitch, locale)}
            </button>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-slate-800 p-2 rounded-md hover:bg-slate-100 transition-colors focus:outline-none relative z-[70]"
              aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
            >
              {isMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
                </svg>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 z-50 bg-background/98 backdrop-blur-xl transition-all duration-500 lg:hidden ${
          isMenuOpen 
            ? "opacity-100 translate-y-0 pointer-events-auto" 
            : "opacity-0 -translate-y-full pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full space-y-10 px-8">
          {navItems.map((item, index) => (
            <a 
              key={item.href}
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
              className={`text-3xl font-bold text-slate-800 hover:text-primary transition-all duration-500 font-headline transform ${
                isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {item.label}
            </a>
          ))}
          <div 
            className={`pt-10 w-full transition-all duration-500 delay-500 transform ${
              isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            <button 
              className="w-full py-5 bg-primary text-on-primary rounded-2xl font-bold shadow-2xl flex items-center justify-center gap-3 active:scale-95 transition-transform"
              onClick={() => setIsMenuOpen(false)}
            >
              {t(translations.nav.requestQuote, locale)}
              <svg className={`w-6 h-6 ${isRTL ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

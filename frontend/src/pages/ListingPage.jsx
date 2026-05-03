import React from "react";
import LanguageToggle from "../components/LanguageToggle";
import Hero from "../components/Hero";
import Overview from "../components/Overview";
import Features from "../components/Features";
import Gallery from "../components/Gallery";
import LocationInfo from "../components/LocationInfo";
import PricingCard from "../components/PricingCard";
import TenantForm from "../components/TenantForm";
import { t } from "../translations";

export default function ListingPage({ lang, setLang }) {
  const T = t[lang];
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#1A1C1A]">
      <header className="fixed top-0 inset-x-0 z-40 backdrop-blur-xl bg-white/80 border-b border-[#E6E8E6]" data-testid="site-header">
        <div className="max-w-7xl mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2" data-testid="site-logo">
            <span className="h-2 w-2 rounded-full bg-[#2D332F]"></span>
            <span className="font-heading font-medium tracking-wide text-[#1A1C1A]">Spandau&nbsp;80</span>
          </a>
          <div className="flex items-center gap-4">
            <a href="#application" data-testid="nav-apply" className="hidden sm:inline text-sm text-[#2D332F] hover:text-[#424A45] transition-colors">
              {T.nav_apply}
            </a>
            <LanguageToggle lang={lang} setLang={setLang} />
          </div>
        </div>
      </header>

      <main id="top">
        <Hero lang={lang} />
        <Overview lang={lang} />
        <Features lang={lang} />
        <Gallery lang={lang} />
        <LocationInfo lang={lang} />
        <PricingCard lang={lang} />
        <TenantForm lang={lang} />
      </main>

      <footer className="border-t border-[#E6E8E6] py-10 text-center text-sm text-[#5C615D]" data-testid="site-footer">
        {T.footer}
      </footer>
    </div>
  );
}

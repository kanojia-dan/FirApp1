import React from "react";

export default function LanguageToggle({ lang, setLang }) {
  return (
    <div
      className="inline-flex items-center rounded-full border border-border bg-white/70 backdrop-blur p-1"
      data-testid="language-toggle"
    >
      <button
        onClick={() => setLang("en")}
        data-testid="lang-toggle-en"
        className={`px-3 py-1 text-xs font-medium tracking-wider uppercase rounded-full transition-colors ${
          lang === "en" ? "bg-[#2D332F] text-white" : "text-[#5C615D] hover:text-[#2D332F]"
        }`}
      >
        EN
      </button>
      <button
        onClick={() => setLang("de")}
        data-testid="lang-toggle-de"
        className={`px-3 py-1 text-xs font-medium tracking-wider uppercase rounded-full transition-colors ${
          lang === "de" ? "bg-[#2D332F] text-white" : "text-[#5C615D] hover:text-[#2D332F]"
        }`}
      >
        DE
      </button>
    </div>
  );
}

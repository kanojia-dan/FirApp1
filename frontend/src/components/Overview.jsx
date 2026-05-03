import React from "react";
import { t } from "../translations";

export default function Overview({ lang }) {
  const T = t[lang];
  return (
    <section className="py-20 md:py-28 bg-[#F3F4F1]" data-testid="overview-section">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-12 gap-10">
        <div className="md:col-span-4">
          <p className="label-eyebrow">{T.overview_eyebrow}</p>
          <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl tracking-tight font-medium text-[#1A1C1A] leading-tight">
            {T.overview_title}
          </h2>
        </div>
        <div className="md:col-span-8 space-y-5 text-[#5C615D] text-base leading-relaxed">
          <p>{T.overview_p1}</p>
          <p>{T.overview_p2}</p>
          <p>{T.overview_p3}</p>
          <p>{T.overview_p4}</p>
        </div>
      </div>
    </section>
  );
}

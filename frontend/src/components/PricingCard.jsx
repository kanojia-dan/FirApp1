import React from "react";
import { t } from "../translations";
import { Button } from "../components/ui/button";
import { ArrowDownRight } from "lucide-react";

export default function PricingCard({ lang }) {
  const T = t[lang];
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="py-20 md:py-28 bg-[#F3F4F1]" data-testid="pricing-section">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <div className="mb-12">
          <p className="label-eyebrow">{T.pricing_eyebrow}</p>
          <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl tracking-tight font-medium text-[#1A1C1A] leading-tight">
            {T.pricing_title}
          </h2>
        </div>

        <div className="bg-white rounded-md border border-[#E6E8E6] p-8 md:p-12 grid md:grid-cols-2 gap-10">
          <div>
            <p className="label-eyebrow">{T.pricing_total}</p>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-5xl md:text-6xl font-heading font-light text-[#1A1C1A]" data-testid="pricing-total">1,600</span>
              <span className="text-xl text-[#5C615D]">€ / mo</span>
            </div>
            <p className="mt-4 text-sm text-[#5C615D]">{T.pricing_note}</p>
            <Button
              onClick={() => scrollTo("application")}
              data-testid="pricing-cta"
              className="mt-8 bg-[#2D332F] hover:bg-[#424A45] text-white rounded-full px-6 h-11"
            >
              {T.hero_cta}
              <ArrowDownRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
          <div className="border-t md:border-t-0 md:border-l border-[#E6E8E6] md:pl-10 pt-8 md:pt-0">
            <ul className="space-y-4">
              <Row label={T.pricing_cold} value="€ 1,100" />
              <Row label={T.pricing_operating} value="€ 300" />
              <Row label={T.pricing_furniture} value="€ 200" />
              <li className="flex items-center justify-between pt-4 border-t border-[#E6E8E6]">
                <span className="font-medium text-[#1A1C1A]">{T.pricing_total}</span>
                <span className="font-medium text-[#1A1C1A]">€ 1,600</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Row({ label, value }) {
  return (
    <li className="flex items-center justify-between text-sm">
      <span className="text-[#5C615D]">{label}</span>
      <span className="text-[#1A1C1A] font-medium">{value}</span>
    </li>
  );
}

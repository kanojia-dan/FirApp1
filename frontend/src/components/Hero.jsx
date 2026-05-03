import React from "react";
import { Button } from "../components/ui/button";
import { IMAGES, t } from "../translations";
import { Home, Ruler, Car, ArrowDownRight } from "lucide-react";

export default function Hero({ lang }) {
  const T = t[lang];

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24" data-testid="hero-section">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-8">
            <p className="label-eyebrow" data-testid="hero-eyebrow">{T.hero_eyebrow}</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl tracking-tight font-light text-[#1A1C1A] leading-[1.05]" data-testid="hero-title">
              {T.hero_title}
            </h1>
            <p className="text-base md:text-lg text-[#5C615D] leading-relaxed max-w-xl" data-testid="hero-subtitle">
              {T.hero_subtitle}
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                onClick={() => scrollTo("application")}
                data-testid="hero-cta-apply"
                className="bg-[#2D332F] hover:bg-[#424A45] text-white rounded-full px-6 h-11"
              >
                {T.hero_cta}
                <ArrowDownRight className="ml-1 h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                onClick={() => scrollTo("gallery")}
                data-testid="hero-cta-view"
                className="rounded-full px-6 h-11 border-[#E6E8E6] text-[#2D332F] hover:bg-[#F3F4F1]"
              >
                {T.hero_secondary}
              </Button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t border-[#E6E8E6]">
              <Stat icon={<Home className="h-4 w-4" strokeWidth={1.5} />} value="3.5" label={T.quick_rooms} />
              <Stat icon={<Ruler className="h-4 w-4" strokeWidth={1.5} />} value="80 m²" label={T.quick_size} />
              <Stat icon={<Home className="h-4 w-4" strokeWidth={1.5} />} value="EG" label={T.quick_floor} />
              <Stat icon={<Car className="h-4 w-4" strokeWidth={1.5} />} value="1" label={T.quick_parking} />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative">
              <div className="aspect-[4/5] overflow-hidden rounded-md">
                <img
                  src={IMAGES.hero}
                  alt="Apartment entryway and dining area"
                  className="w-full h-full object-cover"
                  data-testid="hero-image"
                />
              </div>
              <div className="hidden md:block absolute -bottom-8 -left-8 w-48 h-60 overflow-hidden rounded-md border-[6px] border-[#FAFAFA] shadow-sm">
                <img src={IMAGES.bedroom} alt="Bedroom" className="w-full h-full object-cover" />
              </div>
              <div className="hidden md:block absolute -top-6 -right-6 w-36 h-36 overflow-hidden rounded-md border-[6px] border-[#FAFAFA] shadow-sm">
                <img src={IMAGES.dining} alt="Dining area" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ icon, value, label }) {
  return (
    <div>
      <div className="flex items-center gap-2 text-[#5C615D]">{icon}<span className="label-eyebrow">{label}</span></div>
      <div className="mt-1 text-2xl font-heading font-light text-[#1A1C1A]">{value}</div>
    </div>
  );
}

import React from "react";
import { t } from "../translations";
import { Sofa, ChefHat, ShowerHead, Car, Package, Sun, Tv, Leaf, Users } from "lucide-react";

export default function Features({ lang }) {
  const T = t[lang];
  const items = [
    { icon: Sofa, title: T.f_furnished, desc: T.f_furnished_d },
    { icon: ChefHat, title: T.f_kitchen, desc: T.f_kitchen_d },
    { icon: Tv, title: T.f_tv, desc: T.f_tv_d },
    { icon: ShowerHead, title: T.f_shower, desc: T.f_shower_d },
    { icon: Car, title: T.f_parking, desc: T.f_parking_d },
    { icon: Package, title: T.f_loggia, desc: T.f_loggia_d },
    { icon: Sun, title: T.f_light, desc: T.f_light_d },
    { icon: Leaf, title: T.f_garden, desc: T.f_garden_d },
    { icon: Users, title: T.f_neighbour, desc: T.f_neighbour_d },
  ];
  return (
    <section className="py-20 md:py-28" data-testid="features-section">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-2xl mb-12">
          <p className="label-eyebrow">{T.features_eyebrow}</p>
          <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl tracking-tight font-medium text-[#1A1C1A] leading-tight">
            {T.features_title}
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((it, idx) => (
            <div
              key={idx}
              data-testid={`feature-card-${idx}`}
              className="bg-[#F3F4F1] rounded-md p-8 border border-transparent hover:border-[#E6E8E6] hover-lift"
            >
              <it.icon className="h-6 w-6 text-[#2D332F]" strokeWidth={1.5} />
              <h3 className="mt-6 text-xl font-medium font-heading text-[#1A1C1A]">{it.title}</h3>
              <p className="mt-2 text-sm text-[#5C615D] leading-relaxed">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

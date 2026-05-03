import React from "react";
import { t } from "../translations";
import { ShoppingBag, Bus, TrainFront, TramFront, Utensils, Trees } from "lucide-react";

export default function LocationInfo({ lang }) {
  const T = t[lang];
  const items = [
    { icon: ShoppingBag, text: T.loc_edeka },
    { icon: Bus, text: T.loc_bus },
    { icon: TrainFront, text: T.loc_sbahn },
    { icon: TramFront, text: T.loc_ubahn },
    { icon: Utensils, text: T.loc_food },
    { icon: Trees, text: T.loc_green },
  ];
  return (
    <section className="py-20 md:py-28" data-testid="location-section">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <p className="label-eyebrow">{T.location_eyebrow}</p>
          <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl tracking-tight font-medium text-[#1A1C1A] leading-tight">
            {T.location_title}
          </h2>
          <p className="mt-6 text-[#5C615D] leading-relaxed">{T.location_desc}</p>
        </div>
        <ul className="md:col-span-7 grid sm:grid-cols-2 gap-4">
          {items.map((it, idx) => (
            <li
              key={idx}
              data-testid={`location-item-${idx}`}
              className="flex items-start gap-4 p-5 bg-white border border-[#E6E8E6] rounded-md"
            >
              <span className="flex-none mt-1 p-2 rounded-full bg-[#F3F4F1]">
                <it.icon className="h-4 w-4 text-[#2D332F]" strokeWidth={1.5} />
              </span>
              <span className="text-sm text-[#1A1C1A] leading-relaxed pt-0.5">{it.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

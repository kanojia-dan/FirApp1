import React from "react";
import { IMAGES, t } from "../translations";

export default function Gallery({ lang }) {
  const T = t[lang];
  return (
    <section id="gallery" className="py-20 md:py-28 bg-[#F3F4F1]" data-testid="gallery-section">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-2xl mb-12">
          <p className="label-eyebrow">{T.gallery_eyebrow}</p>
          <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl tracking-tight font-medium text-[#1A1C1A] leading-tight">
            {T.gallery_title}
          </h2>
        </div>
        <div className="grid grid-cols-6 gap-4 md:gap-6">
          <div className="col-span-6 md:col-span-4 aspect-[16/10] overflow-hidden rounded-md">
            <img src={IMAGES.bedroom} alt="Bedroom" className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-700" data-testid="gallery-img-1" />
          </div>
          <div className="col-span-3 md:col-span-2 aspect-square overflow-hidden rounded-md">
            <img src={IMAGES.office} alt="Home office" className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-700" data-testid="gallery-img-2" />
          </div>
          <div className="col-span-3 md:col-span-2 aspect-square overflow-hidden rounded-md">
            <img src={IMAGES.hallway} alt="Hallway" className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-700" data-testid="gallery-img-3" />
          </div>
          <div className="col-span-3 md:col-span-2 aspect-square overflow-hidden rounded-md">
            <img src={IMAGES.bathroom} alt="Bathroom" className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-700" data-testid="gallery-img-4" />
          </div>
          <div className="col-span-6 md:col-span-2 aspect-square overflow-hidden rounded-md">
            <img src={IMAGES.dining} alt="Dining" className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-700" data-testid="gallery-img-5" />
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";

const partners = [
  {
    name: "GLA University",
    src: "/images/logos/gla-university.webp",
    role: "Host Institution",
    note: "Provides campus venues, academic patrons, and institutional backing for student entrepreneurship.",
  },
  {
    name: "NewGen IEDC GLAU",
    src: "/images/logos/newgen-iedc.webp",
    role: "Innovation & Entrepreneurship Center",
    note: "Supports student prototyping teams, patent awareness sessions, and early innovation grants.",
  },
  {
    name: "UP StartInUP",
    src: "/images/logos/up-startinup.webp",
    role: "State Startup Network",
    note: "Connects campus founders to Uttar Pradesh state startup policies, mentorship, and showcase events.",
  },
  {
    name: "Institution's Innovation Council",
    src: "/images/logos/iic.webp",
    role: "Ministry of Education Initiative",
    note: "Co-organizes technical workshops, startup awareness days, and campus innovation activities.",
  },
  {
    name: "Genie",
    src: "/images/logos/genie.webp",
    role: "Incubation Support",
    note: "Partners on early product validation, founder coaching, and venture prototyping.",
  },
  {
    name: "MeitY Startup Hub",
    src: "/images/logos/meity.webp",
    role: "National Startup Ecosystem",
    note: "Links campus deep-tech and AI student teams with national tech incubation pathways.",
  },
];

export default function Partners() {
  const [selectedName, setSelectedName] = useState(partners[0].name);
  const active = partners.find((p) => p.name === selectedName) ?? partners[0];

  return (
    <section id="partners" className="section--compact">
      <div className="container space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t-[3px] border-ink pt-6">
          <h2 className="uppercase">GLAU innovation partners</h2>
          <p className="text-sm text-ink-2 max-w-[44ch]">
            Select any partner to inspect how they support E-Cell founders on campus.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {partners.map((p) => {
            const isSelected = p.name === active.name;
            return (
              <article
                key={p.name}
                className={`border-2 border-ink p-4 flex flex-col items-center justify-between gap-3 min-h-[156px] transition-colors ${
                  isSelected ? "bg-accent-warm" : "bg-plate"
                }`}
              >
                <img
                  src={p.src}
                  alt={p.name}
                  width={160}
                  height={64}
                  className="h-12 sm:h-14 w-auto object-contain"
                />
                <div className="text-center space-y-2 w-full">
                  <span className="block text-sm font-medium text-ink">
                    {p.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedName(p.name)}
                    aria-pressed={isSelected}
                    className={`min-h-[44px] w-full px-3 border-2 border-ink text-xs font-medium cursor-pointer transition-colors ${
                      isSelected
                        ? "bg-ink text-plate-ink"
                        : "bg-paper text-ink hover:bg-accent"
                    }`}
                  >
                    {isSelected ? "Selected" : "Partner role"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="plate bg-plate flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="uppercase text-xl text-ink">{active.name}</h3>
            <p className="text-xs font-medium text-accent-deep mt-1">{active.role}</p>
            <p className="text-sm text-ink-2 mt-2 max-w-[65ch]">{active.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

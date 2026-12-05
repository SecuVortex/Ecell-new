"use client";

import { useState } from "react";

const startups = [
  {
    key: "tredmolen",
    name: "Tredmolen E-Cycle Pvt. Ltd",
    founder: "Mr. Sachin Singh Sengar",
    sector: "Hardware & Mobility",
    desc: "Manufacturing unit blending treadmill, cycle, and e-bike mechanics into a single convertible Tred-E-cycle.",
    highlight: "Combines indoor fitness mechanics with urban electric commuting in one patented chassis.",
    img: "/images/gallery/ai nirman 2026/DSC_0177.webp",
    tags: ["Manufacturing", "Fitness", "Mobility"],
  },
  {
    key: "merikitaab",
    name: "Meri Kitaab Pvt. Ltd.",
    founder: "Mr. Shiv Kumar Sharma",
    sector: "EdTech & Commerce",
    desc: "Online school bookstore and stationery platform built to simplify academic procurement for students and schools.",
    highlight: "Direct school-book fulfillment built to replace scattered local textbook sourcing.",
    img: "/images/gallery/tenure-10.0/IMG_2819.webp",
    tags: ["EdTech", "E-commerce", "Stationery"],
  },
  {
    key: "heptism",
    name: "Heptism",
    founder: "Mr. Atul Maurya",
    sector: "IT & Digital Consulting",
    desc: "IT services and consulting venture delivering web applications, mobile builds, and digital brand systems.",
    highlight: "Full-stack product engineering and growth support for regional founders and SMBs.",
    img: "/images/gallery/45.webp",
    tags: ["IT Services", "Consulting", "Marketing"],
  },
];

export default function Startups() {
  const [selectedKey, setSelectedKey] = useState<string>(startups[0].key);
  const active = startups.find((s) => s.key === selectedKey) ?? startups[0];

  return (
    <section id="startups" className="section--wide">
      <div className="container space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <h2 className="uppercase">Startups from LaunchPad</h2>
            <p className="lead text-ink-2">
              Student-founded companies launched out of GLA University and StartUp LaunchPad.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Spotlight startup">
            {startups.map((s) => {
              const selected = s.key === active.key;
              return (
                <button
                  key={s.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setSelectedKey(s.key)}
                  className={`min-h-[44px] px-4 border-2 border-ink text-sm font-medium cursor-pointer transition-colors ${
                    selected
                      ? "bg-ink text-plate-ink"
                      : "bg-plate text-ink hover:bg-accent-warm"
                  }`}
                >
                  {s.name.split(" ")[0]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="plate grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <figure
            className="lg:col-span-6 photo-frame aspect-[16/10] w-full overflow-hidden"
            data-slot={`startup-spotlight-${active.key}`}
            data-alt={`${active.name} spotlight`}
          >
            <img
              src={active.img}
              alt={`${active.name} showcase`}
              width={900}
              height={560}
            />
          </figure>
          <div className="lg:col-span-6 space-y-4">
            <span className="inline-block px-3 py-1 bg-accent-warm border border-ink text-sm font-medium text-ink">
              {active.sector}
            </span>
            <h3 className="uppercase text-3xl text-ink">{active.name}</h3>
            <p className="text-sm font-medium text-ink">Founder: {active.founder}</p>
            <p className="text-ink-2 leading-relaxed">{active.desc}</p>
            <p className="text-sm text-ink border-l-[3px] border-accent pl-4">
              {active.highlight}
            </p>
            <div className="pt-2 flex flex-wrap gap-2">
              {active.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-paper-2 border border-rule text-sm text-ink"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {startups.map((s) => {
            const isCurrent = s.key === active.key;
            return (
              <article
                key={s.key}
                className={`plate flex flex-col gap-3 ${
                  isCurrent ? "bg-accent-warm" : ""
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="uppercase text-xl text-ink">{s.name}</h3>
                  <button
                    type="button"
                    onClick={() => setSelectedKey(s.key)}
                    aria-pressed={isCurrent}
                    className={`min-h-[44px] px-3 border-2 border-ink text-sm font-medium shrink-0 cursor-pointer transition-colors ${
                      isCurrent
                        ? "bg-ink text-plate"
                        : "bg-plate text-ink hover:bg-accent"
                    }`}
                  >
                    {isCurrent ? "Selected" : "Inspect"}
                  </button>
                </div>
                <p className="text-sm font-medium text-ink">Founder: {s.founder}</p>
                <p className="text-sm text-ink-2 leading-relaxed">{s.desc}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";

const pillars = [
  {
    key: "genie",
    title: "GENIE",
    brief: "GLAU Ecosystem for Nurturing Innovation & Entrepreneurship.",
    description:
      "Overarching governance model uniting all entrepreneurship and innovation-based student organizations launched and nurtured at GLA University.",
    metric: "University-wide governance",
  },
  {
    key: "newgen-iedc",
    title: "NewGen IEDC",
    brief: "DST NSTEDB programme building young S&T ventures.",
    description:
      "New Generation Innovation and Entrepreneurship Development Centre launched by NSTEDB, DST, Govt. of India to support student start-up creation.",
    metric: "DST, Govt. of India",
  },
  {
    key: "iic",
    title: "IIC",
    brief: "Institution Innovation Council formed under MHRD norms.",
    description:
      "Established at GLA University, Mathura as per Innovation Cell, Ministry of HRD, Govt. of India guidelines since 2018-19.",
    metric: "Active since 2018-19",
  },
  {
    key: "startup-launchpad",
    title: "StartUp LaunchPad",
    brief: "Active campus venture studio with 21 student teams.",
    description:
      "Home to 21 active student startup teams, spanning 12 physical startups and 9 teams operating in virtual mode.",
    metric: "21 active teams (12 physical, 9 virtual)",
  },
];

export default function Pillars() {
  const [selectedKey, setSelectedKey] = useState(pillars[0].key);
  const current = pillars.find((p) => p.key === selectedKey) ?? pillars[0];

  return (
    <section id="genie" className="section">
      <div className="container space-y-8">
        <div className="section-head">
          <h2>Ecosystem pillars</h2>
          <p className="lead text-ink-2">
            Four institutional cells supporting ideation, mentorship, and early-stage incubation on campus.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2" role="tablist" aria-label="Ecosystem pillars">
          {pillars.map((p, index) => {
            const selected = p.key === current.key;
            return (
              <button
                key={p.key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setSelectedKey(p.key)}
                className={`min-h-[48px] px-4 border-2 border-ink text-left cursor-pointer transition-colors flex items-center justify-between gap-2 ${
                  selected
                    ? "bg-ink text-plate-ink"
                    : "bg-plate text-ink hover:bg-accent-warm"
                }`}
              >
                <span className="font-display uppercase text-lg">{p.title}</span>
                <span className="font-outlier num text-sm">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>

        <div className="plate grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-2">
            <span className="inline-block px-3 py-1 bg-accent-warm border border-ink text-sm font-medium text-ink">
              {current.metric}
            </span>
            <h3 className="uppercase text-3xl text-ink">{current.title}</h3>
          </div>
          <div className="lg:col-span-7 space-y-2">
            <p className="font-medium text-ink">{current.brief}</p>
            <p className="text-ink-2 leading-relaxed">{current.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

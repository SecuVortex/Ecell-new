"use client";

import { useState } from "react";
import Link from "next/link";

const storyTabs = [
  {
    key: "overview",
    label: "Overview & Mission",
    heading: "Ideas. Actions. Results.",
    lead: "Entrepreneurship Cell, GLA University exists to turn student ideas into operating companies through mentorship, workshops, and live startup sprints.",
    detail: "Across StartUp LaunchPad, SPARKL TBI, and student-led cohorts, campus founders test prototypes, pitch to operators, and ship real products.",
    ctaLabel: "Explore nine campus formats",
    ctaHref: "/initiatives",
  },
  {
    key: "founders",
    label: "How We Help Founders",
    heading: "From first spark to venture launch",
    lead: "Every semester brings structured ideation workshops, weekend hackathons, IP & compliance bootcamps, and live founder feedback rounds.",
    detail: "Student teams get direct access to Pitch Cafe critiques, alumni operator guidance, and workspace pathways inside StartUp LaunchPad.",
    ctaLabel: "See student startups",
    ctaHref: "#startups",
  },
  {
    key: "ecosystem",
    label: "Campus Ecosystem",
    heading: "Backed by institutional partners",
    lead: "E-Cell bridges student talent at GLA University with national entrepreneurship programs and technical incubators.",
    detail: "Working alongside NewGen IEDC, IIC, UP StartInUP, and SPARKL TBI, student cohorts run high-agency events year-round.",
    ctaLabel: "Meet the council",
    ctaHref: "/team",
  },
];

const stats = [
  {
    key: "members",
    label: "Student members",
    value: "2,500+",
    detail: "Active student community participating in talks, ideathons, and technical workshops across departments.",
    href: "/team",
    action: "Browse 11 student councils",
  },
  {
    key: "events",
    label: "Campus events",
    value: "36+",
    detail: "Flagship hackathons, speaker stages like TEDxGLAU, and hands-on AI build sessions hosted on campus.",
    href: "#events",
    action: "Explore events & highlights",
  },
  {
    key: "talks",
    label: "Founder talks",
    value: "60+",
    detail: "Candid conversations and Q&As with founders, alumni builders, and domain specialists.",
    href: "/gallery",
    action: "View event gallery",
  },
  {
    key: "startups",
    label: "Student startups",
    value: "40+",
    detail: "Ventures launched and mentored across StartUp LaunchPad, Techstars Startup Weekend, and Venturethon.",
    href: "#startups",
    action: "Inspect launched startups",
  },
];

export default function About({ showHeading = true }: { showHeading?: boolean }) {
  const [activeTab, setActiveTab] = useState(storyTabs[0].key);
  const [activeStat, setActiveStat] = useState(stats[1].key);

  const currentStory = storyTabs.find((t) => t.key === activeTab) ?? storyTabs[0];
  const currentStat = stats.find((s) => s.key === activeStat) ?? stats[0];

  return (
    <section id="about" className="section--wide">
      <div className="container space-y-12">
        {showHeading && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <h2 className="lg:col-span-5 uppercase">Built for GLAU founders</h2>
            <p className="lg:col-span-7 lead text-ink-2">
              Student-run non-profit fostering innovation and venture building at GLA University, Mathura.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-t-[3px] border-ink pt-8">
          <div className="lg:col-span-7 space-y-5">
            <div className="chip-rail" role="tablist" aria-label="About E-Cell topics">
              {storyTabs.map((tab) => {
                const selected = tab.key === activeTab;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveTab(tab.key)}
                    className={`min-h-[44px] px-4 border-2 border-ink text-sm font-medium shrink-0 cursor-pointer transition-colors ${
                      selected
                        ? "bg-ink text-plate-ink"
                        : "bg-plate text-ink hover:bg-accent-warm"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="space-y-3 text-ink-2" role="tabpanel">
              <p className="text-lg leading-relaxed text-ink font-medium">
                {currentStory.lead}
              </p>
              <p>{currentStory.detail}</p>
              <div className="pt-2 flex flex-wrap gap-6 text-sm font-medium">
                <Link href={currentStory.ctaHref} className="underline text-ink hover:text-accent-deep">
                  {currentStory.ctaLabel}
                </Link>
                <Link href="/about" className="underline text-ink hover:text-accent-deep">
                  Full organization story
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 border-t-2 lg:border-t-0 lg:border-l-2 border-ink pt-6 lg:pt-0 lg:pl-8 space-y-4">
            <div className="bg-plate border-2 border-ink p-4 inline-block">
              <img
                src="/images/logos/ecell-wordmark.webp"
                alt="E-Cell GLA University, Ideas. Actions. Results."
                width={260}
                height={121}
                className="h-16 w-auto object-contain"
              />
            </div>
            <div className="space-y-1">
              <h3 className="uppercase">{currentStory.heading}</h3>
              <p className="text-sm text-ink-2">
                NH-19, Chaumuhan, Mathura, Uttar Pradesh 281406.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-4 pt-8 border-t border-rule">
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {stats.map((s) => {
              const isSelected = s.key === activeStat;
              return (
                <div
                  key={s.key}
                  className={`border-2 border-ink p-4 sm:p-5 flex flex-col justify-between gap-3 transition-colors ${
                    isSelected ? "bg-accent-warm" : "bg-plate"
                  }`}
                >
                  <div className="space-y-1.5">
                    <dd className="num font-outlier text-display-s font-medium leading-none text-ink">
                      {s.value}
                    </dd>
                    <dt className="text-sm font-medium text-ink-2">{s.label}</dt>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveStat(s.key)}
                    aria-pressed={isSelected}
                    className={`min-h-[44px] px-3 border-2 border-ink text-xs font-medium cursor-pointer transition-colors self-start ${
                      isSelected
                        ? "bg-ink text-plate-ink"
                        : "bg-paper text-ink hover:bg-accent"
                    }`}
                  >
                    {isSelected ? "Selected" : "Details"}
                  </button>
                </div>
              );
            })}
          </dl>

          <div className="plate bg-plate flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm font-medium text-accent-deep">
                {currentStat.value} {currentStat.label}
              </p>
              <p className="text-sm text-ink-2 max-w-[65ch]">{currentStat.detail}</p>
            </div>
            <Link href={currentStat.href} className="btn btn--secondary btn--sm shrink-0">
              {currentStat.action}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

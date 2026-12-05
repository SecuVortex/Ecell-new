import type { Metadata } from "next";
import Initiatives from "@/components/sections/Initiatives";
import Events from "@/components/sections/Events";
import Pillars from "@/components/sections/Pillars";
import { getEventsWithPhotos } from "@/lib/events";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Nine campus formats | E-Cell GLA University",
  description: "Incubation, mentorship, competitions, flagship programs, and campus events showcase.",
};

const formats = [
  {
    title: "Founder mentorship",
    desc: "Guided sessions with operators and faculty advisors.",
    href: "#initiatives",
  },
  {
    title: "Campus incubation",
    desc: "21 active student teams across StartUp LaunchPad.",
    href: "#genie",
  },
  {
    title: "Pitch competitions",
    desc: "Ideathons, Venturethon, and Techstars Startup Weekend.",
    href: "#events",
  },
  {
    title: "Startup showcases",
    desc: "Open House demos, TEDxGLAU, and E2Summit.",
    href: "#initiatives",
  },
];

export default function InitiativesPage() {
  const events = getEventsWithPhotos();

  return (
    <>
      <section className="page-banner band--ink">
        <div className="container">
          <h1 className="hero-title uppercase text-plate-ink">Nine campus formats</h1>
          <p className="lead text-plate mt-3">
            Mentorship, StartUp LaunchPad, pitch sprints, and campus showcases for GLAU founders.
          </p>
        </div>
      </section>

      <section className="section--compact">
        <div className="container">
          <div className="mb-6">
            <h2 className="uppercase">How student builders start</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t-[3px] border-b border-ink divide-y sm:divide-y-0 sm:divide-x divide-rule">
            {formats.map((f) => (
              <div key={f.title} className="py-5 sm:px-5 first:sm:pl-0 last:sm:pr-0 space-y-1.5">
                <h3 className="uppercase text-title text-ink mt-1 mb-0.5">{f.title}</h3>
                <p className="text-sm text-ink-2 leading-relaxed">{f.desc}</p>
                <a
                  href={f.href}
                  className="inline-flex items-center min-h-[44px] text-sm underline text-ink hover:text-accent-deep"
                >
                  Jump to section
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Events events={events} />
      <Initiatives />
      <Pillars />
    </>
  );
}

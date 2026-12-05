import { Linkedin, Sparkles, Mountain, Mic, Megaphone, Lightbulb, DoorOpen, MessageSquare } from "lucide-react";

const items = [
  {
    key: "linkedinlocal",
    title: "LinkedinLocal Mathura",
    desc: "Synergizing with operators passionate about entrepreneurship, leadership, and research.",
    icon: Linkedin,
  },
  {
    key: "sparkl-tbi",
    title: "SPARKL TBI",
    desc: "Technology business incubator backing early ventures for regional economic growth.",
    icon: Sparkles,
  },
  {
    key: "tedxglau",
    title: "TEDxGLAU",
    desc: "Live speaker series sparking cross-disciplinary discussion across GLA University.",
    icon: Megaphone,
  },
  {
    key: "e2summit",
    title: "E2Summit",
    desc: "Flagship three-day conclave with talk shows, competitions, and campus workshops.",
    icon: Mountain,
  },
  {
    key: "founders-talk",
    title: "Founders Talk",
    desc: "Candid sessions with operating founders and alumni builders.",
    icon: Mic,
  },
  {
    key: "pitch-cafe",
    title: "Pitch Cafe",
    desc: "Live pitch critiques with mentors and student peers.",
    icon: Megaphone,
  },
  {
    key: "ideathon",
    title: "Ideathon",
    desc: "Guided product and startup ideation sprints.",
    icon: Lightbulb,
  },
  {
    key: "open-house",
    title: "Open House",
    desc: "Public showcase for student prototypes and active startups.",
    icon: DoorOpen,
  },
  {
    key: "snack-chat",
    title: "Snack Chat",
    desc: "Informal roundtables on product execution and campus teams.",
    icon: MessageSquare,
  },
];

export default function Initiatives() {
  return (
    <section id="initiatives" className="section band--cast">
      <div className="container">
        <div className="section-head">
          <h2>Flagship programs</h2>
          <p className="lead text-ink-2">
            Nine recurring formats running across the academic year for student builders.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-t-[3px] border-ink">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.key}
                className="p-6 border-b border-rule md:border-r md:nth-[3n]:border-r-0 flex flex-col gap-3"
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-5 h-5 text-accent-deep shrink-0" aria-hidden="true" />
                  <h3 className="uppercase text-xl text-ink">{item.title}</h3>
                </div>
                <p className="text-sm text-ink-2 leading-relaxed">{item.desc}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

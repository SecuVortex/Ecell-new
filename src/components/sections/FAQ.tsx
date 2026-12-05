import { Plus } from "lucide-react";

const FAQS = [
  {
    question: "What is the Entrepreneurship Cell?",
    answer:
      "A non-profit student organization fostering startup culture through workshops, founder talks, and venture sprints.",
  },
  {
    question: "What does E-Cell focus on?",
    answer:
      "Helping students validate startup ideas, form teams, and connect with experienced mentors.",
  },
  {
    question: "Where is E-Cell GLAU situated?",
    answer: "GLA University, Mathura, Uttar Pradesh.",
  },
  {
    question: "How can I be a part of E-Cell?",
    answer:
      "Join during semester membership drives via the contact form below or by attending campus sessions.",
  },
  {
    question: "What is the size of the Student Council?",
    answer:
      "Student coordinators and leads collaborate across campus departments each academic tenure.",
  },
  {
    question: "What kind of support do founders receive?",
    answer:
      "Mentorship, Pitch Cafe critiques, and incubation pathways via StartUp LaunchPad and SPARKL TBI.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="section band--ink">
      <div className="container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-4 space-y-3">
          <h2 className="uppercase text-plate-ink">E-Cell GLAU questions</h2>
          <p className="lead text-plate">
            Membership, council structure, and founder support at GLA University.
          </p>
        </div>

        <div className="lg:col-span-8 border-t-[3px] border-plate-ink divide-y divide-plate/25">
          {FAQS.map((faq, index) => (
            <details key={faq.question} open={index === 0} className="group py-4">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-display uppercase text-xl text-plate-ink">
                <span>{faq.question}</span>
                <Plus
                  className="w-5 h-5 shrink-0 text-accent transition-transform group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-2.5 text-plate leading-relaxed max-w-[65ch]">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

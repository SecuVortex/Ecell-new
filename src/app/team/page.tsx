import type { Metadata } from "next";
import Team from "@/components/sections/Team";
import Mentors from "@/components/sections/Mentors";

export const metadata: Metadata = {
  title: "Our Team | E-Cell GLA University",
  description: "Meet the student council cohorts and faculty mentors behind E-Cell GLA University.",
};

export default function TeamPage() {
  return (
    <>
      <section className="page-banner band--ink">
        <div className="container">
          <h1 className="hero-title uppercase text-plate-ink">Council cohorts &amp; mentors</h1>
          <p className="lead text-plate mt-3">
            Eleven student council cohorts and faculty mentors driving entrepreneurship at GLA University.
          </p>
        </div>
      </section>
      <Team showHeading={false} />
      <Mentors />
    </>
  );
}

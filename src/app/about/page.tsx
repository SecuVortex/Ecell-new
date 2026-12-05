import type { Metadata } from "next";
import About from "@/components/sections/About";
import Pillars from "@/components/sections/Pillars";
import Mentors from "@/components/sections/Mentors";

export const metadata: Metadata = {
  title: "About | E-Cell GLA University",
  description:
    "About the Entrepreneurship Cell at GLA University: mission, ecosystem pillars, and mentors.",
};

export default function AboutPage() {
  return (
    <>
      <section className="page-banner band--ink">
        <div className="container">
          <h1 className="hero-title uppercase text-plate-ink">About E-Cell GLAU</h1>
          <p className="lead text-plate mt-3">
            Student-led startup cell fostering campus ventures through mentorship, events, and resources.
          </p>
        </div>
      </section>
      <About showHeading={false} />
      <Pillars />
      <Mentors />
    </>
  );
}

import type { Metadata } from "next";
import ContactForm from "@/components/sections/ContactForm";

export const metadata: Metadata = {
  title: "Contact | E-Cell GLA University",
  description: "Get in touch with the Entrepreneurship Cell of GLA University, Mathura.",
};

export default function ContactPage() {
  return (
    <>
      <section className="page-banner band--ink">
        <div className="container">
          <h1 className="hero-title uppercase text-plate-ink">Contact E-Cell GLAU</h1>
          <p className="lead text-plate mt-3">
            GLA University, Mathura (ecell@gla.ac.in, +91 8076527770).
          </p>
        </div>
      </section>
      <ContactForm showHeading={false} />
    </>
  );
}

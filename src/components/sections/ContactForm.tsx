"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactInput } from "@/lib/validators/contact";
import { Mail, Phone, MapPin, Check, Loader2 } from "lucide-react";

export default function ContactForm({ showHeading = true }: { showHeading?: boolean }) {
  const [submitState, setSubmitState] = useState<"idle" | "unwired" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactInput>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (data: ContactInput) => {
    setSubmitState("idle");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const payload = await res.json().catch(() => ({}));

      if (res.status === 501 || payload.error === "not_configured") {
        setSubmitState("unwired");
      } else if (res.ok) {
        setSubmitState("success");
        reset();
      } else {
        setSubmitState("error");
      }
    } catch {
      setSubmitState("error");
    }
  };

  return (
    <section id="contact" className="section">
      <div id="join" className="container">
        {showHeading && (
          <div className="section-head">
            <h2>Contact E-Cell</h2>
            <p className="lead text-ink-2">
              Join campus initiatives, pitch an idea, or partner on an event.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleSubmit(onSubmit)}
            data-endpoint=""
            className="lg:col-span-7 bg-plate border-[3px] border-ink p-6 sm:p-8 space-y-3"
            noValidate
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-ink mb-1">
                Name (required)
              </label>
              <input
                id="name"
                type="text"
                autoComplete="name"
                placeholder="Aarav Sharma"
                aria-required="true"
                aria-invalid={errors.name ? "true" : undefined}
                aria-describedby={errors.name ? "name-error" : undefined}
                {...register("name")}
                className="field"
              />
              <p id="name-error" className="field-help text-error" role="alert">
                {errors.name?.message ?? ""}
              </p>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-ink mb-1">
                Email (required)
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="name@gla.ac.in"
                aria-required="true"
                aria-invalid={errors.email ? "true" : undefined}
                aria-describedby={errors.email ? "email-error" : undefined}
                {...register("email")}
                className="field"
              />
              <p id="email-error" className="field-help text-error" role="alert">
                {errors.email?.message ?? ""}
              </p>
            </div>

            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-ink mb-1">
                Subject (required)
              </label>
              <input
                id="subject"
                type="text"
                placeholder="Membership or startup pitch"
                aria-required="true"
                aria-invalid={errors.subject ? "true" : undefined}
                aria-describedby={errors.subject ? "subject-error" : undefined}
                {...register("subject")}
                className="field"
              />
              <p id="subject-error" className="field-help text-error" role="alert">
                {errors.subject?.message ?? ""}
              </p>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-ink mb-1">
                Message (required)
              </label>
              <textarea
                id="message"
                rows={4}
                placeholder="Share your branch or startup question"
                aria-required="true"
                aria-invalid={errors.message ? "true" : undefined}
                aria-describedby={errors.message ? "message-error" : undefined}
                {...register("message")}
                className="field min-h-[120px] resize-y"
              />
              <p id="message-error" className="field-help text-error" role="alert">
                {errors.message?.message ?? ""}
              </p>
            </div>

            <div className="pt-1">
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn--primary w-full sm:w-auto"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4" aria-hidden="true" />
                    Sending…
                  </>
                ) : (
                  "Send message"
                )}
              </button>
            </div>

            <p className="field-help" role="status" aria-live="polite">
              {submitState === "unwired" &&
                "Nothing was sent: email delivery is not connected yet. Write to ecell@gla.ac.in directly."}
              {submitState === "success" && (
                <span className="inline-flex items-center gap-2 text-success font-medium">
                  <Check className="w-4 h-4" aria-hidden="true" />
                  Message recorded.
                </span>
              )}
              {submitState === "error" && (
                <span className="text-error font-medium">
                  Check the highlighted fields or email ecell@gla.ac.in directly.
                </span>
              )}
            </p>
          </form>

          <aside className="lg:col-span-5 border-t-[3px] border-ink pt-6 space-y-5">
            <div className="flex items-start gap-4">
              <Mail className="w-5 h-5 text-accent-deep mt-1 shrink-0" aria-hidden="true" />
              <div>
                <h3 className="uppercase text-lg text-ink">Email</h3>
                <a href="mailto:ecell@gla.ac.in" className="text-ink-2 underline">
                  ecell@gla.ac.in
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 pt-4 border-t border-rule">
              <Phone className="w-5 h-5 text-accent-deep mt-1 shrink-0" aria-hidden="true" />
              <div>
                <h3 className="uppercase text-lg text-ink">Phone</h3>
                <a href="tel:+918076527770" className="text-ink-2 underline">
                  +91 8076527770
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 pt-4 border-t border-rule">
              <MapPin className="w-5 h-5 text-accent-deep mt-1 shrink-0" aria-hidden="true" />
              <div>
                <h3 className="uppercase text-lg text-ink">Campus address</h3>
                <p className="text-ink-2 text-sm leading-relaxed">
                  GLA University, NH-19, Chaumuhan, Mathura, UP 281406.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-rule">
              <a
                href="https://maps.google.com/?q=GLA+University+Mathura"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary w-full"
              >
                Open campus map
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

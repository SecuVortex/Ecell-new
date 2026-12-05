"use client";

import Link from "next/link";
import { useState } from "react";
import { Twitter, Facebook, Instagram, Linkedin, ArrowRight, Loader2 } from "lucide-react";

const socialLinks = [
  { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
  { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
];

const usefulLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Our Team", href: "/team" },
  { name: "Initiatives", href: "/initiatives" },
  { name: "StartUps", href: "/#startups" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
];

function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [notice, setNotice] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setNotice("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const payload = await res.json().catch(() => ({}));
      if (res.status === 501 || payload.error === "not_configured") {
        setNotice("Nothing was sent: newsletter delivery is not connected yet.");
      } else if (!res.ok) {
        setNotice("Enter a valid email address and try again.");
      } else {
        setNotice("Subscription recorded.");
        setEmail("");
      }
    } catch {
      setNotice("Nothing was sent: could not reach the server.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubscribe}
      data-endpoint=""
      className="space-y-1.5 max-w-sm"
      aria-labelledby="newsletter-heading"
    >
      <div className="flex gap-2">
        <label htmlFor="email-newsletter" className="visually-hidden">
          Email address
        </label>
        <input
          id="email-newsletter"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="name@gla.ac.in"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="field"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="btn btn--secondary shrink-0"
          aria-label="Join event dispatches"
        >
          {isLoading ? (
            <Loader2 className="w-5 h-5" aria-hidden="true" />
          ) : (
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </div>
      <p className="field-help text-plate" aria-live="polite">
        {notice}
      </p>
    </form>
  );
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-8 border-b border-ink-2 items-start">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center gap-3">
              <img
                src="/images/logos/ecell-mark-orange.webp"
                alt=""
                width={34}
                height={34}
                className="w-8 h-8 object-contain"
              />
              <span className="font-display font-bold text-2xl uppercase text-plate-ink">
                E-Cell GLAU
              </span>
            </div>
            <p className="text-plate text-sm max-w-[62ch] leading-relaxed">
              Entrepreneurship Cell of GLA University, Mathura (17km Stone, NH-19, Chaumuhan, Uttar Pradesh 281406). Student-run campus startup portfolio and events showcase.
            </p>
            <p className="text-sm text-plate flex flex-wrap gap-x-6 gap-y-1">
              <a href="mailto:ecell@gla.ac.in">ecell@gla.ac.in</a>
              <a href="tel:+918076527770">+91 8076527770</a>
            </p>
          </div>

          <div className="lg:col-span-5 space-y-2">
            <h3 className="font-display text-lg uppercase text-plate-ink" id="newsletter-heading">
              Event dispatches
            </h3>
            <NewsletterForm />
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 text-sm text-plate">
          <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Footer navigation">
            {usefulLinks.map((link) => (
              <Link key={link.name} href={link.href}>
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="inline-flex items-center justify-center w-11 h-11 border border-ink-2 text-plate hover:border-accent hover:text-accent"
              >
                <social.icon className="w-4 h-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

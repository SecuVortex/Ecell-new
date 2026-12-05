"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, Home, Images, Mail, Users } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Initiatives", href: "/initiatives" },
  { name: "Our Team", href: "/team" },
  { name: "Gallery", href: "/gallery" },
  { name: "About Us", href: "/about" },
  { name: "Contact Us", href: "/contact" },
];

const appDockLinks = [
  { name: "Home", href: "/", icon: Home },
  { name: "Events", href: "/initiatives", icon: CalendarDays },
  { name: "Team", href: "/team", icon: Users },
  { name: "Gallery", href: "/gallery", icon: Images },
  { name: "Contact", href: "/contact", icon: Mail },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <>
      <header className="site-nav">
        <div className="container site-nav__inner">
          <Link
            href="/"
            className="site-nav__brand"
            aria-label="E-Cell GLA University Home"
          >
            <img
              src="/images/logos/ecell-mark-orange.webp"
              alt=""
              width={34}
              height={34}
              className="w-8 h-8 object-contain"
            />
            <span>E-Cell GLAU</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6" aria-label="Primary">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="site-nav__link"
                aria-current={pathname === link.href ? "page" : undefined}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center">
            <Link href="/contact" className="btn btn--secondary btn--sm">
              Join E-Cell
            </Link>
          </div>

          <div className="flex md:hidden items-center gap-3 shrink-0">
            <Link
              href="/about"
              className="text-sm font-medium text-plate-ink px-2 py-2.5 whitespace-nowrap hover:text-accent transition-colors"
              aria-current={pathname === "/about" ? "page" : undefined}
            >
              About
            </Link>
            <Link href="/contact" className="btn btn--primary btn--sm">
              Join
            </Link>
          </div>
        </div>
      </header>

      <nav className="mobile-app-dock md:hidden" aria-label="Mobile app navigation">
        <div className="mobile-app-dock__grid">
          {appDockLinks.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="mobile-app-dock__item"
                aria-current={isActive ? "page" : undefined}
              >
                <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}

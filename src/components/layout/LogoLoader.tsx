"use client";

import { useEffect, useState } from "react";

/**
 * Animated E-Cell brand loader shared between the non-blocking initial intro
 * splash (`mode="intro"`) and the App Router route transition screen (`mode="route"`).
 */
export default function LogoLoader({ mode = "intro" }: { mode?: "intro" | "route" }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (mode !== "intro") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const showTimer = window.setTimeout(() => setVisible(true), 0);
    const hideTimer = window.setTimeout(() => setVisible(false), 780);
    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, [mode]);

  if (mode === "intro" && !visible) {
    return null;
  }

  return (
    <div
      className={mode === "intro" ? "ecell-loader ecell-loader--intro" : "ecell-loader"}
      role={mode === "route" ? "status" : undefined}
      aria-label={mode === "route" ? "Loading page" : undefined}
      aria-hidden={mode === "intro" ? "true" : undefined}
    >
      <div className="relative flex flex-col items-center gap-4 text-center px-6">
        <div className="relative flex items-center justify-center w-28 h-28">
          <span className="ecell-loader__ring" aria-hidden="true" />
          <span className="ecell-loader__ring ecell-loader__ring--inner" aria-hidden="true" />
          <img
            src="/images/logos/ecell-mark-orange.webp"
            alt={mode === "route" ? "E-Cell GLA University" : ""}
            width={56}
            height={72}
            className="ecell-loader__emblem relative z-10 w-14 h-auto object-contain"
          />
        </div>

        <p className="font-display uppercase text-title text-plate-ink">
          E-Cell GLA University
        </p>

        <div className="ecell-loader__bar" aria-hidden="true">
          <div className="ecell-loader__bar-fill" />
        </div>
      </div>
    </div>
  );
}

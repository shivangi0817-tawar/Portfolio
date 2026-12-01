"use client";

import { useEffect, useState } from "react";

/**
 * The palette of background "moods". Each one is a different blue-toned wash;
 * `void` is the near-black reset so the page breathes back to plain black.
 */
const TONES = [
  { id: "abyss", label: "Deep blue bloom" },
  { id: "midnight", label: "Midnight navy" },
  { id: "void", label: "Black reset" },
  { id: "indigo", label: "Indigo sweep" },
  { id: "cyan", label: "Cyan corona" },
  { id: "steel", label: "Steel horizon" },
  { id: "violet", label: "Violet haze" },
] as const;

type ToneId = (typeof TONES)[number]["id"];

/** Which wash belongs to which section, top to bottom. */
const SECTION_TONES: ToneId[] = [
  "abyss", // Hero
  "midnight", // About
  "void", // Projects
  "indigo", // Prototypes
  "cyan", // Expertise
  "steel", // Journey
  "violet", // Research
  "indigo", // Certifications
  "midnight", // Footer
];

/**
 * A fixed, full-viewport colour field behind everything. The active wash
 * cross-dissolves as you scroll from one section to the next, so the page
 * never sits on a flat black plate - it shifts through blues and drops back
 * to black on purpose. Slow drifting orbs keep it alive while you're still.
 */
export default function BackgroundField() {
  const [activeTone, setActiveTone] = useState<ToneId>(SECTION_TONES[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main > section, footer")
    );
    if (!sections.length) return;

    let raf = 0;
    let current = 0;

    const pick = () => {
      raf = 0;
      // The line that decides which section "wins" - a little above centre so
      // the wash changes as a section comes up to meet you.
      const anchor = window.innerHeight * 0.4;
      let bestIndex = current;
      let bestDistance = Infinity;

      sections.forEach((section, i) => {
        const rect = section.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > window.innerHeight + 120) return;
        const centre = rect.top + rect.height / 2;
        const distance = Math.abs(centre - anchor);
        if (distance < bestDistance) {
          bestDistance = distance;
          bestIndex = i;
        }
      });

      if (bestIndex !== current) {
        current = bestIndex;
        setActiveTone(
          SECTION_TONES[Math.min(bestIndex, SECTION_TONES.length - 1)] ?? "abyss"
        );
      }
    };

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(pick);
    };

    // Sections mount late on first paint, so give the layout a beat to settle.
    const boot = window.setTimeout(() => {
      pick();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
    }, 120);

    return () => {
      window.clearTimeout(boot);
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="bg-field" aria-hidden="true">
      {/* Washes that cross-dissolve as the page scrolls */}
      <div className="bg-layer bg-washes">
        {TONES.map((tone) => (
          <span
            key={tone.id}
            className={`bg-wash bg-wash-${tone.id}${
              tone.id === activeTone ? " is-active" : ""
            }`}
          />
        ))}
      </div>

      {/* Perpetually drifting blooms, on top of the washes */}
      <div className="bg-layer bg-orbs">
        <span className="bg-orb bg-orb-1" />
        <span className="bg-orb bg-orb-2" />
        <span className="bg-orb bg-orb-3" />
      </div>

      {/* A slow sheen that wipes across, dissolving the washes into each other */}
      <span className="bg-sheen" aria-hidden="true" />

      {/* Keeps the edges dark so text always stays legible */}
      <span className="bg-vignette" aria-hidden="true" />
    </div>
  );
}
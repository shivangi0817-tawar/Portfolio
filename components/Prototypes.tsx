"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

type Prototype = {
  id: string;
  name: string;
  role: string;
  year: string;
  blurb: string;
  /** Phone screens shown stacked behind each other in 3D. */
  screens: { src: string; alt: string }[];
  tags: string[];
  visual: { from: string; to: string };
  link: { label: string; href: string };
};

const PROTOTYPES: Prototype[] = [
  {
    id: "swarit",
    name: "Swarit",
    role: "Voice-first platform for rural communities",
    year: "2025",
    blurb:
      "A voice-first digital platform that helps rural and underserved communities find sustainable work, report issues, and preserve cultural knowledge using regional-language voice notes.",
    screens: [
      { src: "/projects/swarit-1.jpg", alt: "Swarit - language selection and intro" },
      { src: "/projects/swarit-2.jpg", alt: "Swarit - client and craftsman identity choice" },
    ],
    tags: ["UI/UX", "Figma Prototype", "Accessibility", "Voice-First"],
    visual: { from: "#12362f", to: "#22c55e" },
    link: {
      label: "Figma prototype",
      href: "https://www.figma.com/proto/igqO6xlABxHys8ya981ff4/Swarit?node-id=1-2&starting-point-node-id=17%3A56&t=IoWBvWI2lJS8d1jq-1",
    },
  },
  {
    id: "synchroner",
    name: "SyncHer",
    role: "Wellness app with an adult / teen mode",
    year: "2025",
    blurb:
      "A nutrition and wellness companion that switches between an adult and a teen experience from a single toggle - balance, nourish, glow - with protected content for younger users.",
    screens: [
      { src: "/projects/synchroner-1.jpg", alt: "SyncHer - adult / teen switcher" },
      { src: "/projects/synchroner-2.jpg", alt: "SyncHer - adults welcome screen" },
    ],
    tags: ["UI/UX", "Figma Prototype", "Mobile App", "Design System"],
    visual: { from: "#3a1f3d", to: "#e879c7" },
    link: {
      label: "Figma prototype",
      href: "https://www.figma.com/proto/X4oPKA9AMlGfJPGTDCWL1q/SyncHer-prototype?node-id=105-6&p=f&t=iho6amdsEw9P6Qpb-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1",
    },
  },
];

/**
 * A stack of phone screens held in 3D. The stack lifts apart on hover and
 * follows the pointer with a shallow parallax, so it reads as a physical
 * object rather than a flat image.
 */
function PhoneStack({ prototype }: { prototype: Prototype }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const wrap = wrapRef.current;
    if (!wrap) return;

    let raf = 0;
    const onMove = (e: MouseEvent) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const rect = wrap.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        wrap.style.setProperty("--tilt-x", `${-py * 14}deg`);
        wrap.style.setProperty("--tilt-y", `${px * 18}deg`);
        wrap.style.setProperty("--glare-x", `${50 + px * 60}%`);
        wrap.style.setProperty("--glare-y", `${50 + py * 60}%`);
      });
    };
    const onLeave = () => {
      wrap.style.setProperty("--tilt-x", "0deg");
      wrap.style.setProperty("--tilt-y", "0deg");
    };

    wrap.addEventListener("mousemove", onMove);
    wrap.addEventListener("mouseleave", onLeave);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      wrap.removeEventListener("mousemove", onMove);
      wrap.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  const io = useInView(wrapRef);
  useEffect(() => {
    if (io) setEntered(true);
  }, [io]);

  return (
    <div
      className={`phone-stack${entered ? " is-in" : ""}`}
      ref={wrapRef}
      style={
        {
          "--visual-from": prototype.visual.from,
          "--visual-to": prototype.visual.to,
        } as React.CSSProperties
      }
      onMouseEnter={() => setEntered(true)}
    >
      <div className="phone-stack-inner">
        {prototype.screens.map((screen, i) => {
          // `active` now selects which screen is fully forward; the rest stack behind.
          const isFront = i === active;
          const depth = Math.abs(i - active);
          return (
            <div
              key={screen.src}
              className={`phone${isFront ? " phone-front" : " phone-behind"}${isFront ? " is-active" : ""}`}
              style={
                {
                  "--phone-z": prototype.screens.length - depth,
                  zIndex: isFront ? 6 : 4 - depth,
                } as React.CSSProperties
              }
              onClick={() => setActive(i)}
              role="button"
              tabIndex={0}
              aria-label={screen.alt}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActive(i);
                }
              }}
            >
              <div className="phone-notch" aria-hidden="true" />
              <img src={screen.src} alt={screen.alt} loading="lazy" decoding="async" />
              <div className="phone-glare" aria-hidden="true" />
            </div>
          );
        })}
        <div className="phone-shadow" aria-hidden="true" />
      </div>

      {/* Dots pick which screen sits in front */}
      {prototype.screens.length > 1 && (
        <div className="phone-dots" role="tablist" aria-label={`${prototype.name} screens`}>
          {prototype.screens.map((screen, i) => (
            <button
              key={screen.src}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Screen ${i + 1}`}
              className={i === active ? "is-active" : ""}
              onClick={() => setActive(i)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/** Tiny helper: fire once when an element first scrolls into view. */
function useInView(ref: React.RefObject<HTMLElement>) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return inView;
}

export default function Prototypes() {
  return (
    <section className="prototypes" id="prototypes" aria-labelledby="prototypes-title">
      <div className="prototypes-head">
        <p className="eyebrow" data-reveal="true">
          04 / Prototypes
        </p>
        <h2 id="prototypes-title" data-reveal="true" style={{ "--reveal-delay": "80ms" } as React.CSSProperties}>
          Interactive
          <br />
          <em>prototypes.</em>
        </h2>
        <p className="prototypes-body" data-reveal="true" style={{ "--reveal-delay": "160ms" } as React.CSSProperties}>
          Two mobile concepts designed and prototyped end to end in Figma — a
          voice-first platform for rural communities and an adaptive wellness
          app with a dual adult / teen experience. Building them sharpened my
          UI/UX eye and took me deep into Figma&apos;s prototyping, components
          and variant system.
        </p>
      </div>

      {/* Two cards, equal height, side by side */}
      <div className="prototypes-grid">
        {PROTOTYPES.map((prototype, i) => (
          <article
            className="prototype-card"
            key={prototype.id}
            data-reveal="true"
            style={{ "--reveal-delay": `${i * 120}ms` } as React.CSSProperties}
          >
            <PhoneStack prototype={prototype} />

            <div className="prototype-copy">
              <div className="prototype-heading">
                <h3>{prototype.name}</h3>
                <span className="prototype-year">{prototype.year}</span>
              </div>
              <p className="prototype-role">{prototype.role}</p>
              <p className="prototype-blurb">{prototype.blurb}</p>

              <ul className="prototype-tags">
                {prototype.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>

              <a
                className="prototype-link"
                href={prototype.link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${prototype.name} - ${prototype.link.label} (opens in a new tab)`}
              >
                <span>{prototype.link.label}</span>
                <ArrowUpRight size={18} aria-hidden />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
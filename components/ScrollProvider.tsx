"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";

const REVEAL_TRANSITION =
  "opacity .9s cubic-bezier(.2,.65,.3,1), transform .9s cubic-bezier(.2,.65,.3,1)";
const HERO_LINE_TRANSITION =
  "transform 1.1s cubic-bezier(.2,.65,.3,1), opacity .9s cubic-bezier(.2,.65,.3,1)";
const CHAPTER_TRANSITION =
  "opacity 1s cubic-bezier(.2,.65,.3,1), transform 1s cubic-bezier(.2,.65,.3,1)";

/** Reveal a single element in place. */
function reveal(el: HTMLElement) {
  if (el.matches("[data-reveal]")) {
    const delay = getComputedStyle(el).getPropertyValue("--reveal-delay");
    el.style.transition = REVEAL_TRANSITION;
    el.style.transitionDelay = delay || "0ms";
    el.style.opacity = "1";
    el.style.transform = "translateY(0)";
  } else if (el.matches("[data-hero-line]")) {
    el.style.transition = HERO_LINE_TRANSITION;
    el.style.opacity = "1";
    el.style.transform = "translateY(0)";
  } else if (el.matches("[data-story-chapter]")) {
    el.style.transition = CHAPTER_TRANSITION;
    el.style.opacity = "1";
    el.style.transform = "translateY(0)";
  } else if (el.matches(".project-image")) {
    el.querySelectorAll<HTMLElement>(".image-mask span").forEach((span, i) => {
      span.style.transition = `opacity .6s cubic-bezier(.2,.65,.3,1) ${i * 18}ms`;
      span.style.opacity = "0";
    });
  }
}

/** Show every scroll-linked element immediately (reduced-motion path). */
function showEverything() {
  document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
    el.style.opacity = "1";
    el.style.transform = "none";
  });
  document.querySelectorAll<HTMLElement>("[data-hero-line]").forEach((el) => {
    el.style.opacity = "1";
    el.style.transform = "none";
  });
  document.querySelectorAll<HTMLElement>("[data-story-chapter]").forEach((el) => {
    el.style.opacity = "1";
    el.style.transform = "none";
  });
  // The 25 mask stripes would otherwise cover every project image forever
  document.querySelectorAll<HTMLElement>(".image-mask span").forEach((span) => {
    span.style.opacity = "0";
  });
}

/**
 * SmoothScroll — Lenis-based smooth (inertial) scrolling, like aerukart.com.
 *
 * On top of the smooth scroll it drives the scroll-linked reveals:
 *   • [data-reveal]          → fade + rise (staggered via --reveal-delay)
 *   • [data-hero-line]       → wipes up from behind its mask
 *   • [data-story-chapter]   → fade + rise
 *   • .project-image .image-mask span → 25 stripes wipe away, 18ms stagger
 */
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      showEverything();
      return;
    }

    // ---------- Lenis smooth scroll ----------
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    const raf = (time: number) => {
      lenis.raf(time);
      rafRef.current = requestAnimationFrame(raf);
    };
    rafRef.current = requestAnimationFrame(raf);

    // ---------- Scroll-linked reveals ----------
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          reveal(entry.target as HTMLElement);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(
        "[data-reveal], [data-hero-line], [data-story-chapter], .project-image"
      )
    );

    targets.forEach((el) => observer.observe(el));

    // Anything already on screen when the page loads reveals immediately,
    // so the hero and the first project row never sit hidden.
    const fold = window.innerHeight * 0.92;
    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < fold && rect.bottom > 0) {
        reveal(el);
        observer.unobserve(el);
      }
    });

    return () => {
      cancelAnimationFrame(rafRef.current);
      lenis.destroy();
      observer.disconnect();
    };
  }, []);

  return <>{children}</>;
}
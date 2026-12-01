"use client";

import { useEffect, useRef } from "react";
import { JOURNEY } from "@/lib/site";

export default function Journey() {
  const railRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rail = railRef.current;
    const timeline = timelineRef.current;
    if (!rail || !timeline) return;

    // Reduced motion: show the rail fully drawn and every dot lit
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const fill = rail.querySelector<HTMLElement>(".journey-fill");
      if (fill) fill.style.transform = "scaleY(1)";
      timeline.querySelectorAll<HTMLElement>(".journey-item").forEach((item) => {
        item.classList.add("is-reached");
      });
      return;
    }

    const fill = rail.querySelector<HTMLElement>(".journey-fill");
    const items = Array.from(timeline.querySelectorAll<HTMLElement>(".journey-item"));
    let raf = 0;

    const update = () => {
      raf = 0;
      const rect = timeline.getBoundingClientRect();
      const start = window.innerHeight * 0.55;
      const raw = (start - rect.top) / rect.height;
      const progress = Math.min(1, Math.max(0, raw));

      if (fill) fill.style.transform = `scaleY(${progress})`;

      // Light each dot once the rail reaches it
      items.forEach((item) => {
        const dot = item.querySelector<HTMLElement>(".journey-dot");
        if (!dot) return;
        const reached = dot.getBoundingClientRect().top < start;
        item.classList.toggle("is-reached", reached);
      });
    };

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className="about-journey section-pad" id="journey" aria-labelledby="journey-title">
      <div className="journey-heading">
        <p className="eyebrow" data-reveal="true">
          06 / Journey
        </p>
        <h2 id="journey-title" data-reveal="true" style={{ "--reveal-delay": "80ms" } as React.CSSProperties}>
          From the classroom
          <br />
          <em>to live systems.</em>
        </h2>
      </div>

      <div className="journey-timeline" ref={timelineRef}>
        <div className="journey-rail" ref={railRef} aria-hidden="true">
          <div className="journey-fill" />
        </div>
        <ol className="journey-list">
          {JOURNEY.map((item, i) => (
            <li
              className={`journey-item${item.highlight ? " journey-item-highlight" : ""}${item.current ? " is-current" : ""}`}
              key={item.title}
              data-reveal="true"
              style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}
            >
              <span className="journey-dot" aria-hidden="true" />
              <p className="journey-meta">
                <span className="journey-date">{item.date}</span>
              </p>
              <h3>{item.title}</h3>
              <p className="journey-role">{item.role}</p>
              <p className="journey-description">{item.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
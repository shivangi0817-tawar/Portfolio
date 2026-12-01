"use client";

import { useEffect, useRef, useState } from "react";
import RollText from "@/components/RollText";
import { EXPERTISE } from "@/lib/site";

function ArrowIcon() {
  return (
    <svg className="arrow-icon" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="butt" strokeLinejoin="miter" aria-hidden="true" focusable="false">
      <path d="M6 18 18 6M6 6h12v12" />
    </svg>
  );
}

/** Grid resolution of the pixel-formation overlay (16x10 suits the preview's 16/10 frame). */
const PIXEL_COLS = 16;
const PIXEL_ROWS = 10;

/**
 * The preview card. The active discipline's image fills the frame, and a grid
 * of pixel blocks reassembles the same image on top of it whenever the card is
 * hovered - a pixelated formation that sweeps across from the top-left.
 */
function ExpertisePreview({ active }: { active: number }) {
  return (
    <div className="expertise-preview" data-reveal="true" style={{ "--reveal-delay": "220ms" } as React.CSSProperties}>
      {EXPERTISE.map((item, i) => (
        <div
          key={item.number}
          className={`expertise-swatch${i === active ? " active" : ""}`}
          style={
            {
              "--visual-from": item.visual.from,
              "--visual-to": item.visual.to,
              "--expertise-image": `url(${item.image})`,
            } as React.CSSProperties
          }
          aria-hidden={i !== active}
        >
          <img className="expertise-swatch-img" src={item.image} alt="" loading="lazy" decoding="async" />
          <span className="expertise-swatch-scrim" aria-hidden="true" />
          <span className="expertise-swatch-num">{item.number}</span>
          <span className="expertise-swatch-word">{item.accent}</span>
          <span className="expertise-pixels" aria-hidden="true">
            {Array.from({ length: PIXEL_COLS * PIXEL_ROWS }).map((_, n) => (
              <i
                key={n}
                style={{ "--c": n % PIXEL_COLS, "--r": Math.floor(n / PIXEL_COLS) } as React.CSSProperties}
              />
            ))}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function Expertise() {
  const [active, setActive] = useState(0);
  const paused = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      // Never auto-advance while the user is interacting
      if (!paused.current) setActive((i) => (i + 1) % EXPERTISE.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const dir = e.key === "ArrowDown" ? 1 : -1;
    setActive((i) => (i + dir + EXPERTISE.length) % EXPERTISE.length);
  };

  const current = EXPERTISE[active];

  return (
    <section className="expertise section-pad" id="expertise" aria-labelledby="expertise-title">
      <p className="eyebrow" data-reveal="true">
        05 / What I do
      </p>
      <h2 className="approach-title" id="expertise-title" data-reveal="true" style={{ "--reveal-delay": "80ms" } as React.CSSProperties}>
        Security first,
        <br />
        <em>craft always.</em>
      </h2>

      <div className="expertise-content">
        <div className="expertise-intro">
          <p data-reveal="true" style={{ "--reveal-delay": "160ms" } as React.CSSProperties}>
            Four disciplines, one standard. I move between them as the brief demands —
            sometimes a single project needs all four at once.
          </p>
        </div>

        <ExpertisePreview active={active} />

        <div className="expertise-list">
          <div
            role="tablist"
            aria-label="Expertise"
            aria-orientation="vertical"
            onMouseLeave={() => setActive(0)}
            onMouseEnter={() => { paused.current = true; }}
            onKeyDown={onKeyDown}
          >
            {EXPERTISE.map((item, i) => (
              <button
                key={item.number}
                type="button"
                role="tab"
                id={`expertise-tab-${item.number}`}
                aria-selected={i === active}
                aria-controls="expertise-panel"
                tabIndex={i === active ? 0 : -1}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                <span className="expertise-number">{item.number}</span>
                <span>
                  {item.title} <em>{item.accent}</em>
                </span>
              </button>
            ))}
          </div>
          <div
            role="tabpanel"
            id="expertise-panel"
            aria-labelledby={`expertise-tab-${current.number}`}
            tabIndex={0}
          >
            {current.description}
          </div>
          <a className="button button-blue expertise-more" href="#work">
            <RollText text="See the work" animate={false} /> <ArrowIcon />
          </a>
        </div>
      </div>
    </section>
  );
}
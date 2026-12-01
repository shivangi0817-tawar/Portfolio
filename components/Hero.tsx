"use client";

import { useEffect, useState } from "react";
import RollText from "@/components/RollText";
import { HERO } from "@/lib/site";

function Cta({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a className="button" href={href} data-reveal="true">
      <RollText text={children as string} animate={false} />
    </a>
  );
}

/**
 * Slow typewriter under the name. Types one phrase out, holds it, deletes it,
 * then moves to the next — no caret, just the letters. Reduced motion shows
 * the first phrase and stops.
 */
function RotatingLine({ phrases }: { phrases: string[] }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(phrases[0]);
      return;
    }
    const phrase = phrases[index % phrases.length];
    let timer: number;

    if (!deleting && text === phrase) {
      // Hold the finished phrase before clearing it
      timer = window.setTimeout(() => setDeleting(true), 1900);
    } else if (deleting && text === "") {
      timer = window.setTimeout(() => {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      }, 260);
    } else {
      const step = deleting ? 45 : 95;
      timer = window.setTimeout(() => {
        setText((t) =>
          deleting ? phrase.slice(0, Math.max(0, t.length - 1)) : phrase.slice(0, t.length + 1)
        );
      }, step);
    }

    return () => window.clearTimeout(timer);
  }, [text, deleting, index, phrases]);

  return (
    <p className="hero-rotating" data-reveal="true" style={{ "--reveal-delay": "300ms" } as React.CSSProperties}>
      <span className="hero-rotating-text">{text}</span>
    </p>
  );
}

/**
 * Portrait plate.
 *
 * Two copies of the same cut-out sit on one shared geometry:
 *   • the copy below the rim is clipped INTO the circle, so the lower part of
 *     the photo lives inside the circle;
 *   • the copy above the rim is left free, so the head and hair stand in front
 *     of the plate, uncut.
 * The circle itself sits behind both copies, so its outline only shows in the
 * gaps around her silhouette and never crosses her face.
 */
// function HeroPortrait() {
//   return (
//     <div className="hero-portrait" data-reveal="true" style={{ "--reveal-delay": "420ms" } as React.CSSProperties}>
//       <div className="portrait" role="img" aria-label="Portrait of Shivangi Tawar">
//         {/* Glow + circle plate, both behind the photo */}
//         <span className="portrait-halo" aria-hidden="true" />
//         <span className="portrait-circle" aria-hidden="true" />

//         {/* Head + hair above the rim, free and uncut */}
//         <div className="portrait-breakout" aria-hidden="true">
//           <img className="portrait-img" src="/portrait/shivangi.png" alt="" decoding="async" />
//         </div>

//         {/* Everything from the rim down, inside the circle */}
//         <div className="portrait-orb" aria-hidden="true">
//           <img className="portrait-img" src="/portrait/shivangi.png" alt="" decoding="async" />
//         </div>
//       </div>
//     </div>
//   );
// }

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-stage">
        <div className="home-glow" aria-hidden="true" />
        <div className="story-grid" aria-hidden="true">
          {Array.from({ length: 13 }).map((_, i) => (
            <i key={i} />
          ))}
        </div>
        <div className="hero-grain" aria-hidden="true" />

        <div className="hero-copy-anchor">
          <div className="hero-copy">
            <h1 id="hero-title">
              <span className="hero-line">
                <span data-hero-line="true">{HERO.line1}</span>
              </span>
              <span className="hero-line">
                <span data-hero-line="true" className="hero-line-2">
                  {HERO.line2.before}
                  <em>{HERO.line2.em}</em>
                  {HERO.line2.after}
                </span>
              </span>
            </h1>
            <RotatingLine phrases={[...HERO.rotating]} />
            <div className="hero-ctas">
              <Cta href={HERO.cta.href}>{HERO.cta.label}</Cta>
              <Cta href={HERO.ctaSecondary.href}>{HERO.ctaSecondary.label}</Cta>
            </div>
          </div>

         {/* <HeroPortrait /> */}
        </div>
        

        {/* Marquee — tools & platforms from TECHNICAL SKILLS */}
        <div className="clients" aria-label="Tools and platforms">
          <div className="clients-track">
            <ul className="clients-list">
              {HERO.marquee.map((item) => (
                <li className="client-word" key={item}>
                  {item}
                </li>
              ))}
            </ul>
            <ul className="clients-list" aria-hidden="true">
              {HERO.marquee.map((item) => (
                <li className="client-word" key={`dup-${item}`}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <hr></hr>
        </div>
      </div>
    </section>
  );
}
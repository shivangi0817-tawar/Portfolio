"use client";

import RollText from "@/components/RollText";
import { ABOUT } from "@/lib/site";

function ArrowIcon() {
  return (
    <svg className="arrow-icon" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="butt" strokeLinejoin="miter" aria-hidden="true" focusable="false">
      <path d="M6 18 18 6M6 6h12v12" />
    </svg>
  );
}

export default function About() {
  return (
    <section className="about section-pad" id="about">
      <p className="eyebrow" data-reveal="true">
        {ABOUT.eyebrow}
      </p>
      <div>
        <h2 data-reveal="true" style={{ "--reveal-delay": "80ms" } as React.CSSProperties}>
          {ABOUT.title1}
          <br />
          <em>{ABOUT.title2}</em>
        </h2>
        <p data-reveal="true" style={{ "--reveal-delay": "160ms" } as React.CSSProperties}>
          {ABOUT.body}
        </p>

        <div className="about-facts" data-reveal="true" style={{ "--reveal-delay": "200ms" } as React.CSSProperties}>
          {ABOUT.facts.map((fact) => (
            <div className="about-fact" key={fact.label}>
              <span className="about-fact-label">{fact.label}</span>
              <span className="about-fact-value">{fact.value}</span>
            </div>
          ))}
        </div>

        <div className="about-columns">
          <div className="about-skills" data-reveal="true" style={{ "--reveal-delay": "240ms" } as React.CSSProperties}>
            <h3>Technical skills</h3>
            {ABOUT.skills.map((group) => (
              <div className="about-skill-group" key={group.group}>
                <span className="about-skill-group-title">{group.group}</span>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="about-cta">
          <a className="button button-blue" href={ABOUT.cta.href} download data-reveal="true" style={{ "--reveal-delay": "280ms" } as React.CSSProperties}>
            <RollText text={ABOUT.cta.label} animate={false} /> <ArrowIcon />
          </a>
        </div>
      </div>
    </section>
  );
}
"use client";

import RollText from "@/components/RollText";
import { RESEARCH } from "@/lib/site";

function ArrowIcon() {
  return (
    <svg className="arrow-icon" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="butt" strokeLinejoin="miter" aria-hidden="true" focusable="false">
      <path d="M6 18 18 6M6 6h12v12" />
    </svg>
  );
}

export default function Research() {
  return (
    <section className="research section-pad" id="research" aria-labelledby="research-title">
      <div className="research-head">
        <p className="eyebrow" data-reveal="true">
          {RESEARCH.eyebrow}
        </p>
        <h2 id="research-title" data-reveal="true" style={{ "--reveal-delay": "80ms" } as React.CSSProperties}>
          {RESEARCH.title1}
          <br />
          <em>{RESEARCH.title2}</em>
        </h2>
        <p className="research-body" data-reveal="true" style={{ "--reveal-delay": "160ms" } as React.CSSProperties}>
          {RESEARCH.body}
        </p>
      </div>

      <ol className="research-list">
        {RESEARCH.papers.map((paper, i) => (
          <li
            className="research-paper"
            key={paper.id}
            data-reveal="true"
            style={{ "--reveal-delay": `${i * 110}ms` } as React.CSSProperties}
          >
            <span className="research-index">{String(i + 1).padStart(2, "0")}</span>
            <div className="research-paper-copy">
              <h3>{paper.title}</h3>
              <p className="research-meta">
                <span className="research-venue">{paper.venue}</span>
                <span className="research-date">{paper.date}</span>
              </p>
            </div>
          </li>
        ))}
      </ol>

      <div className="research-cta">
        <a className="button button-blue" href="#contact" data-reveal="true">
          <RollText text="Collaborate on research" animate={false} /> <ArrowIcon />
        </a>
      </div>
    </section>
  );
}
"use client";

import { FOOTER, SITE } from "@/lib/site";

function ArrowIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="butt" strokeLinejoin="miter" aria-hidden="true" focusable="false">
      <path d="M6 18 18 6M6 6h12v12" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="footer section-pad" id="contact">
      <div className="footer-invitation">
        <div>
          <h2>
            {FOOTER.title1}
            <br />
            <em>{FOOTER.title2}</em>
          </h2>
          <p className="footer-description">{FOOTER.description}</p>
          <a className="footer-email" href={`mailto:${SITE.email}`}>
            {SITE.email} <ArrowIcon />
          </a>
          <div className="footer-meta">
            <a className="text-link" href={`tel:${SITE.phone}`}>
              {SITE.phone}
            </a>
            <span className="footer-meta-sep" aria-hidden="true">·</span>
            <span>{SITE.location}</span>
          </div>
        </div>
        <span className="footer-arrow" aria-hidden="true">
          <ArrowIcon />
        </span>
      </div>

      <div className="footer-signature" aria-hidden="true">
        {SITE.fullName.split("").map((ch, i) => (
          <span key={`${ch}-${i}`} style={{ "--sig-index": i } as React.CSSProperties}>
            {ch === " " ? "\u00A0" : ch}
          </span>
        ))}
      </div>

      <div className="footer-bottom">
        <a className="brand" aria-label={`${SITE.fullName}, home`} href="#top">
          <span className="brand-text">{SITE.monogram}</span>
        </a>
        <nav aria-label="Footer navigation">
          {FOOTER.bottomLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              {...("external" in link && link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="footer-legal">
          {FOOTER.legal.map((item) => (
            <span key={item}>{item}</span>
          ))}
          <a href={SITE.resume} download>Resume</a>
          <a href="#top" aria-label="Back to top">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="butt" strokeLinejoin="miter" aria-hidden="true" focusable="false">
              <path d="m5 12 7-7 7 7M12 19V5" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
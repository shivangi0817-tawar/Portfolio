"use client";

import { useEffect, useRef, useState } from "react";
import { BadgeCheck } from "lucide-react";

/**
 * Real certificate scans, one per card. `image` is the 900px-wide scan that
 * loads first; `imageFull` is the original, served to retina and desktop
 * screens. Both live under /public/certs.
 *
 * `summary` and `topics` are the details the back of the card reveals once
 * it flips.
 */
const CERTS = [
  {
    id: "dpdpa",
    issuer: "Government of India",
    title: "Digital Personal Data Protection Act, 2023 (DPDPA)",
    image: "/certs/dpdpa-900.jpg",
    imageFull: "/certs/dpdpa.png",
    year: "2026",
    summary:
      "Statutory compliance program on India's data protection law — consent notices, fiduciary duties and breach reporting.",
    topics: ["Consent & notice", "Data fiduciary duties", "Breach response"],
  },
  {
    id: "fluency",
    issuer: "FutureSkills Prime · NASSCOM",
    title: "Cybersecurity Fluency 101",
    image: "/certs/fluency-101-900.jpg",
    imageFull: "/certs/fluency-101.jpg",
    year: "2026",
    summary:
      "Government-aligned foundational course on the cyber threat landscape, safe computing practices and information security basics.",
    topics: ["Cyber hygiene", "Threat awareness", "InfoSec basics"],
  },
  {
    id: "udemy",
    issuer: "Udemy",
    title: "Cyber Security: Info Security, Combat Cyber Threats & ChatGPT",
    image: "/certs/udemy-900.jpg",
    imageFull: "/certs/udemy.jpg",
    year: "2025",
    summary:
      "26.5-hour practitioner course on information security and defending against malware, phishing and social engineering.",
    topics: ["InfoSec fundamentals", "Malware & phishing", "Threat mitigation"],
  },
  {
    id: "deloitte",
    issuer: "Deloitte (via Forage)",
    title: "Data Analytics Job Simulation — Data Analysis & Forensic Technology",
    image: "/certs/deloitte-900.jpg",
    imageFull: "/certs/deloitte.jpg",
    year: "2025",
    summary:
      "Client-style simulation covering forensic technology, data analysis and analyst-ready reporting for a consulting engagement.",
    topics: ["Forensic technology", "Data analysis", "Client reporting"],
  },
  {
    id: "ibm",
    issuer: "IBM SkillsBuild",
    title: "Cybersecurity Fundamentals",
    image: "/certs/ibm-900.jpg",
    imageFull: "/certs/ibm.jpg",
    year: "2026",
    summary:
      "Industry-recognised digital badge covering core security concepts, common attack types and defensive fundamentals.",
    topics: ["Security fundamentals", "Attack vectors", "Defence basics"],
  },
  {
    id: "amity",
    issuer: "Amity University · InCITe 2026",
    title: "Certificate of Participation — 5th International Conference on Information Technology",
    image: "/certs/amity-900.jpg",
    imageFull: "/certs/amity.jpg",
    year: "2026",
    summary:
      "Presented a research paper at the Springer-associated InCITe 2026 conference held at Amity University, Noida.",
    topics: ["Research presentation", "Springer-indexed", "AI / ML risk scoring"],
  },
] as const;

/**
 * Gallery wall of flip cards.
 *
 * Each card is a physical two-sided slab: the front carries the full
 * certificate scan, the back carries the details. Hovering (or focusing)
 * a card flips it in 3D and grows it above its neighbours so the details
 * read clearly; on touch devices a tap toggles it instead, since there is
 * no hover to speak of.
 */
export default function Certifications() {
  const stageRef = useRef<HTMLDivElement>(null);
  const entered = useInView(stageRef);

  return (
    <section className="certs" id="certifications" aria-labelledby="certs-title">
      <div className="certs-head">
        <p className="eyebrow" data-reveal="true">
          08 / Certifications
        </p>
        <h2 id="certs-title" data-reveal="true" style={{ "--reveal-delay": "80ms" } as React.CSSProperties}>
          Credentials
          <br />
          <em>earned.</em>
        </h2>
      </div>

      <div className={`certs-stage${entered ? " is-in" : ""}`} ref={stageRef}>
        {CERTS.map((cert) => (
          <CertCard key={cert.id} cert={cert} />
        ))}
      </div>

      <p className="certs-link" data-reveal="true">
        All credentials on the resume
      </p>
    </section>
  );
}

function CertCard({ cert }: { cert: (typeof CERTS)[number] }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <article
      className={`cert-card${flipped ? " is-flipped" : ""}`}
      tabIndex={0}
      aria-label={`${cert.title} — ${cert.issuer}, ${cert.year}`}
      /* Touch has no hover, so a tap has to do the flipping there. */
      onClick={() => setFlipped((v) => !v)}
    >
      <div className="cert-card-inner">
        {/* Front: the certificate itself, filling the card */}
        <div className="cert-card-face cert-card-front">
          <img
            className="cert-card-scan"
            src={cert.image}
            srcSet={`${cert.image} 900w, ${cert.imageFull} 1400w`}
            sizes="(max-width: 560px) 88vw, (max-width: 1100px) 44vw, 30vw"
            alt={`${cert.title} — certificate`}
            loading="eager"
            decoding="async"
          />
        </div>

        {/* Back: the details, revealed once the card has flipped */}
        <div className="cert-card-face cert-card-back" aria-hidden={!flipped}>
          <div className="cert-card-back-top">
            <span className="cert-card-issuer">{cert.issuer}</span>
            <span className="cert-card-year">{cert.year}</span>
          </div>
          <h3 className="cert-card-title">{cert.title}</h3>
          <p className="cert-card-summary">{cert.summary}</p>
          <ul className="cert-card-topics">
            {cert.topics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
          <span className="cert-card-verified">
            <BadgeCheck size={13} aria-hidden />
            Verified credential
          </span>
        </div>
      </div>
    </article>
  );
}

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
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return inView;
}
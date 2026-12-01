"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { GALLERY_PROJECTS as PROJECTS } from "@/lib/site";

/** Vertical stripes that wipe away to reveal the media underneath. */
function ImageMask() {
  return (
    <div className="image-mask" aria-hidden="true">
      {Array.from({ length: 25 }).map((_, i) => (
        <span key={i} />
      ))}
    </div>
  );
}

/**
 * Cover visual. Renders a real screenshot when the project has one, otherwise
 * falls back to a two-stop gradient + monogram placeholder.
 */
function ProjectVisual({ project, index }: { project: (typeof PROJECTS)[number]; index: number }) {
  const style = {
    "--visual-from": project.visual.from,
    "--visual-to": project.visual.to,
  } as React.CSSProperties;

  if (project.cover) {
    const stem = project.cover.replace(/\.jpg$/, "");
    return (
      <div className="panel-visual panel-visual-image" style={style}>
        <img
          src={`${stem}-800.jpg`}
          srcSet={`${stem}-800.jpg 800w, ${stem}-1600.jpg 1600w, ${project.cover} 2200w`}
          sizes="(max-width: 800px) 92vw, 52vw"
          alt={`${project.name} - screenshot`}
          /* First card is on screen immediately; the rest arrive as they scroll */
          loading={index === 0 ? "eager" : "lazy"}
          fetchPriority={index === 0 ? "high" : "auto"}
          decoding="async"
        />
        <span className="panel-visual-name">{project.name}</span>
        <ImageMask />
      </div>
    );
  }

  return (
    <div className="panel-visual" style={style} aria-hidden="true">
      <span className="panel-visual-mono">{project.name.slice(0, 1)}</span>
      <span className="panel-visual-name">{project.name}</span>
      <ImageMask />
    </div>
  );
}

function ProjectPanel({
  project,
  index,
}: {
  project: (typeof PROJECTS)[number];
  index: number;
}) {
  const [primaryLink] = project.links;

  return (
    <article className="project-panel" data-panel-index={index}>
      {/* The image itself opens the deployed app */}
      <a
        className="panel-media"
        href={primaryLink.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.name} — ${primaryLink.label} (opens in a new tab)`}
      >
        <ProjectVisual project={project} index={index} />
        <span className="panel-media-action" aria-hidden="true">
          <span className="panel-media-action-label">{primaryLink.label}</span>
          <span className="panel-media-action-arrow">
            <ArrowUpRight size={18} />
          </span>
        </span>
      </a>

      <div className="panel-body">
        <div className="panel-heading">
          <span className="panel-index">{String(index + 1).padStart(2, "0")}</span>
          <time className="panel-year" dateTime={project.year}>
            {project.year}
          </time>
        </div>

        <h3 className="panel-title">{project.name}</h3>
        <p className="panel-summary">{project.summary}</p>

        <ul className="panel-bullets">
          {project.bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>

        <div className="panel-links">
          {project.links.map((link) => (
            <a
              key={link.href}
              className="panel-link"
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} — ${link.label} (new tab)`}
            >
              <span>{link.label}</span>
              <ArrowUpRight size={18} />
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

/**
 * Horizontal-scroll gallery.
 *
 * The outer stage is tall; the inner viewport is sticky. As the page scrolls,
 * the track translates left (progress 0 → 1) and each panel rolls from a
 * slight rotate/scale into place as it crosses the centre of the viewport.
 * Falls back to a plain vertical stack on mobile and for reduced motion.
 */
export default function Projects() {
  const stageRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const sticky = stickyRef.current;
    const track = trackRef.current;
    const bar = barRef.current;
    if (!stage || !sticky || !track) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isDesktop = () => window.innerWidth > 800;

    // Total horizontal distance the track can travel.
    //
    // Measured from the LAST panel's own geometry (offsetLeft/offsetWidth are
    // layout values, unaffected by transforms). Travel is calculated so the
    // final panel finishes fully clear of the right edge — the track's own
    // padding is displaced too, so both sides are added back.
    const getOverflow = () => {
      const panels = track.querySelectorAll<HTMLElement>(".project-panel");
      const last = panels[panels.length - 1];
      if (!last) return 0;

      // The panel's own right edge relative to the track's content box.
      const lastRight = last.offsetLeft + last.offsetWidth;

      // Where we want it to land: one panel-width short of the right edge, so
      // the last card sits fully inside the viewport with breathing room.
      const target = window.innerWidth - Math.min(last.offsetWidth * 0.85, window.innerWidth * 0.75);

      // Translate distance = how far the last panel must move to reach target
      const distance = lastRight - target;
      return Math.max(0, distance > 0 ? distance : 0);
    };

    /** Reset to a plain vertical stack (mobile / reduced motion). */
    const applyStacked = () => {
      stage.style.height = "";
      sticky.style.position = "";
      sticky.style.height = "";
      track.style.transform = "";
      track.querySelectorAll<HTMLElement>(".project-panel").forEach((p) => {
        p.style.transform = "";
        p.style.opacity = "1";
        // The wipe stripes are a desktop-scroll effect. Stacked, they must be
        // cleared or they sit on top of every project image forever.
        p.querySelectorAll<HTMLElement>(".image-mask span").forEach((span) => {
          span.style.opacity = "0";
        });
      });
      if (bar) bar.style.transform = "scaleX(0)";
    };

    const measure = () => {
      if (!isDesktop() || reduce) {
        applyStacked();
        return;
      }
      const overflow = getOverflow();
      // Enough scroll distance to travel the whole track plus one viewport
      stage.style.height = `${overflow + window.innerHeight}px`;
      sticky.style.position = "sticky";
      sticky.style.height = "100svh";
    };

    let raf = 0;

    const update = () => {
      raf = 0;
      if (!isDesktop() || reduce) return;

      const rect = stage.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) return;

      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      const overflow = getOverflow();

      track.style.transform = `translate3d(${-progress * overflow}px, 0, 0)`;
      if (bar) bar.style.transform = `scaleX(${progress})`;

      // Roll each panel in as it approaches the middle of the viewport.
      // Angles and opacity are kept shallow so text and images stay readable
      // even on the panels that sit at either end of the track.
      const centre = window.innerWidth / 2;
      const panels = track.querySelectorAll<HTMLElement>(".project-panel");
      panels.forEach((panel) => {
        const box = panel.getBoundingClientRect();
        const panelCentre = box.left + box.width / 2;
        const distance = Math.abs(panelCentre - centre) / window.innerWidth;
        const t = Math.min(1, distance);

        panel.style.opacity = String(1 - t * 0.3);
        panel.style.transform = `perspective(1600px) rotateY(${t * 5}deg) scale(${1 - t * 0.04}) translateZ(${-t * 40}px)`;
      });

      // Wipe the mask stripes of whichever panel is centred, plus any panel
      // that has crossed the centre at least once (so the reveal sticks).
      Array.from(panels).forEach((p) => {
        const box = p.getBoundingClientRect();
        const panelCentre = box.left + box.width / 2;
        const hasBeenCentred = panelCentre < centre;
        if (Math.abs(panelCentre - centre) < box.width * 0.5 || hasBeenCentred) {
          p.querySelectorAll<HTMLElement>(".image-mask span").forEach((span, i) => {
            if (span.style.opacity !== "0") {
              span.style.transition = `opacity .6s cubic-bezier(.2,.65,.3,1) ${i * 18}ms`;
              span.style.opacity = "0";
            }
          });
        }
      });
    };

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(update);
    };
    const onResize = () => {
      measure();
      update();
    };

    measure();
    update();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    // Re-measure whenever the track's width changes: images loading, fonts
    // landing, panel content reflowing. Without this the last panel can be
    // left half-hidden because we measured before layout settled.
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(() => {
        measure();
        update();
      });
      ro.observe(track);
      Array.from(track.children).forEach((child) => ro?.observe(child));
    }

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        measure();
        update();
      });
    }

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      ro?.disconnect();
    };
  }, []);

  return (
    <section className="projects section-pad" id="work">
      <div className="section-heading">
        <h2 data-reveal="true">
          Projects
          <br />
          <em>delivered</em>
        </h2>
        <div className="project-heading-actions">
          <p className="eyebrow" data-reveal="true">
            03 / Projects · {PROJECTS.length} projects · scroll to explore
          </p>
        </div>
      </div>

      <div className="gallery-stage" ref={stageRef}>
        <div className="gallery-sticky" ref={stickyRef}>
          {/* Progress rail sits ABOVE the cards so it never reads as part of them */}
          <div className="gallery-progress" aria-hidden="true">
            <span className="gallery-progress-bar" ref={barRef} />
          </div>
          <div className="gallery-track" ref={trackRef}>
            {PROJECTS.map((project, i) => (
              <ProjectPanel key={project.slug} project={project} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
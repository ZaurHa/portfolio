"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export interface ProjectRowItem {
  slug: string;
  title: string;
  desc: string;
  rowColor: string;
  tags: string[];
  poster: string;
  video?: string;
  facts: { label: string; value: string }[];
  domain: string;
  liveHref?: string;
  inquiryHref: string;
  inquiryLabel: string;
  previewTag: string;
}

export default function ProjectRows({
  items,
  liveBadge,
  visitLabel,
  cursorLabel,
  ariaLabel = "Ausgewählte Projekte",
}: {
  items: ProjectRowItem[];
  liveBadge: string;
  visitLabel: string;
  cursorLabel: string;
  ariaLabel?: string;
}) {
  const [openSlug, setOpenSlug] = useState<string>(items[0]?.slug ?? "");
  const [hoveredItem, setHoveredItem] = useState<ProjectRowItem | null>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);
  const previewVideoRef = useRef<HTMLVideoElement | null>(null);
  const rowRefs = useRef<Record<string, HTMLElement | null>>({});

  // Play video of currently open row, pause others
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    Object.entries(rowRefs.current).forEach(([slug, el]) => {
      const vid = el?.querySelector<HTMLVideoElement>("video");
      if (!vid) return;
      if (slug === openSlug && !prefersReduced) {
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });
  }, [openSlug]);

  // Smooth spring follower for the floating LIVE VIDEO hover preview on desktop
  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || prefersReduced) return;

    let mouseX = -400;
    let mouseY = -400;
    let px = -400;
    let py = -400;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    const tick = () => {
      const el = previewRef.current;
      if (el && el.classList.contains("is-active")) {
        const tx = Math.min(window.innerWidth - 170, mouseX + 175);
        const ty = Math.max(120, Math.min(window.innerHeight - 120, mouseY - 18));
        const vx = (tx - px) * 0.14;
        px += vx;
        py += (ty - py) * 0.14;
        const tilt = Math.max(-9, Math.min(9, vx * 0.32));
        el.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) translate(-50%, -50%) rotate(${tilt.toFixed(2)}deg)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  // Auto-play live hover preview video when hovering a closed row
  useEffect(() => {
    const v = previewVideoRef.current;
    if (!v) return;
    if (hoveredItem?.video) {
      v.load();
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [hoveredItem]);

  return (
    <>
      {/* Floating Live-Video Hover Preview Card (Desktop Closed Rows Only) */}
      <div
        ref={previewRef}
        className={`rf-hover-preview${hoveredItem ? " is-active" : ""}`}
        aria-hidden="true"
      >
        {hoveredItem && (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={hoveredItem.poster} alt="" />
            {hoveredItem.video && (
              <video ref={previewVideoRef} muted loop playsInline poster={hoveredItem.poster}>
                <source src={hoveredItem.video} type="video/mp4" />
              </video>
            )}
            <span className="rf-hover-preview-tag">{hoveredItem.previewTag}</span>
          </>
        )}
      </div>

      <section className="rf-projects-band" aria-label={ariaLabel}>
        {items.map((item) => {
          const isOpen = openSlug === item.slug;
          return (
            <article
              key={item.slug}
              ref={(el) => {
                rowRefs.current[item.slug] = el;
              }}
              className={`rf-project-row${isOpen ? " is-open" : ""}`}
              style={{ ["--row-color" as string]: item.rowColor }}
              data-cursor-pill={item.video ? cursorLabel : "CASE"}
              onMouseEnter={() => {
                if (!isOpen) setHoveredItem(item);
              }}
              onMouseLeave={() => setHoveredItem(null)}
              onClick={(e) => {
                if ((e.target as HTMLElement).closest("a")) return;
                setHoveredItem(null);
                setOpenSlug((cur) => (cur === item.slug ? "" : item.slug));
              }}
            >
              <div className="rf-project-head">
                <div className="rf-project-title">
                  <h3>{item.title}</h3>
                  <Link href={item.inquiryHref} className="rf-project-cta">
                    {item.inquiryLabel} →
                  </Link>
                </div>
                <p className="rf-project-desc">{item.desc}</p>
                <div className="rf-project-tags">
                  {item.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>

              <div className="rf-project-drawer">
                <div className="rf-project-drawer-inner">
                  <div className="rf-media-grid">
                    <div className="rf-media-card">
                      {item.video ? (
                        <>
                          <span className="rf-live-badge">{liveBadge}</span>
                          <video muted loop playsInline preload="none" poster={item.poster}>
                            <source src={item.video} type="video/mp4" />
                          </video>
                        </>
                      ) : (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img src={item.poster} alt={item.title} />
                      )}
                    </div>

                    <div className="rf-facts-card">
                      <ul>
                        {item.facts.map((f) => (
                          <li key={f.label}>
                            <strong>{f.label}:</strong> {f.value}
                          </li>
                        ))}
                      </ul>
                      <div className="rf-facts-foot">
                        <span>{item.domain}</span>
                        {item.liveHref && (
                          <a href={item.liveHref} target="_blank" rel="noopener noreferrer">
                            {visitLabel} ↗
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </>
  );
}

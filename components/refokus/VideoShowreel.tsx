"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export interface ReelItem {
  title: string;
  domain: string;
  tag: string;
  poster: string;
  video: string;
  href: string;
  external?: boolean;
  isPhone?: boolean;
}

export default function VideoShowreel({
  eyebrow,
  heading,
  headingEm,
  sub,
  pauseLabel,
  playLabel,
  prevLabel = "Zurück",
  nextLabel = "Weiter",
  cursorPill = "LIVE",
  allLabel,
  allHref,
  items,
}: {
  eyebrow: string;
  heading: string;
  headingEm: string;
  sub: string;
  pauseLabel: string;
  playLabel: string;
  prevLabel?: string;
  nextLabel?: string;
  cursorPill?: string;
  allLabel: string;
  allHref: string;
  items: ReelItem[];
}) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stripRef = useRef<HTMLDivElement | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setPaused(true);
      return;
    }
    const sec = sectionRef.current;
    if (!sec) return;
    const videos = Array.from(sec.querySelectorAll<HTMLVideoElement>("video"));

    if (paused) {
      videos.forEach((v) => v.pause());
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const v = entry.target as HTMLVideoElement;
          if (entry.isIntersecting) {
            v.play().catch(() => {});
          } else {
            v.pause();
          }
        });
      },
      { threshold: 0.25 }
    );
    videos.forEach((v) => io.observe(v));
    return () => {
      io.disconnect();
      videos.forEach((v) => v.pause());
    };
  }, [paused]);

  const nudge = (dir: number) => {
    stripRef.current?.scrollBy({ left: dir * 480, behavior: "smooth" });
  };

  return (
    <section className="rf-showreel" ref={sectionRef} aria-label={eyebrow}>
      <div className="rf-container rf-showreel-head" data-rf-reveal>
        <div>
          <div className="rf-eyebrow">{eyebrow}</div>
          <h2 className="rf-serif-h2" style={{ fontSize: "clamp(28px, 3.2vw, 44px)" }}>
            {heading} <em>{headingEm}</em>
          </h2>
          <p className="rf-intro-sub" style={{ marginTop: 12, fontSize: 16 }}>
            {sub}
          </p>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <button
            type="button"
            className="rf-pill rf-pill-outline"
            style={{ display: "inline-flex" }}
            onClick={() => nudge(-1)}
            aria-label={prevLabel}
          >
            ←
          </button>
          <button
            type="button"
            className="rf-pill rf-pill-outline"
            style={{ display: "inline-flex" }}
            onClick={() => nudge(1)}
            aria-label={nextLabel}
          >
            →
          </button>
          <button
            type="button"
            className="rf-pill rf-pill-outline"
            style={{ display: "inline-flex" }}
            onClick={() => setPaused((p) => !p)}
          >
            {paused ? playLabel : pauseLabel}
          </button>
          <Link href={allHref} className="rf-pill rf-pill-solid">
            {allLabel}
          </Link>
        </div>
      </div>

      <div className="rf-showreel-strip" ref={stripRef}>
        {items.map((item) => (
          <Link
            key={item.title + item.domain}
            href={item.href}
            className={`rf-reel-card${item.isPhone ? " is-phone" : ""}`}
            {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            data-cursor-pill={cursorPill}
          >
            <div className="rf-reel-bar">
              <div className="rf-reel-dots">
                <i />
                <i />
                <i />
              </div>
              <span>{item.domain}</span>
            </div>
            <div className="rf-reel-media">
              <video muted loop playsInline preload="none" poster={item.poster}>
                <source src={item.video} type="video/mp4" />
              </video>
            </div>
            <div className="rf-reel-foot">
              <strong>{item.title}</strong>
              <span>{item.tag}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

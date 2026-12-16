"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

export interface HeroKineticProps {
  eyebrow: string;
  displayLead: string;
  displayEm: string;
  displayTail?: string;
  h1: string;
  priceNote: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  secondaryExternal?: boolean;
  cursorPill: string;
  imageAlt: string;
}

export default function HeroKinetic({
  eyebrow,
  displayLead,
  displayEm,
  displayTail,
  h1,
  priceNote,
  ctaLabel,
  ctaHref,
  secondaryLabel,
  secondaryHref,
  secondaryExternal = false,
  cursorPill,
  imageAlt,
}: HeroKineticProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const canvas = canvasRef.current;
    const hero = heroRef.current;
    if (!canvas || !hero) return;

    let ctx: CanvasRenderingContext2D | null = null;
    let w = 0;
    let h = 0;
    let ptrX = 0.62;
    let ptrY = 0.45;
    let tiltX = 0;
    let tiltY = 0;
    let shiftX = 0;
    let shiftY = 0;

    const particles = Array.from({ length: 30 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.7 + Math.random() * 1.5,
      vy: 0.00018 + Math.random() * 0.00034,
      alpha: 0.16 + Math.random() * 0.34,
      phase: Math.random() * Math.PI * 2,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = hero.clientWidth;
      h = hero.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx = canvas.getContext("2d");
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    const onMove = (e: MouseEvent) => {
      ptrX = e.clientX / window.innerWidth;
      ptrY = e.clientY / window.innerHeight;
      if (sheenRef.current) {
        sheenRef.current.style.setProperty("--mx", `${(ptrX * 100).toFixed(1)}%`);
        sheenRef.current.style.setProperty("--my", `${(ptrY * 100).toFixed(1)}%`);
      }
    };
    if (finePointer) window.addEventListener("mousemove", onMove, { passive: true });

    let raf = 0;
    let t = 0;
    const draw = () => {
      t += 0.016;

      if (imgRef.current && finePointer && !prefersReduced) {
        const targetRX = (ptrY - 0.5) * -8.5;
        const targetRY = (ptrX - 0.5) * 10.5;
        const targetTX = (ptrX - 0.5) * -20;
        const targetTY = (ptrY - 0.5) * -12;
        tiltX += (targetRX - tiltX) * 0.075;
        tiltY += (targetRY - tiltY) * 0.075;
        shiftX += (targetTX - shiftX) * 0.075;
        shiftY += (targetTY - shiftY) * 0.075;
        imgRef.current.style.transform = `translate3d(${shiftX.toFixed(2)}px, ${shiftY.toFixed(2)}px, 0) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) scale(1.06)`;
      }

      if (ctx && w > 0 && h > 0) {
        ctx.clearRect(0, 0, w, h);
        const mx = ptrX * w;
        const my = ptrY * h;
        const spacing = 42;
        const count = Math.ceil(w / spacing);

        for (let i = 0; i <= count; i++) {
          const baseX = i * spacing;
          const dist = Math.abs(baseX - mx);
          const prox = finePointer && !prefersReduced ? Math.max(0, 1 - dist / 240) : 0;
          const bend = prox * (baseX < mx ? -14 : 14);
          const alpha = 0.045 + prox * 0.16;

          ctx.beginPath();
          ctx.moveTo(baseX, 0);
          ctx.quadraticCurveTo(baseX + bend, my, baseX, h);
          ctx.strokeStyle = `rgba(116, 106, 255, ${alpha.toFixed(3)})`;
          ctx.lineWidth = prox > 0.35 ? 1.3 : 0.9;
          ctx.stroke();
        }

        if (!prefersReduced) {
          particles.forEach((p) => {
            p.y -= p.vy;
            if (p.y < -0.05) {
              p.y = 1.05;
              p.x = Math.random();
            }
            const px = p.x * w + Math.sin(t + p.phase) * 14;
            const py = p.y * h;
            const glow = 0.55 + 0.45 * Math.sin(t * 2 + p.phase);
            ctx!.beginPath();
            ctx!.arc(px, py, p.r, 0, Math.PI * 2);
            ctx!.fillStyle = `rgba(180, 174, 255, ${(p.alpha * glow).toFixed(3)})`;
            ctx!.fill();
          });
        }
      }

      if (!prefersReduced) raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      if (finePointer) window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <section className="rf-hero" ref={heroRef} aria-labelledby="rf-hero-h1">
      <canvas ref={canvasRef} className="rf-hero-canvas" aria-hidden="true" />
      <div className="rf-hero-visual">
        <div className="rf-hero-stage">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img ref={imgRef} src="/images/bx-hero-3d.jpg" alt={imageAlt} fetchPriority="high" />
        </div>
      </div>
      <div ref={sheenRef} className="rf-hero-sheen" aria-hidden="true" />
      <div className="rf-hero-vignette" aria-hidden="true" />

      <div className="rf-container rf-hero-inner">
        <div className="rf-hero-center">
          <div className="rf-eyebrow">{eyebrow}</div>
          <p className="rf-hero-display">
            {displayLead} <em>{displayEm}</em>
            {displayTail ? ` ${displayTail}` : null}
          </p>
        </div>

        <div className="rf-hero-bottom">
          <h1 id="rf-hero-h1" className="rf-hero-h1">
            {h1}
          </h1>
          <div className="rf-hero-actions">
            <span className="rf-hero-price">{priceNote}</span>
            {secondaryLabel && secondaryHref && (
              secondaryExternal ? (
                <a
                  href={secondaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rf-btn-ghost rf-magnetic"
                >
                  {secondaryLabel}
                </a>
              ) : (
                <Link href={secondaryHref} className="rf-btn-ghost rf-magnetic">
                  {secondaryLabel}
                </Link>
              )
            )}
            <Link
              href={ctaHref}
              className="rf-btn-primary rf-slide-btn rf-magnetic"
              data-cursor-pill={cursorPill}
            >
              <span className="lbl">
                <span>{ctaLabel}</span>
              </span>
              <span className="arr" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

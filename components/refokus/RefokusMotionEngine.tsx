"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Einheitliche 60fps-Bewegungs-Engine für alle Seiten:
 * - Scroll-Fortschrittslinie + adaptiver Navbar-Kontrast über weißen Sektionen
 * - Magnetischer Custom-Cursor + Kontext-Pills (Desktop Pointer)
 * - Magnetische Buttons & Spotlight-3D-Tilt auf CTA-Karten
 * - Scroll-Aufhellung im Manifest + Scroll-Velocity-Marquee
 * - IntersectionObserver-Reveals + Count-Up-Zahlen
 * - Interaktive vertikale Indigo-Wellenlinien (#rf-wave-canvas)
 * Respektiert prefers-reduced-motion und verbraucht im Leerlauf minimal Ressourcen.
 */
export default function RefokusMotionEngine() {
  const pathname = usePathname();

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cleanups: (() => void)[] = [];

    // 1. Scroll Progress, WhatsApp FAB Scroll Reveal & Adaptive Navbar Theme
    const progressBar = document.querySelector<HTMLElement>("[data-rf-progress]");
    const nav = document.querySelector<HTMLElement>("[data-rf-nav]");
    const waFab = document.querySelector<HTMLElement>(".rf-wa-fab");
    const lightSections = Array.from(document.querySelectorAll<HTMLElement>("[data-nav-light]"));

    const updateScrollUI = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      if (progressBar) progressBar.style.transform = `scaleX(${pct})`;
      if (waFab) waFab.classList.toggle("is-shown", window.scrollY > 320);

      if (nav && lightSections.length) {
        const y = 36;
        const overLight = lightSections.some((sec) => {
          const r = sec.getBoundingClientRect();
          return r.top <= y && r.bottom >= y;
        });
        nav.setAttribute("data-theme", overLight ? "light" : "dark");
      } else if (nav) {
        nav.setAttribute("data-theme", "dark");
      }
    };
    window.addEventListener("scroll", updateScrollUI, { passive: true });
    window.addEventListener("resize", updateScrollUI, { passive: true });
    updateScrollUI();
    cleanups.push(() => {
      window.removeEventListener("scroll", updateScrollUI);
      window.removeEventListener("resize", updateScrollUI);
    });

    // 2. Scroll-Scrubbed Manifesto Words
    const manifesto = document.querySelector<HTMLElement>("[data-rf-manifesto]");
    if (manifesto && !prefersReduced) {
      if (!manifesto.dataset.wordsReady) {
        manifesto.dataset.wordsReady = "1";
        Array.from(manifesto.querySelectorAll("p")).forEach((p) => {
          const tokens = (p.textContent || "").trim().split(/\s+/);
          p.textContent = "";
          tokens.forEach((tok, idx) => {
            const span = document.createElement("span");
            span.className = "word";
            span.textContent = idx === tokens.length - 1 ? tok : `${tok} `;
            p.appendChild(span);
          });
        });
      }
      const words = Array.from(manifesto.querySelectorAll<HTMLElement>(".word"));
      manifesto.classList.add("js-scrub");
      const scrub = () => {
        const rect = manifesto.getBoundingClientRect();
        const vh = window.innerHeight;
        const progress = Math.min(1, Math.max(0.18, (vh * 0.85 - rect.top) / (rect.height + vh * 0.34)));
        const litCount = Math.floor(progress * words.length);
        words.forEach((w, i) => {
          w.classList.toggle("lit", i <= litCount);
          w.classList.toggle("edge", i > litCount - 3 && i <= litCount && progress < 0.99);
        });
      };
      window.addEventListener("scroll", scrub, { passive: true });
      scrub();
      cleanups.push(() => window.removeEventListener("scroll", scrub));
    }

    // 3. IntersectionObserver Reveals + Count-Up Numbers
    const revealEls = Array.from(document.querySelectorAll<HTMLElement>("[data-rf-reveal]"));
    const formatNum = (val: number, fmt: string) =>
      fmt === "dot" ? Math.round(val).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") : Math.round(val).toString();

    const animateCount = (el: HTMLElement) => {
      if (el.dataset.counted) return;
      el.dataset.counted = "1";
      const target = Number(el.dataset.rfCount || 0);
      const fmt = el.dataset.rfFormat || "";
      if (prefersReduced) {
        el.textContent = formatNum(target, fmt);
        return;
      }
      const start = performance.now();
      const dur = 1100;
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = formatNum(target * eased, fmt);
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = formatNum(target, fmt);
      };
      requestAnimationFrame(tick);
    };

    if (prefersReduced || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      document.querySelectorAll<HTMLElement>("[data-rf-count]").forEach(animateCount);
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target as HTMLElement;
            el.classList.add("is-visible");
            el.querySelectorAll<HTMLElement>("[data-rf-count]").forEach(animateCount);
            if (el.hasAttribute("data-rf-count")) animateCount(el);
            io.unobserve(el);
          });
        },
        { threshold: 0.12 }
      );
      revealEls.forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    }

    // 4. Magnetic Buttons & CTA Card Spotlight 3D Tilt (Fine Pointer)
    if (finePointer && !prefersReduced) {
      document.querySelectorAll<HTMLElement>(".rf-magnetic").forEach((el) => {
        const onMove = (e: MouseEvent) => {
          const r = el.getBoundingClientRect();
          const dx = (e.clientX - (r.left + r.width / 2)) * 0.22;
          const dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
          el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        };
        const onLeave = () => {
          el.style.transform = "";
        };
        el.addEventListener("mousemove", onMove);
        el.addEventListener("mouseleave", onLeave);
        cleanups.push(() => {
          el.removeEventListener("mousemove", onMove);
          el.removeEventListener("mouseleave", onLeave);
        });
      });

      document.querySelectorAll<HTMLElement>(".rf-cta-card").forEach((card) => {
        const onMove = (e: MouseEvent) => {
          const r = card.getBoundingClientRect();
          const x = e.clientX - r.left;
          const y = e.clientY - r.top;
          card.style.setProperty("--cx", `${x}px`);
          card.style.setProperty("--cy", `${y}px`);
          const rx = (y / r.height - 0.5) * -5;
          const ry = (x / r.width - 0.5) * 5;
          card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
        };
        const onLeave = () => {
          card.style.transform = "";
        };
        card.addEventListener("mousemove", onMove);
        card.addEventListener("mouseleave", onLeave);
        cleanups.push(() => {
          card.removeEventListener("mousemove", onMove);
          card.removeEventListener("mouseleave", onLeave);
        });
      });
    }

    // 5. Custom Spring Cursor + Marquee Velocity + Interactive White Wave Canvas
    const cursorEl = document.querySelector<HTMLElement>("[data-rf-cursor]");
    const cursorLabel = document.querySelector<HTMLElement>("[data-rf-cursor-label]");
    const marqueeWrap = document.querySelector<HTMLElement>("[data-rf-marquee-skew]");
    const marqueeTracks = Array.from(document.querySelectorAll<HTMLElement>("[data-rf-marquee-track]"));
    const marqueeState = marqueeTracks.map((el, i) => ({
      el,
      dir: i % 2 === 0 ? -1 : 1,
      offset: i % 2 === 0 ? 0 : -500,
      baseSpeed: i % 2 === 0 ? 0.52 : 0.42,
      paused: false,
    }));

    marqueeState.forEach((m) => {
      const enter = () => { m.paused = true; };
      const leave = () => { m.paused = false; };
      m.el.addEventListener("mouseenter", enter);
      m.el.addEventListener("mouseleave", leave);
      cleanups.push(() => {
        m.el.removeEventListener("mouseenter", enter);
        m.el.removeEventListener("mouseleave", leave);
      });
    });

    const waveCanvas = document.getElementById("rf-wave-canvas") as HTMLCanvasElement | null;
    const waveSection = waveCanvas?.closest("section") as HTMLElement | null;
    let waveCtx: CanvasRenderingContext2D | null = null;
    let waveW = 0;
    let waveH = 0;
    let waveMouseX = -999;

    const resizeWave = () => {
      if (!waveCanvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      waveW = waveCanvas.clientWidth;
      waveH = waveCanvas.clientHeight;
      waveCanvas.width = Math.round(waveW * dpr);
      waveCanvas.height = Math.round(waveH * dpr);
      waveCtx = waveCanvas.getContext("2d");
      if (waveCtx) waveCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeWave();
    window.addEventListener("resize", resizeWave, { passive: true });
    cleanups.push(() => window.removeEventListener("resize", resizeWave));

    if (waveSection && finePointer) {
      const onWaveMove = (e: MouseEvent) => {
        const r = waveSection.getBoundingClientRect();
        waveMouseX = e.clientX - r.left;
      };
      const onWaveLeave = () => { waveMouseX = -999; };
      waveSection.addEventListener("mousemove", onWaveMove, { passive: true });
      waveSection.addEventListener("mouseleave", onWaveLeave);
      cleanups.push(() => {
        waveSection.removeEventListener("mousemove", onWaveMove);
        waveSection.removeEventListener("mouseleave", onWaveLeave);
      });
    }

    let mouseX = -200;
    let mouseY = -200;
    let cX = -200;
    let cY = -200;
    let cursorActive = false;

    if (finePointer && cursorEl && !prefersReduced) {
      const onMove = (e: MouseEvent) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (!cursorActive) {
          cX = mouseX;
          cY = mouseY;
          cursorActive = true;
          cursorEl.classList.add("is-visible");
        }
        const overLight = lightSections.some((sec) => {
          const r = sec.getBoundingClientRect();
          return mouseY >= r.top && mouseY <= r.bottom;
        });
        cursorEl.classList.toggle("is-light", overLight);
      };
      const onLeaveDoc = () => {
        cursorEl.classList.remove("is-visible");
        cursorActive = false;
      };
      window.addEventListener("mousemove", onMove, { passive: true });
      document.addEventListener("mouseleave", onLeaveDoc);
      cleanups.push(() => {
        window.removeEventListener("mousemove", onMove);
        document.removeEventListener("mouseleave", onLeaveDoc);
      });

      document.querySelectorAll<HTMLElement>("[data-cursor-pill]").forEach((el) => {
        const onEnter = () => {
          cursorEl.classList.remove("is-link");
          cursorEl.classList.add("is-pill");
          if (cursorLabel) cursorLabel.textContent = el.getAttribute("data-cursor-pill") || "VIEW";
        };
        const onLeave = () => cursorEl.classList.remove("is-pill");
        el.addEventListener("mouseenter", onEnter);
        el.addEventListener("mouseleave", onLeave);
        cleanups.push(() => {
          el.removeEventListener("mouseenter", onEnter);
          el.removeEventListener("mouseleave", onLeave);
        });
      });

      document.querySelectorAll<HTMLElement>("a, button").forEach((el) => {
        if (el.hasAttribute("data-cursor-pill")) return;
        const onEnter = () => { if (!cursorEl.classList.contains("is-pill")) cursorEl.classList.add("is-link"); };
        const onLeave = () => cursorEl.classList.remove("is-link");
        el.addEventListener("mouseenter", onEnter);
        el.addEventListener("mouseleave", onLeave);
        cleanups.push(() => {
          el.removeEventListener("mouseenter", onEnter);
          el.removeEventListener("mouseleave", onLeave);
        });
      });
    }

    let lastScrollY = window.scrollY;
    let scrollVel = 0;
    let smoothVel = 0;
    const onScrollVel = () => {
      const dy = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      scrollVel = Math.max(-55, Math.min(55, dy));
    };
    window.addEventListener("scroll", onScrollVel, { passive: true });
    cleanups.push(() => window.removeEventListener("scroll", onScrollVel));

    let rafId = 0;
    let t = 0;
    const loop = () => {
      t += 0.016;
      scrollVel *= 0.88;
      smoothVel += (scrollVel - smoothVel) * 0.12;

      if (marqueeWrap && !prefersReduced) {
        const skew = Math.max(-6, Math.min(6, smoothVel * 0.14));
        marqueeWrap.style.transform = `skewX(${skew.toFixed(2)}deg)`;
      }
      if (!prefersReduced) {
        marqueeState.forEach((m) => {
          if (m.paused) return;
          const half = m.el.scrollWidth / 2 || 1200;
          const boost = Math.abs(smoothVel) * 0.14;
          m.offset += m.dir * (m.baseSpeed + boost);
          if (m.dir < 0 && m.offset <= -half) m.offset += half;
          if (m.dir > 0 && m.offset >= 0) m.offset -= half;
          m.el.style.transform = `translate3d(${m.offset.toFixed(1)}px, 0, 0)`;
        });
      }

      if (waveCtx && waveW > 0 && waveH > 0) {
        waveCtx.clearRect(0, 0, waveW, waveH);
        const step = 15;
        const bars = Math.ceil(waveW / step);
        for (let i = 0; i <= bars; i++) {
          const x = i * step + 4;
          const w1 = Math.sin(t * 1.4 + i * 0.22) * 0.5 + 0.5;
          const w2 = Math.cos(t * 0.8 - i * 0.11) * 0.5 + 0.5;
          let boost = 0;
          if (waveMouseX > -100) {
            const d = Math.abs(x - waveMouseX);
            boost = Math.max(0, 1 - d / 190);
            boost = boost * boost * 42;
          }
          const barH = Math.min(waveH - 4, prefersReduced ? 44 : 18 + w1 * 34 + w2 * 22 + boost);
          const alpha = 0.16 + (barH / waveH) * 0.42;
          waveCtx.fillStyle = `rgba(82, 71, 255, ${alpha.toFixed(3)})`;
          waveCtx.fillRect(x, waveH - barH, 1.5, barH);
        }
      }

      if (finePointer && cursorActive && cursorEl) {
        cX += (mouseX - cX) * 0.19;
        cY += (mouseY - cY) * 0.19;
        cursorEl.style.transform = `translate3d(${cX.toFixed(1)}px, ${cY.toFixed(1)}px, 0)`;
      }

      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    cleanups.push(() => cancelAnimationFrame(rafId));

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [pathname]);

  return null;
}

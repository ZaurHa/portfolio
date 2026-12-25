"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const ZIELE = ".v3-sec-head, .v3-case, .v3-links > *, .rf-proof-card, .v3-steps > *, .v3-rules > *, .tafel-zeile, .v3-katalog-fam, .v3-quote";

/**
 * Leises Einblenden beim Scrollen. Die Klassen setzt nur dieses Programm: Ohne JavaScript, bei „Bewegung reduzieren“
 * und für alles, was beim Laden schon zu sehen ist, bleibt der Inhalt einfach stehen.
 */
export default function RevealOnScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>(ZIELE)).filter((el) => el.getBoundingClientRect().top > window.innerHeight);
    if (!els.length) return;
    els.forEach((el) => el.classList.add("rv"));
    const io = new IntersectionObserver(
      (treffer) => {
        treffer.forEach((e) => {
          if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
          e.target.classList.add("rv-in");
          io.unobserve(e.target);
        });
      },
      { rootMargin: "0px 0px -5% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      els.forEach((el) => el.classList.remove("rv", "rv-in"));
    };
  }, [pathname]);

  return null;
}

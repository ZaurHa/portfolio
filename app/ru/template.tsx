"use client";

import { useState, type ReactNode } from "react";

let firstRuLoad = true;

export default function RuTemplate({ children }: { children: ReactNode }) {
  const [animate] = useState(() => {
    if (typeof window === "undefined") return false;
    const yes = !firstRuLoad;
    firstRuLoad = false;
    return yes;
  });
  return <div className={animate ? "rf-page-enter" : undefined}>{children}</div>;
}

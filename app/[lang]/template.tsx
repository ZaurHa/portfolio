"use client";

import { useState, type ReactNode } from "react";

let ersterAufruf = true;

export default function Template({ children }: { children: ReactNode }) {
  const [gleiten] = useState(() => {
    if (typeof window === "undefined") return false;
    const ja = !ersterAufruf;
    ersterAufruf = false;
    return ja;
  });
  return <div className={gleiten ? "rf-page-enter" : undefined}>{children}</div>;
}

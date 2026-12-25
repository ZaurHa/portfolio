"use client";

import { usePathname } from "next/navigation";
import { strassenBild } from "../../lib/strasse";

/** Breites Bild aus der 3D-Straße im Seitenkopf. Welche Seite welches Bild bekommt, steht in lib/strasse.ts. */
export default function StrasseBild() {
  const bild = strassenBild(usePathname() ?? "");
  if (!bild) return null;
  const pfad = `/images/strasse/${bild.name}`;
  return (
    <>
      <picture className="v3-strasse">
        <source media="(max-aspect-ratio:19/20)" srcSet={`${pfad}-handy.webp`} width={900} height={1000} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${pfad}.webp`} width={1600} height={900} alt={bild.alt} fetchPriority="high" decoding="async" />
      </picture>
      {bild.quelle && (
        <div className="v3-wrap">
          <p className="v3-quelle">{bild.quelle[0]}<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">{bild.quelle[1]}</a>{bild.quelle[2]}</p>
        </div>
      )}
    </>
  );
}

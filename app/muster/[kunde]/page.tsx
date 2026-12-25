import { notFound } from "next/navigation";
import type { Metadata } from "next";
import MusterShowcase from "../../../components/MusterShowcase";
import ErrorBoundary from "../../../components/ErrorBoundary";
import { buehnenDatei } from "../../../lib/buehne";
import { kundenConfig } from "../kunden";
import "../betrachter.css";

export const dynamicParams = false;

export async function generateStaticParams() {
  return Object.keys(kundenConfig).map((kunde) => ({ kunde }));
}

export async function generateMetadata({ params }: { params: Promise<{ kunde: string }> }): Promise<Metadata> {
  const { kunde } = await params;
  const config = kundenConfig[kunde];
  if (!config) return {};
  const count = config.versions.length;
  return {
    title: { absolute: `Website-Designs für ${config.branche} | ${count} Versionen | BrandWerkX` },
    description: `${count} Website-Stilrichtungen für ${config.branche} im Vergleich. Individuell gestaltet und programmiert, 1.500 € pauschal (§ 19 UStG).`,
    // Muster mit erfundenen Firmen: nicht indexieren, Links aber verfolgen.
    robots: { index: false, follow: true },
    alternates: { canonical: `/muster/${kunde}` },
    openGraph: { type: "website", siteName: "BrandWerkX", locale: "de_DE", url: `/muster/${kunde}`, title: `Website-Designs für ${config.branche}`, images: [{ url: "/images/teilen.jpg", width: 1200, height: 630, alt: "BrandWerkX: Webdesign-Studio aus Geretsried bei München" }] },
  };
}

export default async function MusterPage({ params }: { params: Promise<{ kunde: string }> }) {
  const { kunde } = await params;
  const config = kundenConfig[kunde];
  if (!config) notFound();

  return (
    <ErrorBoundary>
      <MusterShowcase kunde={kunde} branche={config.branche} logo={buehnenDatei("licht/logo.webp")} versions={config.versions} />
    </ErrorBoundary>
  );
}

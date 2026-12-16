import type { Metadata } from "next";
import { pageMetadata } from "../../../lib/seo";
import { RU_NICHE_PAGES } from "../../../lib/ru-hub";
import RuNichePageView from "../../../components/refokus/RuNichePageView";

const page = RU_NICHE_PAGES["sajt-dlya-logistiki-i-perevozok"];

export const metadata: Metadata = pageMetadata({
  lang: "ru",
  path: `/${page.slug}`,
  title: page.metaTitle,
  description: page.metaDescription,
  languages: {
    ru: `/ru/${page.slug}`,
    de: page.deAlternate,
    "x-default": page.deAlternate,
  },
});

export default function RuLogistikaPage() {
  return <RuNichePageView page={page} />;
}

import DiyGuideArticle from "../../components/DiyGuideArticle";
import { getDiyGuide } from "../../data/diyGuides";
import { withPageSocial } from "../../siteOpenGraph";

const g = getDiyGuide("washer-lint-filter-cleaning");

export const metadata = withPageSocial({
  // 2026-12-03 回復プラン step1: 固有の内容が少ない頁は noindex,follow（頁は残す・sitemap から外す）。growth/cleaning-recovery-20261203/pages.tsv
  robots: { index: false, follow: true },
  alternates: { canonical: "https://cleaning-choices.com/guide-detail/washer-lint-filter-cleaning/" },
  title: g.title,
  description: g.description,
});

export default function Page() {
  return <DiyGuideArticle g={g} />;
}

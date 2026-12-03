// 2026-12-01 深夜04時 kwexp（競合 osouji.support「ハウスクリーニング 呉」）: これまでページの無かった呉市の市ページ（11/29 20:00〜11/30 の各回の CityAreaPage.tsx と同じ型）。
// 掲載店は 2026年12月1日 に各ブランド公式の店舗ページと市の店舗一覧で照合（全店 200・本舗は一覧と全一致。ダスキン・おそうじ革命の公式の広島県一覧に呉市の店なし）。料金は同日に各公式で再確認（brandPrices と全一致）。
import CityAreaPage from "../../components/CityAreaPage";
import { withPageSocial } from "../../siteOpenGraph";

const TITLE = "呉市のハウスクリーニング業者おすすめ比較｜大手3社の料金・2店舗";
const DESCRIPTION = "呉市のハウスクリーニング2店舗を比較。エアコンクリーニングの公式標準料金はおそうじ本舗 14,300円・ダスキン 15,400円・おそうじ革命 9,980円（税込・2026年12月1日確認）。浴室・キッチンの料金と公式の店舗一覧との照合も掲載。";

export const metadata = withPageSocial({
  // 2026-12-03 回復プラン step1: 固有の内容が少ない頁は noindex,follow（頁は残す・sitemap から外す）。growth/cleaning-recovery-20261203/pages.tsv
  robots: { index: false, follow: true },
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://cleaning-choices.com/areas/kure/" },
});

const PROPS = {
  "slug": "kure",
  "city": "呉市",
  "pref": "広島県",
  "prefHref": "/areas/hiroshima-ken/",
  "mode": "house",
  "duskinArea": "B",
  "checked": "2026年12月1日",
  "stores": [
    {
      "name": "おそうじ本舗 呉西店",
      "href": "/provider/honpo-19260/"
    },
    {
      "name": "おそうじ本舗 広店",
      "href": "/provider/honpo-20914/"
    }
  ],
  "checks": [
    {
      "brand": "おそうじ本舗",
      "official": "2店",
      "listed": 2,
      "note": "2店とも一致",
      "sources": [
        {
          "name": "呉市の一覧",
          "href": "https://www.osoujihonpo.com/shop/chugoku/hiroshima/34202/"
        }
      ]
    },
    {
      "brand": "ダスキン",
      "official": "呉市の一覧なし",
      "listed": 0,
      "note": "公式の広島県の店舗一覧（市区町村別）に呉市はなく、当サイトの店舗データベースにも呉市内のダスキンの店はありません",
      "sources": [
        {
          "name": "広島県の一覧",
          "href": "https://www.duskin.jp/store/hiroshima/"
        }
      ]
    }
  ],
  "nearby": [
    {
      "name": "広島県",
      "href": "/areas/hiroshima-ken/"
    },
    {
      "name": "広島市",
      "href": "/areas/hiroshima/"
    }
  ],
  "duskinAreaLabel": "広島県"
} as const;

export default function Area_kure() {
  return <CityAreaPage {...(PROPS as unknown as Parameters<typeof CityAreaPage>[0])} intro={<><p>呉市でハウスクリーニングを業者に依頼する際の、大手3社の公式料金と市内の店舗を掲載しています。当サイトの店舗データベースで呉市内に所在する店舗は2店（おそうじ本舗 2店）で、2026年12月1日に各ブランド公式の店舗一覧・店舗ページと照合しています。同日時点で、ダスキン・おそうじ革命の公式の広島県の店舗一覧に呉市内の店舗は掲載されていません。</p></>} />;
}

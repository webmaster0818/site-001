// 2026-12-01 深夜02時 kwexp（競合 osouji.support「ハウスクリーニング 寝屋川」）: これまでページの無かった寝屋川市の市ページ（11/29 20:00〜11/30 の各回の CityAreaPage.tsx と同じ型）。
// 掲載店は 2026年12月1日 に各ブランド公式の店舗ページと市の店舗一覧で照合（全店 200・一覧と全一致）。料金は同日に各公式で再確認（brandPrices と全一致）。
import CityAreaPage from "../../components/CityAreaPage";
import { withPageSocial } from "../../siteOpenGraph";

const TITLE = "寝屋川市のハウスクリーニング業者おすすめ比較｜大手3社の料金・3店舗";
const DESCRIPTION = "寝屋川市のハウスクリーニング3店舗を比較。エアコンクリーニングの公式標準料金はおそうじ本舗 14,300円・ダスキン 15,400円・おそうじ革命 9,980円（税込・2026年12月1日確認）。浴室・キッチンの料金と公式の店舗一覧との照合も掲載。";

export const metadata = withPageSocial({
  // 2026-12-03 回復プラン step1: 固有の内容が少ない頁は noindex,follow（頁は残す・sitemap から外す）。growth/cleaning-recovery-20261203/pages.tsv
  robots: { index: false, follow: true },
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://cleaning-choices.com/areas/neyagawa/" },
});

const PROPS = {
  "slug": "neyagawa",
  "city": "寝屋川市",
  "pref": "大阪府",
  "prefHref": "/areas/osaka/",
  "mode": "house",
  "duskinArea": "A",
  "checked": "2026年12月1日",
  "stores": [
    {
      "name": "おそうじ本舗 寝屋川池田店",
      "href": "/provider/honpo-18927/"
    },
    {
      "name": "おそうじ本舗 寝屋川香里店",
      "href": "/provider/honpo-20164/"
    },
    {
      "name": "ダスキン菜畑本町サービスマスター",
      "href": "/provider/duskin-1637127/"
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
          "name": "寝屋川市の一覧",
          "href": "https://www.osoujihonpo.com/shop/kinki/osaka/27215/"
        }
      ]
    },
    {
      "brand": "ダスキン",
      "official": "1店",
      "listed": 1,
      "note": "1店が一致",
      "sources": [
        {
          "name": "寝屋川市の一覧",
          "href": "https://www.duskin.jp/store/osaka/neyagawa/"
        }
      ]
    }
  ],
  "nearby": [
    {
      "name": "大阪府",
      "href": "/areas/osaka/"
    },
    {
      "name": "枚方市",
      "href": "/areas/hirakata/"
    },
    {
      "name": "高槻市",
      "href": "/areas/takatsuki/"
    }
  ],
  "duskinAreaLabel": "大阪府"
} as const;

export default function Area_neyagawa() {
  return <CityAreaPage {...(PROPS as unknown as Parameters<typeof CityAreaPage>[0])} intro={<><p>寝屋川市でハウスクリーニングを業者に依頼する際の、大手3社の公式料金と市内の店舗を掲載しています。当サイトの店舗データベースで寝屋川市内に所在する店舗は3店（おそうじ本舗 2店・ダスキン 1店）で、2026年12月1日に各ブランド公式の店舗一覧・店舗ページと照合しています。</p></>} />;
}

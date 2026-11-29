// 2026-11-30 深夜02時 kwexp（競合 osouji.support「ハウスクリーニング 倉敷」）: これまでページの無かった倉敷市の市ページ（11/29 20:00 の回の CityAreaPage.tsx と同じ型）。
// 掲載店は 2026年11月30日 に各ブランド公式の店舗ページと市（区）の店舗一覧で照合。料金は同日に各公式で再確認（brandPrices と全一致）。
import CityAreaPage from "../../components/CityAreaPage";
import { withPageSocial } from "../../siteOpenGraph";

const TITLE = "倉敷市のハウスクリーニング業者おすすめ比較｜大手3社の料金・8店舗";
const DESCRIPTION = "倉敷市のハウスクリーニング8店舗を比較。エアコンクリーニングの公式標準料金はおそうじ本舗 14,300円・ダスキン 15,400円・おそうじ革命 9,980円（税込・2026年11月30日確認）。浴室・キッチンの料金と公式の店舗一覧との照合も掲載。";

export const metadata = withPageSocial({
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://cleaning-choices.com/areas/kurashiki/" },
});

const PROPS = {
  "slug": "kurashiki",
  "city": "倉敷市",
  "pref": "岡山県",
  "prefHref": "/areas/okayama-ken/",
  "mode": "house",
  "duskinArea": "B",
  "checked": "2026年11月30日",
  "stores": [
    {
      "name": "おそうじ本舗 倉敷駅前店",
      "href": "/provider/honpo-17255/"
    },
    {
      "name": "おそうじ本舗 倉敷玉島店",
      "href": "/provider/honpo-17324/"
    },
    {
      "name": "おそうじ本舗 倉敷茶屋町店",
      "href": "/provider/honpo-20920/"
    },
    {
      "name": "おそうじ本舗 倉敷福田店",
      "href": "/provider/honpo-21526/"
    },
    {
      "name": "ダスキン中庄サービスマスター",
      "href": "/provider/duskin-1700922/"
    },
    {
      "name": "ダスキン 笹沖支店",
      "href": "/provider/duskin-8002012/"
    },
    {
      "name": "ダスキン 児島支店",
      "href": "/provider/duskin-8004804/"
    },
    {
      "name": "おそうじ革命 倉敷福田公園店",
      "href": "/provider/kakumei-kurashiki_fukudakoen/"
    }
  ],
  "checks": [
    {
      "brand": "おそうじ本舗",
      "official": "4店",
      "listed": 4,
      "note": "4店とも一致",
      "sources": [
        {
          "name": "倉敷市の一覧",
          "href": "https://www.osoujihonpo.com/shop/chugoku/okayama/33202/"
        }
      ]
    },
    {
      "brand": "ダスキン",
      "official": "3店",
      "listed": 3,
      "note": "3店とも一致",
      "sources": [
        {
          "name": "倉敷市の一覧",
          "href": "https://www.duskin.jp/store/okayama/kurashiki/"
        }
      ]
    },
    {
      "brand": "おそうじ革命",
      "official": "市区別の一覧なし",
      "listed": 1,
      "note": "公式店舗ページで所在地（倉敷市北畝）を確認",
      "sources": [
        {
          "name": "倉敷福田公園店",
          "href": "https://www.osoujikakumei.jp/kurashiki_fukudakoen/"
        }
      ]
    }
  ],
  "nearby": [
    {
      "name": "岡山県",
      "href": "/areas/okayama-ken/"
    },
    {
      "name": "岡山市",
      "href": "/areas/okayama/"
    },
    {
      "name": "岡山市北区",
      "href": "/areas/okayama-kita/"
    }
  ],
  "duskinAreaLabel": "岡山県"
} as const;

export default function Area_kurashiki() {
  return <CityAreaPage {...(PROPS as unknown as Parameters<typeof CityAreaPage>[0])} intro={<><p>倉敷市でハウスクリーニングを業者に依頼する際の、大手3社の公式料金と市内の店舗を掲載しています。当サイトの店舗データベースで倉敷市内に所在する店舗は8店（おそうじ本舗 4店・ダスキン 3店・おそうじ革命 1店）で、2026年11月30日に各ブランド公式の店舗一覧・店舗ページと照合しています。</p></>} />;
}

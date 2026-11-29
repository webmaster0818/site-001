// 2026-11-30 深夜02時 kwexp（競合 osouji.support「ハウスクリーニング 長岡」）: これまでページの無かった長岡市の市ページ（11/29 20:00 の回の CityAreaPage.tsx と同じ型）。
// 掲載店は 2026年11月30日 に各ブランド公式の店舗ページと市（区）の店舗一覧で照合。料金は同日に各公式で再確認（brandPrices と全一致）。
import CityAreaPage from "../../components/CityAreaPage";
import { withPageSocial } from "../../siteOpenGraph";

const TITLE = "長岡市のハウスクリーニング業者おすすめ比較｜大手3社の料金・7店舗";
const DESCRIPTION = "長岡市のハウスクリーニング7店舗を比較。エアコンクリーニングの公式標準料金はおそうじ本舗 14,300円・ダスキン 15,400円・おそうじ革命 9,980円（税込・2026年11月30日確認）。浴室・キッチンの料金と公式の店舗一覧との照合も掲載。";

export const metadata = withPageSocial({
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://cleaning-choices.com/areas/nagaoka/" },
});

const PROPS = {
  "slug": "nagaoka",
  "city": "長岡市",
  "pref": "新潟県",
  "prefHref": "/areas/niigata/",
  "mode": "house",
  "duskinArea": "B",
  "checked": "2026年11月30日",
  "stores": [
    {
      "name": "おそうじ本舗 長岡インター店",
      "href": "/provider/honpo-13527/"
    },
    {
      "name": "おそうじ本舗 長岡宮内店",
      "href": "/provider/honpo-14457/"
    },
    {
      "name": "おそうじ本舗 長岡新町店",
      "href": "/provider/honpo-15333/"
    },
    {
      "name": "おそうじ本舗 長岡来迎寺店",
      "href": "/provider/honpo-21200/"
    },
    {
      "name": "おそうじ本舗 長岡駅前店",
      "href": "/provider/honpo-21208/"
    },
    {
      "name": "ダスキン悠久サービスマスター",
      "href": "/provider/duskin-1500984/"
    },
    {
      "name": "ダスキン 雨池支店",
      "href": "/provider/duskin-8001991/"
    }
  ],
  "checks": [
    {
      "brand": "おそうじ本舗",
      "official": "6店",
      "listed": 5,
      "note": "5店が一致。公式の長岡市一覧にある長岡押切店（長岡市押切新田）は、当サイトでは現在掲載しておりません",
      "sources": [
        {
          "name": "長岡市の一覧",
          "href": "https://www.osoujihonpo.com/shop/koushinetsu/niigata/15202/"
        }
      ]
    },
    {
      "brand": "ダスキン",
      "official": "2店",
      "listed": 2,
      "note": "2店とも一致",
      "sources": [
        {
          "name": "長岡市の一覧",
          "href": "https://www.duskin.jp/store/niigata/nagaoka/"
        }
      ]
    }
  ],
  "nearby": [
    {
      "name": "新潟県",
      "href": "/areas/niigata/"
    },
    {
      "name": "新潟市中央区",
      "href": "/areas/niigata-chuo/"
    }
  ],
  "duskinAreaLabel": "新潟県"
} as const;

export default function Area_nagaoka() {
  return <CityAreaPage {...(PROPS as unknown as Parameters<typeof CityAreaPage>[0])} intro={<><p>長岡市でハウスクリーニングを業者に依頼する際の、大手3社の公式料金と市内の店舗を掲載しています。当サイトの店舗データベースで長岡市内に所在する店舗は7店（おそうじ本舗 5店・ダスキン 2店）で、2026年11月30日に各ブランド公式の店舗一覧・店舗ページと照合しています。</p></>} />;
}

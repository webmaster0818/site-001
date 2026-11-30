// 2026-12-01 深夜02時 kwexp（競合 osouji.support「ハウスクリーニング 岡崎」）: これまでページの無かった岡崎市の市ページ（11/29 20:00〜11/30 の各回の CityAreaPage.tsx と同じ型）。
// 掲載店は 2026年12月1日 に各ブランド公式の店舗ページと市の店舗一覧で照合（全店 200・一覧と全一致）。料金は同日に各公式で再確認（brandPrices と全一致）。
import CityAreaPage from "../../components/CityAreaPage";
import { withPageSocial } from "../../siteOpenGraph";

const TITLE = "岡崎市のハウスクリーニング業者おすすめ比較｜大手3社の料金・11店舗";
const DESCRIPTION = "岡崎市のハウスクリーニング11店舗を比較。エアコンクリーニングの公式標準料金はおそうじ本舗 14,300円・ダスキン 15,400円・おそうじ革命 9,980円（税込・2026年12月1日確認）。浴室・キッチンの料金と公式の店舗一覧との照合も掲載。";

export const metadata = withPageSocial({
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://cleaning-choices.com/areas/okazaki/" },
});

const PROPS = {
  "slug": "okazaki",
  "city": "岡崎市",
  "pref": "愛知県",
  "prefHref": "/areas/aichi/",
  "mode": "house",
  "duskinArea": "A",
  "checked": "2026年12月1日",
  "stores": [
    {
      "name": "おそうじ本舗 岡崎竜美丘店",
      "href": "/provider/honpo-14539/"
    },
    {
      "name": "おそうじ本舗 岡崎美合店",
      "href": "/provider/honpo-15545/"
    },
    {
      "name": "おそうじ本舗 岡崎柱店",
      "href": "/provider/honpo-18355/"
    },
    {
      "name": "おそうじ本舗 岡崎稲熊店",
      "href": "/provider/honpo-18650/"
    },
    {
      "name": "おそうじ本舗 岡崎岩津店",
      "href": "/provider/honpo-19202/"
    },
    {
      "name": "ダスキン西三河サービスマスター",
      "href": "/provider/duskin-1581609/"
    },
    {
      "name": "ダスキン赤帽サービスマスター",
      "href": "/provider/duskin-1583580/"
    },
    {
      "name": "ダスキン岡崎堂前サービスマスター",
      "href": "/provider/duskin-1583768/"
    },
    {
      "name": "ダスキン 岡崎東支店",
      "href": "/provider/duskin-8001074/"
    },
    {
      "name": "おそうじ革命 愛知岡崎店",
      "href": "/provider/kakumei-aichi_nishiokazaki/"
    },
    {
      "name": "おそうじ革命 愛知岡崎北岡崎駅前店",
      "href": "/provider/kakumei-aichi_okazakikitaokazakiekimae/"
    }
  ],
  "checks": [
    {
      "brand": "おそうじ本舗",
      "official": "5店",
      "listed": 5,
      "note": "5店とも一致",
      "sources": [
        {
          "name": "岡崎市の一覧",
          "href": "https://www.osoujihonpo.com/shop/tokai/aichi/23202/"
        }
      ]
    },
    {
      "brand": "ダスキン",
      "official": "4店",
      "listed": 4,
      "note": "4店とも一致",
      "sources": [
        {
          "name": "岡崎市の一覧",
          "href": "https://www.duskin.jp/store/aichi/okazaki/"
        }
      ]
    },
    {
      "brand": "おそうじ革命",
      "official": "市区別の一覧なし",
      "listed": 2,
      "note": "2店とも公式店舗ページで所在地（岡崎市坂左右町・日名南町）を確認",
      "sources": [
        {
          "name": "愛知岡崎店",
          "href": "https://www.osoujikakumei.jp/aichi_nishiokazaki/"
        },
        {
          "name": "愛知岡崎北岡崎駅前店",
          "href": "https://www.osoujikakumei.jp/aichi_okazakikitaokazakiekimae/"
        }
      ]
    }
  ],
  "nearby": [
    {
      "name": "愛知県",
      "href": "/areas/aichi/"
    },
    {
      "name": "豊橋市",
      "href": "/areas/toyohashi/"
    }
  ],
  "duskinAreaLabel": "愛知県"
} as const;

export default function Area_okazaki() {
  return <CityAreaPage {...(PROPS as unknown as Parameters<typeof CityAreaPage>[0])} intro={<><p>岡崎市でハウスクリーニングを業者に依頼する際の、大手3社の公式料金と市内の店舗を掲載しています。当サイトの店舗データベースで岡崎市内に所在する店舗は11店（おそうじ本舗 5店・ダスキン 4店・おそうじ革命 2店）で、2026年12月1日に各ブランド公式の店舗一覧・店舗ページと照合しています。</p></>} />;
}

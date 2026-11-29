// 2026-11-29 20:00 kwexp（競合 osouji.support「ハウスクリーニング 高崎」）: これまでページの無かった高崎市の市ページ。
// 掲載店は 2026年11月29日 に各ブランド公式の店舗ページ（全店 200）と市（区）の店舗一覧で照合。料金は同日に各公式で再確認（brandPrices と全一致）。
import CityAreaPage from "../../components/CityAreaPage";
import { withPageSocial } from "../../siteOpenGraph";

const TITLE = "高崎市のハウスクリーニング業者おすすめ比較｜大手3社の料金・12店舗";
const DESCRIPTION = "高崎市のハウスクリーニング12店舗を比較。エアコンクリーニングの公式標準料金はおそうじ本舗 14,300円・ダスキン 15,400円・おそうじ革命 9,980円（税込・2026年11月29日確認）。浴室・キッチンの料金と公式の店舗一覧との照合も掲載。";

export const metadata = withPageSocial({
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://cleaning-choices.com/areas/takasaki/" },
});

const PROPS = {
  "slug": "takasaki",
  "city": "高崎市",
  "pref": "群馬県",
  "prefHref": "/areas/gunma/",
  "mode": "house",
  "duskinArea": "A",
  "checked": "2026年11月29日",
  "stores": [
    {
      "name": "おそうじ本舗 高崎中居店",
      "href": "/provider/honpo-15232/"
    },
    {
      "name": "おそうじ本舗 高崎浜川町店",
      "href": "/provider/honpo-17979/"
    },
    {
      "name": "おそうじ本舗 高崎問屋町店",
      "href": "/provider/honpo-18633/"
    },
    {
      "name": "おそうじ本舗 高崎倉賀野店",
      "href": "/provider/honpo-19751/"
    },
    {
      "name": "おそうじ本舗 高崎インター店",
      "href": "/provider/honpo-20786/"
    },
    {
      "name": "おそうじ本舗 高崎西店",
      "href": "/provider/honpo-20888/"
    },
    {
      "name": "おそうじ本舗 群馬八幡駅前店",
      "href": "/provider/honpo-20902/"
    },
    {
      "name": "ダスキン一理サービスマスター",
      "href": "/provider/duskin-1320625/"
    },
    {
      "name": "ダスキンサービスマスター八千代通店",
      "href": "/provider/duskin-1320881/"
    },
    {
      "name": "ダスキン芝塚サービスマスター",
      "href": "/provider/duskin-1321229/"
    },
    {
      "name": "ダスキン吉井サービスマスター",
      "href": "/provider/duskin-1321257/"
    },
    {
      "name": "おそうじ革命 群馬高崎中央店",
      "href": "/provider/kakumei-gunma_takasakichuo/"
    }
  ],
  "checks": [
    {
      "brand": "おそうじ本舗",
      "official": "7店",
      "listed": 8,
      "note": "7店が一致。当サイト掲載の高崎片岡店は公式店舗ページが表示されず、公式の一覧にもないため、上の店名には含めておりません",
      "sources": [
        {
          "name": "高崎市の一覧",
          "href": "https://www.osoujihonpo.com/shop/kanto/gunma/10202/"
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
          "name": "高崎市の一覧",
          "href": "https://www.duskin.jp/store/gunma/takasaki/"
        }
      ]
    },
    {
      "brand": "おそうじ革命",
      "official": "市区別の一覧なし",
      "listed": 1,
      "note": "公式店舗ページで所在地（高崎市福島町）を確認",
      "sources": [
        {
          "name": "群馬高崎中央店",
          "href": "https://www.osoujikakumei.jp/gunma_takasakichuo/"
        }
      ]
    }
  ],
  "nearby": [
    {
      "name": "群馬県（前橋市ほか）",
      "href": "/areas/gunma/"
    }
  ],
  "duskinAreaLabel": "群馬県",
  "storesNote": "（おそうじ本舗 高崎片岡店は公式の店舗ページが表示されず、公式の高崎市の店舗一覧にもないため、ここには掲載しておりません・2026年11月29日確認）"
} as const;

export default function Area_takasaki() {
  return <CityAreaPage {...(PROPS as unknown as Parameters<typeof CityAreaPage>[0])} intro={<><p>高崎市でハウスクリーニングを業者に依頼する際の、大手3社の公式料金と市内の店舗を掲載しています。当サイトの店舗データベースで高崎市内に所在する店舗は12店（おそうじ本舗 7店・ダスキン 4店・おそうじ革命 1店）で、2026年11月29日に各ブランド公式の店舗一覧・店舗ページと照合しています。</p></>} />;
}

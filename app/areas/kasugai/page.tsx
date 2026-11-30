// 2026-12-01 深夜04時 kwexp（競合 osouji.support「ハウスクリーニング 春日井」）: これまでページの無かった春日井市の市ページ（11/29 20:00〜11/30 の各回の CityAreaPage.tsx と同じ型）。
// 掲載店は 2026年12月1日 に各ブランド公式の店舗ページと市の店舗一覧で照合（全店 200・一覧と全一致）。料金は同日に各公式で再確認（brandPrices と全一致）。
import CityAreaPage from "../../components/CityAreaPage";
import { withPageSocial } from "../../siteOpenGraph";

const TITLE = "春日井市のハウスクリーニング業者おすすめ比較｜大手3社の料金・10店舗";
const DESCRIPTION = "春日井市のハウスクリーニング10店舗を比較。エアコンクリーニングの公式標準料金はおそうじ本舗 14,300円・ダスキン 15,400円・おそうじ革命 9,980円（税込・2026年12月1日確認）。浴室・キッチンの料金と公式の店舗一覧との照合も掲載。";

export const metadata = withPageSocial({
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://cleaning-choices.com/areas/kasugai/" },
});

const PROPS = {
  "slug": "kasugai",
  "city": "春日井市",
  "pref": "愛知県",
  "prefHref": "/areas/aichi/",
  "mode": "house",
  "duskinArea": "A",
  "checked": "2026年12月1日",
  "stores": [
    {
      "name": "おそうじ本舗 春日井駅前店",
      "href": "/provider/honpo-11617/"
    },
    {
      "name": "おそうじ本舗 春日井勝川店",
      "href": "/provider/honpo-18651/"
    },
    {
      "name": "おそうじ本舗 春日井八田店",
      "href": "/provider/honpo-21207/"
    },
    {
      "name": "おそうじ本舗 春日井インター店",
      "href": "/provider/honpo-21304/"
    },
    {
      "name": "おそうじ本舗 春日井高蔵寺店",
      "href": "/provider/honpo-21448/"
    },
    {
      "name": "ダスキンサービスマスター将成春日井店",
      "href": "/provider/duskin-1581637/"
    },
    {
      "name": "ナックダスキン事業部第38支店サービスマスター",
      "href": "/provider/duskin-1584112/"
    },
    {
      "name": "ダスキン朝宮サービスマスター",
      "href": "/provider/duskin-1584289/"
    },
    {
      "name": "ダスキンサービスマスター栄建春日井店",
      "href": "/provider/duskin-1589039/"
    },
    {
      "name": "ダスキン 春日井北城支店",
      "href": "/provider/duskin-8004232/"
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
          "name": "春日井市の一覧",
          "href": "https://www.osoujihonpo.com/shop/tokai/aichi/23206/"
        }
      ]
    },
    {
      "brand": "ダスキン",
      "official": "5店",
      "listed": 5,
      "note": "5店とも一致",
      "sources": [
        {
          "name": "春日井市の一覧",
          "href": "https://www.duskin.jp/store/aichi/kasugai/"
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
      "name": "名古屋市北区",
      "href": "/areas/nagoya-kita/"
    },
    {
      "name": "名古屋市守山区",
      "href": "/areas/nagoya-moriyama/"
    },
    {
      "name": "岡崎市",
      "href": "/areas/okazaki/"
    }
  ],
  "duskinAreaLabel": "愛知県"
} as const;

export default function Area_kasugai() {
  return <CityAreaPage {...(PROPS as unknown as Parameters<typeof CityAreaPage>[0])} intro={<><p>春日井市でハウスクリーニングを業者に依頼する際の、大手3社の公式料金と市内の店舗を掲載しています。当サイトの店舗データベースで春日井市内に所在する店舗は10店（おそうじ本舗 5店・ダスキン 5店）で、2026年12月1日に各ブランド公式の店舗一覧・店舗ページと照合しています。</p></>} />;
}

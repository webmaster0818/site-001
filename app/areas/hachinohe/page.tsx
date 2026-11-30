// 2026-12-01 深夜02時 kwexp（競合 osouji.support「ハウスクリーニング 八戸」）: これまでページの無かった八戸市の市ページ（11/29 20:00〜11/30 の各回の CityAreaPage.tsx と同じ型）。
// 掲載店は 2026年12月1日 に各ブランド公式の店舗ページと市の店舗一覧で照合（全店 200・一覧と全一致）。料金は同日に各公式で再確認（brandPrices と全一致）。
import CityAreaPage from "../../components/CityAreaPage";
import { withPageSocial } from "../../siteOpenGraph";

const TITLE = "八戸市のハウスクリーニング業者おすすめ比較｜大手3社の料金・8店舗";
const DESCRIPTION = "八戸市のハウスクリーニング8店舗を比較。エアコンクリーニングの公式標準料金はおそうじ本舗 14,300円・ダスキン 15,400円・おそうじ革命 9,980円（税込・2026年12月1日確認）。浴室・キッチンの料金と公式の店舗一覧との照合も掲載。";

export const metadata = withPageSocial({
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://cleaning-choices.com/areas/hachinohe/" },
});

const PROPS = {
  "slug": "hachinohe",
  "city": "八戸市",
  "pref": "青森県",
  "prefHref": "/areas/aomori/",
  "mode": "house",
  "duskinArea": "B",
  "checked": "2026年12月1日",
  "stores": [
    {
      "name": "おそうじ本舗 八戸河原木店",
      "href": "/provider/honpo-18274/"
    },
    {
      "name": "おそうじ本舗 八戸城下店",
      "href": "/provider/honpo-19936/"
    },
    {
      "name": "おそうじ本舗 八戸ニュータウン店",
      "href": "/provider/honpo-21289/"
    },
    {
      "name": "ダスキンサンクリスタル サービスマスター",
      "href": "/provider/duskin-1200172/"
    },
    {
      "name": "ダスキン八戸サービスマスター",
      "href": "/provider/duskin-1200522/"
    },
    {
      "name": "ダスキンサンクリスタル下長サービスマスター",
      "href": "/provider/duskin-1200611/"
    },
    {
      "name": "おそうじ革命 青森八戸田向店",
      "href": "/provider/kakumei-aomori_hachinohetamukai/"
    },
    {
      "name": "おそうじ革命 八戸石堂店",
      "href": "/provider/kakumei-hachinohe_ishido/"
    }
  ],
  "checks": [
    {
      "brand": "おそうじ本舗",
      "official": "3店",
      "listed": 3,
      "note": "3店とも一致",
      "sources": [
        {
          "name": "八戸市の一覧",
          "href": "https://www.osoujihonpo.com/shop/tohoku/aomori/2203/"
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
          "name": "八戸市の一覧",
          "href": "https://www.duskin.jp/store/aomori/hachinohe/"
        }
      ]
    },
    {
      "brand": "おそうじ革命",
      "official": "市区別の一覧なし",
      "listed": 2,
      "note": "2店とも公式店舗ページで所在地（八戸市石堂・田向）を確認",
      "sources": [
        {
          "name": "青森八戸田向店",
          "href": "https://www.osoujikakumei.jp/aomori_hachinohetamukai/"
        },
        {
          "name": "八戸石堂店",
          "href": "https://www.osoujikakumei.jp/hachinohe_ishido/"
        }
      ]
    }
  ],
  "nearby": [
    {
      "name": "青森県",
      "href": "/areas/aomori/"
    }
  ],
  "duskinAreaLabel": "青森県"
} as const;

export default function Area_hachinohe() {
  return <CityAreaPage {...(PROPS as unknown as Parameters<typeof CityAreaPage>[0])} intro={<><p>八戸市でハウスクリーニングを業者に依頼する際の、大手3社の公式料金と市内の店舗を掲載しています。当サイトの店舗データベースで八戸市内に所在する店舗は8店（おそうじ本舗 3店・ダスキン 3店・おそうじ革命 2店）で、2026年12月1日に各ブランド公式の店舗一覧・店舗ページと照合しています。</p></>} />;
}

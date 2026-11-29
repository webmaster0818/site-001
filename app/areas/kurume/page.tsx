// 2026-11-30 深夜02時 kwexp（競合 osouji.support「ハウスクリーニング 久留米」）: これまでページの無かった久留米市の市ページ（11/29 20:00 の回の CityAreaPage.tsx と同じ型）。
// 掲載店は 2026年11月30日 に各ブランド公式の店舗ページと市（区）の店舗一覧で照合。料金は同日に各公式で再確認（brandPrices と全一致）。
import CityAreaPage from "../../components/CityAreaPage";
import { withPageSocial } from "../../siteOpenGraph";

const TITLE = "久留米市のハウスクリーニング業者おすすめ比較｜大手3社の料金・7店舗";
const DESCRIPTION = "久留米市のハウスクリーニング7店舗を比較。エアコンクリーニングの公式標準料金はおそうじ本舗 14,300円・ダスキン 15,400円・おそうじ革命 9,980円（税込・2026年11月30日確認）。浴室・キッチンの料金と公式の店舗一覧との照合も掲載。";

export const metadata = withPageSocial({
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://cleaning-choices.com/areas/kurume/" },
});

const PROPS = {
  "slug": "kurume",
  "city": "久留米市",
  "pref": "福岡県",
  "prefHref": "/areas/fukuoka/",
  "mode": "house",
  "duskinArea": "B",
  "checked": "2026年11月30日",
  "stores": [
    {
      "name": "おそうじ本舗 久留米南店",
      "href": "/provider/honpo-15037/"
    },
    {
      "name": "おそうじ本舗 久留米駅前店",
      "href": "/provider/honpo-18485/"
    },
    {
      "name": "おそうじ本舗 久留米旗崎店",
      "href": "/provider/honpo-20240/"
    },
    {
      "name": "おそうじ本舗 久留米西店",
      "href": "/provider/honpo-21317/"
    },
    {
      "name": "ダスキン巨峰サービスマスター",
      "href": "/provider/duskin-1902857/"
    },
    {
      "name": "ダスキン 梅満支店",
      "href": "/provider/duskin-8002167/"
    },
    {
      "name": "おそうじ革命 福岡久留米梅満店",
      "href": "/provider/kakumei-fukuoka_kurume_umemitsu/"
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
          "name": "久留米市の一覧",
          "href": "https://www.osoujihonpo.com/shop/kyushu/fukuoka/40203/"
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
          "name": "久留米市の一覧",
          "href": "https://www.duskin.jp/store/fukuoka/kurume/"
        }
      ]
    },
    {
      "brand": "おそうじ革命",
      "official": "市区別の一覧なし",
      "listed": 1,
      "note": "公式店舗ページで所在地（久留米市梅満町）を確認",
      "sources": [
        {
          "name": "福岡久留米梅満店",
          "href": "https://www.osoujikakumei.jp/fukuoka_kurume_umemitsu/"
        }
      ]
    }
  ],
  "nearby": [
    {
      "name": "福岡県",
      "href": "/areas/fukuoka/"
    },
    {
      "name": "福岡市博多区",
      "href": "/areas/fukuoka-hakata/"
    },
    {
      "name": "福岡市中央区",
      "href": "/areas/fukuoka-chuo/"
    }
  ],
  "duskinAreaLabel": "福岡県"
} as const;

export default function Area_kurume() {
  return <CityAreaPage {...(PROPS as unknown as Parameters<typeof CityAreaPage>[0])} intro={<><p>久留米市でハウスクリーニングを業者に依頼する際の、大手3社の公式料金と市内の店舗を掲載しています。当サイトの店舗データベースで久留米市内に所在する店舗は7店（おそうじ本舗 4店・ダスキン 2店・おそうじ革命 1店）で、2026年11月30日に各ブランド公式の店舗一覧・店舗ページと照合しています。</p></>} />;
}

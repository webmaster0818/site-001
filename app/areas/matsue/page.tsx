// 2026-11-30 深夜02時 kwexp（競合 osouji.support「ハウスクリーニング 松江」）: これまでページの無かった松江市の市ページ（11/29 20:00 の回の CityAreaPage.tsx と同じ型）。
// 掲載店は 2026年11月30日 に各ブランド公式の店舗ページと市（区）の店舗一覧で照合。料金は同日に各公式で再確認（brandPrices と全一致）。
import CityAreaPage from "../../components/CityAreaPage";
import { withPageSocial } from "../../siteOpenGraph";

const TITLE = "松江市のハウスクリーニング業者おすすめ比較｜大手3社の料金・7店舗";
const DESCRIPTION = "松江市のハウスクリーニング7店舗を比較。エアコンクリーニングの公式標準料金はおそうじ本舗 14,300円・ダスキン 15,400円・おそうじ革命 9,980円（税込・2026年11月30日確認）。浴室・キッチンの料金と公式の店舗一覧との照合も掲載。";

export const metadata = withPageSocial({
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://cleaning-choices.com/areas/matsue/" },
});

const PROPS = {
  "slug": "matsue",
  "city": "松江市",
  "pref": "島根県",
  "prefHref": "/areas/shimane/",
  "mode": "house",
  "duskinArea": "B",
  "checked": "2026年11月30日",
  "stores": [
    {
      "name": "おそうじ本舗 松江学園店",
      "href": "/provider/honpo-12749/"
    },
    {
      "name": "おそうじ本舗 松江雑賀店",
      "href": "/provider/honpo-18736/"
    },
    {
      "name": "おそうじ本舗 松江津田店",
      "href": "/provider/honpo-19970/"
    },
    {
      "name": "ダスキン宍道湖サービスマスター",
      "href": "/provider/duskin-1730426/"
    },
    {
      "name": "ダスキン 西川津支店",
      "href": "/provider/duskin-8000408/"
    },
    {
      "name": "ダスキン 千鳥支店",
      "href": "/provider/duskin-8001107/"
    },
    {
      "name": "おそうじ革命 松江駅前店",
      "href": "/provider/kakumei-matsueekimae/"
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
          "name": "松江市の一覧",
          "href": "https://www.osoujihonpo.com/shop/chugoku/shimane/32201/"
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
          "name": "松江市の一覧",
          "href": "https://www.duskin.jp/store/shimane/matsue/"
        }
      ]
    },
    {
      "brand": "おそうじ革命",
      "official": "市区別の一覧なし",
      "listed": 1,
      "note": "公式店舗ページで所在地（松江市西津田）を確認",
      "sources": [
        {
          "name": "松江駅前店",
          "href": "https://www.osoujikakumei.jp/matsueekimae/"
        }
      ]
    }
  ],
  "nearby": [
    {
      "name": "島根県",
      "href": "/areas/shimane/"
    }
  ],
  "duskinAreaLabel": "島根県"
} as const;

export default function Area_matsue() {
  return <CityAreaPage {...(PROPS as unknown as Parameters<typeof CityAreaPage>[0])} intro={<><p>松江市でハウスクリーニングを業者に依頼する際の、大手3社の公式料金と市内の店舗を掲載しています。当サイトの店舗データベースで松江市内に所在する店舗は7店（おそうじ本舗 3店・ダスキン 3店・おそうじ革命 1店）で、2026年11月30日に各ブランド公式の店舗一覧・店舗ページと照合しています。</p></>} />;
}

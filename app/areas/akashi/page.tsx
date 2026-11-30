// 2026-11-30 20時 kwexp（競合 osouji.support「ハウスクリーニング 明石」）: これまでページの無かった明石市の市ページ（11/29 20:00・11/30 深夜02時/04時の回の CityAreaPage.tsx と同じ型）。
// 掲載店は 2026年11月30日 に各ブランド公式の店舗ページと市（区）の店舗一覧で照合。料金は同日に各公式で再確認（brandPrices と全一致）。
import CityAreaPage from "../../components/CityAreaPage";
import { withPageSocial } from "../../siteOpenGraph";

const TITLE = "明石市のハウスクリーニング業者おすすめ比較｜大手3社の料金・7店舗";
const DESCRIPTION = "明石市のハウスクリーニング7店舗を比較。エアコンクリーニングの公式標準料金はおそうじ本舗 14,300円・ダスキン 15,400円・おそうじ革命 9,980円（税込・2026年11月30日確認）。浴室・キッチンの料金と公式の店舗一覧との照合も掲載。";

export const metadata = withPageSocial({
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://cleaning-choices.com/areas/akashi/" },
});

const PROPS = {
  "slug": "akashi",
  "city": "明石市",
  "pref": "兵庫県",
  "prefHref": "/areas/hyogo/",
  "mode": "house",
  "duskinArea": "A",
  "checked": "2026年11月30日",
  "stores": [
    {
      "name": "おそうじ本舗 西明石店",
      "href": "/provider/honpo-18376/"
    },
    {
      "name": "おそうじ本舗 明石大久保店",
      "href": "/provider/honpo-19120/"
    },
    {
      "name": "おそうじ本舗 明石二見店",
      "href": "/provider/honpo-19992/"
    },
    {
      "name": "おそうじ本舗 明石駅前店",
      "href": "/provider/honpo-20950/"
    },
    {
      "name": "ダスキン明石サービスマスター",
      "href": "/provider/duskin-1652606/"
    },
    {
      "name": "ダスキン高丘東サービスマスター",
      "href": "/provider/duskin-1652751/"
    },
    {
      "name": "おそうじ革命 神戸西区店",
      "href": "/provider/kakumei-fj_kobenishiku/"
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
          "name": "明石市の一覧",
          "href": "https://www.osoujihonpo.com/shop/kinki/hyogo/28203/"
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
          "name": "明石市の一覧",
          "href": "https://www.duskin.jp/store/hyogo/akashi/"
        }
      ]
    },
    {
      "brand": "おそうじ革命",
      "official": "市区別の一覧なし",
      "listed": 1,
      "note": "店名は「神戸西区店」ですが、公式店舗ページに記載の住所は明石市東野町です",
      "sources": [
        {
          "name": "神戸西区店",
          "href": "https://www.osoujikakumei.jp/fj_kobenishiku/"
        }
      ]
    }
  ],
  "nearby": [
    {
      "name": "兵庫県",
      "href": "/areas/hyogo/"
    },
    {
      "name": "神戸市西区",
      "href": "/areas/kobe-nishi/"
    },
    {
      "name": "神戸市垂水区",
      "href": "/areas/kobe-tarumi/"
    },
    {
      "name": "姫路市",
      "href": "/areas/himeji/"
    }
  ],
  "duskinAreaLabel": "兵庫県"
} as const;

export default function Area_akashi() {
  return <CityAreaPage {...(PROPS as unknown as Parameters<typeof CityAreaPage>[0])} intro={<><p>明石市でハウスクリーニングを業者に依頼する際の、大手3社の公式料金と市内の店舗を掲載しています。当サイトの店舗データベースで明石市内に所在する店舗は7店（おそうじ本舗 4店・ダスキン 2店・おそうじ革命 1店）で、2026年11月30日に各ブランド公式の店舗一覧・店舗ページと照合しています。</p></>} />;
}

// 2026-12-01 深夜02時 kwexp（競合 osouji.support「ハウスクリーニング 加古川」）: これまでページの無かった加古川市の市ページ（11/29 20:00〜11/30 の各回の CityAreaPage.tsx と同じ型）。
// 掲載店は 2026年12月1日 に各ブランド公式の店舗ページと市の店舗一覧で照合（全店 200・一覧と全一致）。料金は同日に各公式で再確認（brandPrices と全一致）。
import CityAreaPage from "../../components/CityAreaPage";
import { withPageSocial } from "../../siteOpenGraph";

const TITLE = "加古川市のハウスクリーニング業者おすすめ比較｜大手3社の料金・6店舗";
const DESCRIPTION = "加古川市のハウスクリーニング6店舗を比較。エアコンクリーニングの公式標準料金はおそうじ本舗 14,300円・ダスキン 15,400円・おそうじ革命 9,980円（税込・2026年12月1日確認）。浴室・キッチンの料金と公式の店舗一覧との照合も掲載。";

export const metadata = withPageSocial({
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://cleaning-choices.com/areas/kakogawa/" },
});

const PROPS = {
  "slug": "kakogawa",
  "city": "加古川市",
  "pref": "兵庫県",
  "prefHref": "/areas/hyogo/",
  "mode": "house",
  "duskinArea": "A",
  "checked": "2026年12月1日",
  "stores": [
    {
      "name": "おそうじ本舗 加古川中央店",
      "href": "/provider/honpo-15571/"
    },
    {
      "name": "おそうじ本舗 加古川南店",
      "href": "/provider/honpo-15886/"
    },
    {
      "name": "おそうじ本舗 加古川東店",
      "href": "/provider/honpo-19065/"
    },
    {
      "name": "おそうじ本舗 加古川西店",
      "href": "/provider/honpo-21338/"
    },
    {
      "name": "ダスキン 野口支店",
      "href": "/provider/duskin-8002573/"
    },
    {
      "name": "おそうじ革命 兵庫加古川中央店",
      "href": "/provider/kakumei-hyogo_kakogawa_chuo/"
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
          "name": "加古川市の一覧",
          "href": "https://www.osoujihonpo.com/shop/kinki/hyogo/28210/"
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
          "name": "加古川市の一覧",
          "href": "https://www.duskin.jp/store/hyogo/kakogawa/"
        }
      ]
    },
    {
      "brand": "おそうじ革命",
      "official": "市区別の一覧なし",
      "listed": 1,
      "note": "公式店舗ページで所在地（加古川市平岡町新在家）を確認",
      "sources": [
        {
          "name": "兵庫加古川中央店",
          "href": "https://www.osoujikakumei.jp/hyogo_kakogawa_chuo/"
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
      "name": "明石市",
      "href": "/areas/akashi/"
    },
    {
      "name": "姫路市",
      "href": "/areas/himeji/"
    }
  ],
  "duskinAreaLabel": "兵庫県"
} as const;

export default function Area_kakogawa() {
  return <CityAreaPage {...(PROPS as unknown as Parameters<typeof CityAreaPage>[0])} intro={<><p>加古川市でハウスクリーニングを業者に依頼する際の、大手3社の公式料金と市内の店舗を掲載しています。当サイトの店舗データベースで加古川市内に所在する店舗は6店（おそうじ本舗 4店・ダスキン 1店・おそうじ革命 1店）で、2026年12月1日に各ブランド公式の店舗一覧・店舗ページと照合しています。</p></>} />;
}

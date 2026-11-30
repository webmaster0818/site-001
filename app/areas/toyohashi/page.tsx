// 2026-11-30 20時 kwexp（競合 osouji.support「ハウスクリーニング 豊橋」）: これまでページの無かった豊橋市の市ページ（11/29 20:00・11/30 深夜02時/04時の回の CityAreaPage.tsx と同じ型）。
// 掲載店は 2026年11月30日 に各ブランド公式の店舗ページと市（区）の店舗一覧で照合。料金は同日に各公式で再確認（brandPrices と全一致）。
import CityAreaPage from "../../components/CityAreaPage";
import { withPageSocial } from "../../siteOpenGraph";

const TITLE = "豊橋市のハウスクリーニング業者おすすめ比較｜大手3社の料金・6店舗";
const DESCRIPTION = "豊橋市のハウスクリーニング6店舗を比較。エアコンクリーニングの公式標準料金はおそうじ本舗 14,300円・ダスキン 15,400円・おそうじ革命 9,980円（税込・2026年11月30日確認）。浴室・キッチンの料金と公式の店舗一覧との照合も掲載。";

export const metadata = withPageSocial({
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://cleaning-choices.com/areas/toyohashi/" },
});

const PROPS = {
  "slug": "toyohashi",
  "city": "豊橋市",
  "pref": "愛知県",
  "prefHref": "/areas/aichi/",
  "mode": "house",
  "duskinArea": "A",
  "checked": "2026年11月30日",
  "stores": [
    {
      "name": "おそうじ本舗 豊橋小松店",
      "href": "/provider/honpo-20319/"
    },
    {
      "name": "おそうじ本舗 豊橋新栄店",
      "href": "/provider/honpo-20890/"
    },
    {
      "name": "おそうじ本舗 豊橋下地店",
      "href": "/provider/honpo-21283/"
    },
    {
      "name": "ダスキントリイサービスマスター",
      "href": "/provider/duskin-1582170/"
    },
    {
      "name": "ダスキン あけぼの支店",
      "href": "/provider/duskin-8001068/"
    },
    {
      "name": "ダスキン 豊橋牛川支店",
      "href": "/provider/duskin-8004432/"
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
          "name": "豊橋市の一覧",
          "href": "https://www.osoujihonpo.com/shop/tokai/aichi/23201/"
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
          "name": "豊橋市の一覧",
          "href": "https://www.duskin.jp/store/aichi/toyohashi/"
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
      "name": "浜松市",
      "href": "/areas/hamamatsu/"
    }
  ],
  "duskinAreaLabel": "愛知県"
} as const;

export default function Area_toyohashi() {
  return <CityAreaPage {...(PROPS as unknown as Parameters<typeof CityAreaPage>[0])} intro={<><p>豊橋市でハウスクリーニングを業者に依頼する際の、大手3社の公式料金と市内の店舗を掲載しています。当サイトの店舗データベースで豊橋市内に所在する店舗は6店（おそうじ本舗 3店・ダスキン 3店）で、2026年11月30日に各ブランド公式の店舗一覧・店舗ページと照合しています。</p></>} />;
}

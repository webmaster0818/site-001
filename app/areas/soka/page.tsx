// 2026-11-30 深夜04時 kwexp（競合 osouji.support「ハウスクリーニング 草加」）: これまでページの無かった草加市の市ページ（11/29 20:00・11/30 深夜02時の回の CityAreaPage.tsx と同じ型）。
// 掲載店は 2026年11月30日 に各ブランド公式の店舗ページと市（区）の店舗一覧で照合。料金は同日に各公式で再確認（brandPrices と全一致）。
import CityAreaPage from "../../components/CityAreaPage";
import { withPageSocial } from "../../siteOpenGraph";

const TITLE = "草加市のハウスクリーニング業者おすすめ比較｜大手3社の料金・9店舗";
const DESCRIPTION = "草加市のハウスクリーニング9店舗を比較。エアコンクリーニングの公式標準料金はおそうじ本舗 14,300円・ダスキン 15,400円・おそうじ革命 9,980円（税込・2026年11月30日確認）。浴室・キッチンの料金と公式の店舗一覧との照合も掲載。";

export const metadata = withPageSocial({
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://cleaning-choices.com/areas/soka/" },
});

const PROPS = {
  "slug": "soka",
  "city": "草加市",
  "pref": "埼玉県",
  "prefHref": "/areas/saitama/",
  "mode": "house",
  "duskinArea": "A",
  "checked": "2026年11月30日",
  "stores": [
    {
      "name": "おそうじ本舗 草加稲荷店",
      "href": "/provider/honpo-15555/"
    },
    {
      "name": "おそうじ本舗 草加中央店",
      "href": "/provider/honpo-17582/"
    },
    {
      "name": "おそうじ本舗 草加インター店",
      "href": "/provider/honpo-19380/"
    },
    {
      "name": "おそうじ本舗 草加谷塚店",
      "href": "/provider/honpo-19680/"
    },
    {
      "name": "おそうじ本舗 草加公園店",
      "href": "/provider/honpo-19968/"
    },
    {
      "name": "おそうじ本舗 草加柿木店",
      "href": "/provider/honpo-20374/"
    },
    {
      "name": "ダスキン北谷サービスマスター",
      "href": "/provider/duskin-1333319/"
    },
    {
      "name": "おそうじ革命 埼玉草加青柳店",
      "href": "/provider/kakumei-saitama_sokaaoyagi/"
    },
    {
      "name": "おそうじ革命 草加市氷川町店",
      "href": "/provider/kakumei-sokashi_hikawacho/"
    }
  ],
  "checks": [
    {
      "brand": "おそうじ本舗",
      "official": "7店",
      "listed": 6,
      "note": "6店が一致。公式の草加市一覧にある草加新栄店は、当サイトでは現在掲載しておりません",
      "sources": [
        {
          "name": "草加市の一覧",
          "href": "https://www.osoujihonpo.com/shop/kanto/saitama/11221/"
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
          "name": "草加市の一覧",
          "href": "https://www.duskin.jp/store/saitama/soka/"
        }
      ]
    },
    {
      "brand": "おそうじ革命",
      "official": "市区別の一覧なし",
      "listed": 2,
      "note": "2店とも公式店舗ページで所在地（草加市青柳・氷川町）を確認",
      "sources": [
        {
          "name": "埼玉草加青柳店",
          "href": "https://www.osoujikakumei.jp/saitama_sokaaoyagi/"
        },
        {
          "name": "草加市氷川町店",
          "href": "https://www.osoujikakumei.jp/sokashi_hikawacho/"
        }
      ]
    }
  ],
  "nearby": [
    {
      "name": "埼玉県",
      "href": "/areas/saitama/"
    },
    {
      "name": "越谷市",
      "href": "/areas/koshigaya/"
    },
    {
      "name": "川口市",
      "href": "/areas/kawaguchi/"
    },
    {
      "name": "足立区",
      "href": "/areas/tokyo-adachi/"
    }
  ],
  "duskinAreaLabel": "埼玉県"
} as const;

export default function Area_soka() {
  return <CityAreaPage {...(PROPS as unknown as Parameters<typeof CityAreaPage>[0])} intro={<><p>草加市でハウスクリーニングを業者に依頼する際の、大手3社の公式料金と市内の店舗を掲載しています。当サイトの店舗データベースで草加市内に所在する店舗は9店（おそうじ本舗 6店・ダスキン 1店・おそうじ革命 2店）で、2026年11月30日に各ブランド公式の店舗一覧・店舗ページと照合しています。</p></>} />;
}

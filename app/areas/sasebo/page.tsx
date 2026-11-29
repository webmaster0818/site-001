// 2026-11-30 深夜04時 kwexp（競合 osouji.support「ハウスクリーニング 佐世保」）: これまでページの無かった佐世保市の市ページ（11/29 20:00・11/30 深夜02時の回の CityAreaPage.tsx と同じ型）。
// 掲載店は 2026年11月30日 に各ブランド公式の店舗ページと市（区）の店舗一覧で照合。料金は同日に各公式で再確認（brandPrices と全一致）。
import CityAreaPage from "../../components/CityAreaPage";
import { withPageSocial } from "../../siteOpenGraph";

const TITLE = "佐世保市のハウスクリーニング業者おすすめ比較｜大手3社の料金・4店舗";
const DESCRIPTION = "佐世保市のハウスクリーニング4店舗を比較。エアコンクリーニングの公式標準料金はおそうじ本舗 14,300円・ダスキン 15,400円・おそうじ革命 9,980円（税込・2026年11月30日確認）。浴室・キッチンの料金と公式の店舗一覧との照合も掲載。";

export const metadata = withPageSocial({
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://cleaning-choices.com/areas/sasebo/" },
});

const PROPS = {
  "slug": "sasebo",
  "city": "佐世保市",
  "pref": "長崎県",
  "prefHref": "/areas/nagasaki/",
  "mode": "house",
  "duskinArea": "B",
  "checked": "2026年11月30日",
  "stores": [
    {
      "name": "おそうじ本舗 佐世保相浦店",
      "href": "/provider/honpo-17693/"
    },
    {
      "name": "おそうじ本舗 佐世保北店",
      "href": "/provider/honpo-21464/"
    },
    {
      "name": "おそうじ本舗 佐世保駅前店",
      "href": "/provider/honpo-21468/"
    },
    {
      "name": "ダスキン 大塔支店",
      "href": "/provider/duskin-8002656/"
    }
  ],
  "checks": [
    {
      "brand": "おそうじ本舗",
      "official": "2店",
      "listed": 3,
      "note": "2店が一致。当サイト掲載の佐世保駅前店は、公式の佐世保市一覧（2店）には表示されていませんが、公式店舗ページは表示され、活動拠点は佐世保市栄町と記載されています",
      "sources": [
        {
          "name": "佐世保市の一覧",
          "href": "https://www.osoujihonpo.com/shop/kyushu/nagasaki/42202/"
        },
        {
          "name": "佐世保駅前店",
          "href": "https://www.osoujihonpo.com/shop/detail/21468/"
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
          "name": "佐世保市の一覧",
          "href": "https://www.duskin.jp/store/nagasaki/sasebo/"
        }
      ]
    }
  ],
  "nearby": [
    {
      "name": "長崎県",
      "href": "/areas/nagasaki/"
    }
  ],
  "duskinAreaLabel": "長崎県"
} as const;

export default function Area_sasebo() {
  return <CityAreaPage {...(PROPS as unknown as Parameters<typeof CityAreaPage>[0])} intro={<><p>佐世保市でハウスクリーニングを業者に依頼する際の、大手3社の公式料金と市内の店舗を掲載しています。当サイトの店舗データベースで佐世保市内に所在する店舗は4店（おそうじ本舗 3店・ダスキン 1店）で、2026年11月30日に各ブランド公式の店舗一覧・店舗ページと照合しています。</p></>} />;
}

// 2026-12-01 深夜04時 kwexp（競合 osouji.support「ハウスクリーニング 調布」）: これまでページの無かった調布市の市ページ（11/29 20:00〜11/30 の各回の CityAreaPage.tsx と同じ型）。
// 掲載店は 2026年12月1日 に各ブランド公式の店舗ページと市の店舗一覧で照合（全店 200・一覧と全一致）。料金は同日に各公式で再確認（brandPrices と全一致）。
import CityAreaPage from "../../components/CityAreaPage";
import { withPageSocial } from "../../siteOpenGraph";

const TITLE = "調布市のハウスクリーニング業者おすすめ比較｜大手3社の料金・8店舗";
const DESCRIPTION = "調布市のハウスクリーニング8店舗を比較。エアコンクリーニングの公式標準料金はおそうじ本舗 14,300円・ダスキン 15,400円・おそうじ革命 9,980円（税込・2026年12月1日確認）。浴室・キッチンの料金と公式の店舗一覧との照合も掲載。";

export const metadata = withPageSocial({
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://cleaning-choices.com/areas/chofu/" },
});

const PROPS = {
  "slug": "chofu",
  "city": "調布市",
  "pref": "東京都",
  "prefHref": "/areas/tokyo/",
  "mode": "house",
  "duskinArea": "S",
  "checked": "2026年12月1日",
  "stores": [
    {
      "name": "おそうじ本舗 調布駅前店",
      "href": "/provider/honpo-17741/"
    },
    {
      "name": "おそうじ本舗 調布仙川店",
      "href": "/provider/honpo-20859/"
    },
    {
      "name": "おそうじ本舗 調布インター店",
      "href": "/provider/honpo-21228/"
    },
    {
      "name": "おそうじ本舗 調布国領店",
      "href": "/provider/honpo-21241/"
    },
    {
      "name": "ダスキン調布南口サービスマスター",
      "href": "/provider/duskin-1405693/"
    },
    {
      "name": "ダスキン調布ケ丘サービスマスター",
      "href": "/provider/duskin-1408740/"
    },
    {
      "name": "ダスキン深大寺サービスマスター",
      "href": "/provider/duskin-1409744/"
    },
    {
      "name": "おそうじ革命 調布多摩川店",
      "href": "/provider/kakumei-chofu_tamagawa/"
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
          "name": "調布市の一覧",
          "href": "https://www.osoujihonpo.com/shop/kanto/tokyo/13208/"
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
          "name": "調布市の一覧",
          "href": "https://www.duskin.jp/store/tokyo/chofu/"
        }
      ]
    },
    {
      "brand": "おそうじ革命",
      "official": "市区別の一覧なし",
      "listed": 1,
      "note": "公式店舗ページで所在地（調布市多摩川）を確認",
      "sources": [
        {
          "name": "調布多摩川店",
          "href": "https://www.osoujikakumei.jp/chofu_tamagawa/"
        }
      ]
    }
  ],
  "nearby": [
    {
      "name": "東京都",
      "href": "/areas/tokyo/"
    },
    {
      "name": "世田谷区",
      "href": "/areas/tokyo-setagaya/"
    },
    {
      "name": "八王子市",
      "href": "/areas/hachioji/"
    },
    {
      "name": "町田市",
      "href": "/areas/machida/"
    }
  ],
  "duskinAreaLabel": "東京都"
} as const;

export default function Area_chofu() {
  return <CityAreaPage {...(PROPS as unknown as Parameters<typeof CityAreaPage>[0])} intro={<><p>調布市でハウスクリーニングを業者に依頼する際の、大手3社の公式料金と市内の店舗を掲載しています。当サイトの店舗データベースで調布市内に所在する店舗は8店（おそうじ本舗 4店・ダスキン 3店・おそうじ革命 1店）で、2026年12月1日に各ブランド公式の店舗一覧・店舗ページと照合しています。</p></>} />;
}

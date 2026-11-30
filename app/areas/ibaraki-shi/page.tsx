// 2026-12-01 深夜04時 kwexp（競合 osouji.support「ハウスクリーニング 茨木」）: これまでページの無かった茨木市の市ページ（11/29 20:00〜11/30 の各回の CityAreaPage.tsx と同じ型）。
// 掲載店は 2026年12月1日 に各ブランド公式の店舗ページと市の店舗一覧で照合（全店 200・本舗/ダスキンは一覧と全一致。革命の公式大阪府一覧にある茨木駅前店は当サイト未掲載）。料金は同日に各公式で再確認（brandPrices と全一致）。
import CityAreaPage from "../../components/CityAreaPage";
import { withPageSocial } from "../../siteOpenGraph";

const TITLE = "茨木市のハウスクリーニング業者おすすめ比較｜大手3社の料金・11店舗";
const DESCRIPTION = "茨木市のハウスクリーニング11店舗を比較。エアコンクリーニングの公式標準料金はおそうじ本舗 14,300円・ダスキン 15,400円・おそうじ革命 9,980円（税込・2026年12月1日確認）。浴室・キッチンの料金と公式の店舗一覧との照合も掲載。";

export const metadata = withPageSocial({
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://cleaning-choices.com/areas/ibaraki-shi/" },
});

const PROPS = {
  "slug": "ibaraki-shi",
  "city": "茨木市",
  "pref": "大阪府",
  "prefHref": "/areas/osaka/",
  "mode": "house",
  "duskinArea": "A",
  "checked": "2026年12月1日",
  "stores": [
    {
      "name": "おそうじ本舗 茨木市駅前店",
      "href": "/provider/honpo-12251/"
    },
    {
      "name": "おそうじ本舗 茨木彩都店",
      "href": "/provider/honpo-19270/"
    },
    {
      "name": "おそうじ本舗 茨木阪大病院前店",
      "href": "/provider/honpo-21361/"
    },
    {
      "name": "おそうじ本舗 茨木春日店",
      "href": "/provider/honpo-21506/"
    },
    {
      "name": "ダスキンオアシス サービスマスター",
      "href": "/provider/duskin-1634103/"
    },
    {
      "name": "ダスキン沢良宜サービスマスター",
      "href": "/provider/duskin-1635024/"
    },
    {
      "name": "ダスキン茨木東サービスマスター",
      "href": "/provider/duskin-1635052/"
    },
    {
      "name": "ダスキンマーガレットサービスマスター",
      "href": "/provider/duskin-1636751/"
    },
    {
      "name": "ダスキン淀川サービスマスター",
      "href": "/provider/duskin-1636806/"
    },
    {
      "name": "ダスキン横江サービスマスター",
      "href": "/provider/duskin-1637466/"
    },
    {
      "name": "おそうじ革命 茨木彩都店",
      "href": "/provider/kakumei-ibaraki_saito/"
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
          "name": "茨木市の一覧",
          "href": "https://www.osoujihonpo.com/shop/kinki/osaka/27211/"
        }
      ]
    },
    {
      "brand": "ダスキン",
      "official": "6店",
      "listed": 6,
      "note": "6店とも一致",
      "sources": [
        {
          "name": "茨木市の一覧",
          "href": "https://www.duskin.jp/store/osaka/ibaraki/"
        }
      ]
    },
    {
      "brand": "おそうじ革命",
      "official": "2店（大阪府の店舗一覧）",
      "listed": 1,
      "note": "掲載中の茨木彩都店は公式店舗ページで所在地（茨木市粟生岩阪）を確認。公式の大阪府の店舗一覧にある茨木駅前店（茨木市西駅前町）は、当サイトでは現在掲載しておりません",
      "sources": [
        {
          "name": "大阪府の一覧",
          "href": "https://www.osoujikakumei.jp/osaka/"
        },
        {
          "name": "茨木彩都店",
          "href": "https://www.osoujikakumei.jp/ibaraki_saito/"
        }
      ]
    }
  ],
  "nearby": [
    {
      "name": "大阪府",
      "href": "/areas/osaka/"
    },
    {
      "name": "高槻市",
      "href": "/areas/takatsuki/"
    },
    {
      "name": "吹田市",
      "href": "/areas/suita/"
    },
    {
      "name": "豊中市",
      "href": "/areas/toyonaka/"
    }
  ],
  "duskinAreaLabel": "大阪府"
} as const;

export default function Area_ibaraki_shi() {
  return <CityAreaPage {...(PROPS as unknown as Parameters<typeof CityAreaPage>[0])} intro={<><p>茨木市でハウスクリーニングを業者に依頼する際の、大手3社の公式料金と市内の店舗を掲載しています。当サイトの店舗データベースで茨木市内に所在する店舗は11店（おそうじ本舗 4店・ダスキン 6店・おそうじ革命 1店）で、2026年12月1日に各ブランド公式の店舗一覧・店舗ページと照合しています。</p></>} />;
}

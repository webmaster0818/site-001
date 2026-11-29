// 2026-11-29 20:00 kwexp（競合 osouji.support「ハウスクリーニング 旭川」）: これまでページの無かった旭川市の市ページ。
// 掲載店は 2026年11月29日 に各ブランド公式の店舗ページ（全店 200）と市（区）の店舗一覧で照合。料金は同日に各公式で再確認（brandPrices と全一致）。
import CityAreaPage from "../../components/CityAreaPage";
import { withPageSocial } from "../../siteOpenGraph";

const TITLE = "旭川市のハウスクリーニング業者おすすめ比較｜大手3社の料金・12店舗";
const DESCRIPTION = "旭川市のハウスクリーニング12店舗を比較。エアコンクリーニングの公式標準料金はおそうじ本舗 14,300円・ダスキン 15,400円・おそうじ革命 9,980円（税込・2026年11月29日確認）。浴室・キッチンの料金と公式の店舗一覧との照合も掲載。";

export const metadata = withPageSocial({
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://cleaning-choices.com/areas/asahikawa/" },
});

const PROPS = {
  "slug": "asahikawa",
  "city": "旭川市",
  "pref": "北海道",
  "prefHref": "/areas/hokkaido/",
  "mode": "house",
  "duskinArea": "B",
  "checked": "2026年11月29日",
  "stores": [
    {
      "name": "おそうじ本舗 旭川永山店",
      "href": "/provider/honpo-13541/"
    },
    {
      "name": "おそうじ本舗 旭川宮下通店",
      "href": "/provider/honpo-20046/"
    },
    {
      "name": "おそうじ本舗 旭川東光店",
      "href": "/provider/honpo-21153/"
    },
    {
      "name": "おそうじ本舗 旭川忠和店",
      "href": "/provider/honpo-21313/"
    },
    {
      "name": "ダスキンサービスマスターエイチ・アール",
      "href": "/provider/duskin-1101063/"
    },
    {
      "name": "ダスキン西栄サービスマスター",
      "href": "/provider/duskin-1101629/"
    },
    {
      "name": "ダスキン豊岡動物園通りサービスマスター",
      "href": "/provider/duskin-1102728/"
    },
    {
      "name": "ダスキン近文サービスマスター",
      "href": "/provider/duskin-1102934/"
    },
    {
      "name": "ダスキン旭川サービスマスター",
      "href": "/provider/duskin-1103516/"
    },
    {
      "name": "ダスキン 東たかす支店",
      "href": "/provider/duskin-8002262/"
    },
    {
      "name": "ダスキン 大町支店",
      "href": "/provider/duskin-8003038/"
    },
    {
      "name": "ダスキン 永山支店",
      "href": "/provider/duskin-8004737/"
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
          "name": "旭川市の一覧",
          "href": "https://www.osoujihonpo.com/shop/hokkaido/hokkaido/1204/"
        }
      ]
    },
    {
      "brand": "ダスキン",
      "official": "8店",
      "listed": 8,
      "note": "8店とも一致",
      "sources": [
        {
          "name": "旭川市の一覧",
          "href": "https://www.duskin.jp/store/hokkaido/asahikawa/"
        }
      ]
    }
  ],
  "nearby": [
    {
      "name": "北海道",
      "href": "/areas/hokkaido/"
    },
    {
      "name": "札幌市",
      "href": "/areas/sapporo/"
    },
    {
      "name": "函館市",
      "href": "/areas/hakodate/"
    }
  ],
  "duskinAreaLabel": "北海道"
} as const;

export default function Area_asahikawa() {
  return <CityAreaPage {...(PROPS as unknown as Parameters<typeof CityAreaPage>[0])} intro={<><p>旭川市でハウスクリーニングを業者に依頼する際の、大手3社の公式料金と市内の店舗を掲載しています。当サイトの店舗データベースで旭川市内に所在する店舗は12店（おそうじ本舗 4店・ダスキン 8店）で、2026年11月29日に各ブランド公式の店舗一覧・店舗ページと照合しています。</p></>} />;
}

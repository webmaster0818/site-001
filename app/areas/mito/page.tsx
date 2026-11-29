// 2026-11-30 深夜04時 kwexp（競合 osouji.support「ハウスクリーニング 水戸」）: これまでページの無かった水戸市の市ページ（11/29 20:00・11/30 深夜02時の回の CityAreaPage.tsx と同じ型）。
// 掲載店は 2026年11月30日 に各ブランド公式の店舗ページと市（区）の店舗一覧で照合。料金は同日に各公式で再確認（brandPrices と全一致）。
import CityAreaPage from "../../components/CityAreaPage";
import { withPageSocial } from "../../siteOpenGraph";

const TITLE = "水戸市のハウスクリーニング業者おすすめ比較｜大手3社の料金・14店舗";
const DESCRIPTION = "水戸市のハウスクリーニング14店舗を比較。エアコンクリーニングの公式標準料金はおそうじ本舗 14,300円・ダスキン 15,400円・おそうじ革命 9,980円（税込・2026年11月30日確認）。浴室・キッチンの料金と公式の店舗一覧との照合も掲載。";

export const metadata = withPageSocial({
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://cleaning-choices.com/areas/mito/" },
});

const PROPS = {
  "slug": "mito",
  "city": "水戸市",
  "pref": "茨城県",
  "prefHref": "/areas/ibaraki/",
  "mode": "house",
  "duskinArea": "A",
  "checked": "2026年11月30日",
  "stores": [
    {
      "name": "おそうじ本舗 水戸赤塚店",
      "href": "/provider/honpo-12315/"
    },
    {
      "name": "おそうじ本舗 中央水戸店",
      "href": "/provider/honpo-12773/"
    },
    {
      "name": "おそうじ本舗 水戸千波店",
      "href": "/provider/honpo-18068/"
    },
    {
      "name": "ダスキンICSサービスマスター",
      "href": "/provider/duskin-1300374/"
    },
    {
      "name": "ダスキンクリアトップ サービスマスター",
      "href": "/provider/duskin-1300685/"
    },
    {
      "name": "ダスキン赤塚サービスマスター",
      "href": "/provider/duskin-1300724/"
    },
    {
      "name": "ダスキンサービスマスター米沢町桜通り店",
      "href": "/provider/duskin-1300918/"
    },
    {
      "name": "ダスキンヤマダ サービスマスター",
      "href": "/provider/duskin-1301023/"
    },
    {
      "name": "ダスキンエコー石川町サービスマスター",
      "href": "/provider/duskin-1301095/"
    },
    {
      "name": "ダスキン加倉井サービスマスター",
      "href": "/provider/duskin-1301378/"
    },
    {
      "name": "ダスキン 河和田支店",
      "href": "/provider/duskin-8000620/"
    },
    {
      "name": "おそうじ革命 茨城水戸堀町店",
      "href": "/provider/kakumei-ibaraki_mito_horicho/"
    },
    {
      "name": "おそうじ革命 茨城水戸駅南店",
      "href": "/provider/kakumei-ibaraki_mitoekinan/"
    },
    {
      "name": "おそうじ革命 水戸千波店",
      "href": "/provider/kakumei-mito_semba/"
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
          "name": "水戸市の一覧",
          "href": "https://www.osoujihonpo.com/shop/kanto/ibaraki/8201/"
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
          "name": "水戸市の一覧",
          "href": "https://www.duskin.jp/store/ibaraki/mito/"
        }
      ]
    },
    {
      "brand": "おそうじ革命",
      "official": "市区別の一覧なし",
      "listed": 3,
      "note": "3店とも公式店舗ページで所在地（水戸市堀町・千波町・元吉田町）を確認",
      "sources": [
        {
          "name": "茨城水戸堀町店",
          "href": "https://www.osoujikakumei.jp/ibaraki_mito_horicho/"
        },
        {
          "name": "水戸千波店",
          "href": "https://www.osoujikakumei.jp/mito_semba/"
        },
        {
          "name": "茨城水戸駅南店",
          "href": "https://www.osoujikakumei.jp/ibaraki_mitoekinan/"
        }
      ]
    }
  ],
  "nearby": [
    {
      "name": "茨城県",
      "href": "/areas/ibaraki/"
    },
    {
      "name": "つくば市",
      "href": "/areas/tsukuba/"
    }
  ],
  "duskinAreaLabel": "茨城県"
} as const;

export default function Area_mito() {
  return <CityAreaPage {...(PROPS as unknown as Parameters<typeof CityAreaPage>[0])} intro={<><p>水戸市でハウスクリーニングを業者に依頼する際の、大手3社の公式料金と市内の店舗を掲載しています。当サイトの店舗データベースで水戸市内に所在する店舗は14店（おそうじ本舗 3店・ダスキン 8店・おそうじ革命 3店）で、2026年11月30日に各ブランド公式の店舗一覧・店舗ページと照合しています。</p></>} />;
}

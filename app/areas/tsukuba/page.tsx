// 2026-11-30 深夜04時 kwexp（競合 osouji.support「ハウスクリーニング つくば」）: これまでページの無かったつくば市の市ページ（11/29 20:00・11/30 深夜02時の回の CityAreaPage.tsx と同じ型）。
// 掲載店は 2026年11月30日 に各ブランド公式の店舗ページと市（区）の店舗一覧で照合。料金は同日に各公式で再確認（brandPrices と全一致）。
import CityAreaPage from "../../components/CityAreaPage";
import { withPageSocial } from "../../siteOpenGraph";

const TITLE = "つくば市のハウスクリーニング業者おすすめ比較｜大手3社の料金・8店舗";
const DESCRIPTION = "つくば市のハウスクリーニング8店舗を比較。エアコンクリーニングの公式標準料金はおそうじ本舗 14,300円・ダスキン 15,400円・おそうじ革命 9,980円（税込・2026年11月30日確認）。浴室・キッチンの料金と公式の店舗一覧との照合も掲載。";

export const metadata = withPageSocial({
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://cleaning-choices.com/areas/tsukuba/" },
});

const PROPS = {
  "slug": "tsukuba",
  "city": "つくば市",
  "pref": "茨城県",
  "prefHref": "/areas/ibaraki/",
  "mode": "house",
  "duskinArea": "A",
  "checked": "2026年11月30日",
  "stores": [
    {
      "name": "おそうじ本舗 つくば大穂店",
      "href": "/provider/honpo-14636/"
    },
    {
      "name": "おそうじ本舗 つくば寺具店",
      "href": "/provider/honpo-19846/"
    },
    {
      "name": "おそうじ本舗 つくば研究学園店",
      "href": "/provider/honpo-19928/"
    },
    {
      "name": "おそうじ本舗 つくば二の宮店",
      "href": "/provider/honpo-21421/"
    },
    {
      "name": "ダスキン天久保サービスマスター",
      "href": "/provider/duskin-1301356/"
    },
    {
      "name": "ダスキン つくば南支店",
      "href": "/provider/duskin-8000953/"
    },
    {
      "name": "おそうじ革命 茨城つくば二の宮店",
      "href": "/provider/kakumei-ibaraki_tsukubaninomiya/"
    },
    {
      "name": "おそうじ革命 茨城つくば竹園店",
      "href": "/provider/kakumei-ibaraki_tsukubatakezono/"
    }
  ],
  "checks": [
    {
      "brand": "おそうじ本舗",
      "official": "4店",
      "listed": 5,
      "note": "4店が一致。当サイト掲載のつくば谷田部インター店は公式店舗ページが表示されず、公式のつくば市の一覧にもないため、上の店名には含めておりません",
      "sources": [
        {
          "name": "つくば市の一覧",
          "href": "https://www.osoujihonpo.com/shop/kanto/ibaraki/8220/"
        }
      ]
    },
    {
      "brand": "ダスキン",
      "official": "3店",
      "listed": 2,
      "note": "2店が一致。公式のつくば市一覧にあるダスキンデータム学園店サービスマスターは、当サイトでは現在掲載しておりません",
      "sources": [
        {
          "name": "つくば市の一覧",
          "href": "https://www.duskin.jp/store/ibaraki/tsukuba/"
        }
      ]
    },
    {
      "brand": "おそうじ革命",
      "official": "市区別の一覧なし",
      "listed": 2,
      "note": "2店とも公式店舗ページで所在地（つくば市二の宮・竹園）を確認",
      "sources": [
        {
          "name": "茨城つくば二の宮店",
          "href": "https://www.osoujikakumei.jp/ibaraki_tsukubaninomiya/"
        },
        {
          "name": "茨城つくば竹園店",
          "href": "https://www.osoujikakumei.jp/ibaraki_tsukubatakezono/"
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
      "name": "水戸市",
      "href": "/areas/mito/"
    },
    {
      "name": "柏市",
      "href": "/areas/kashiwa/"
    }
  ],
  "duskinAreaLabel": "茨城県",
  "storesNote": "（おそうじ本舗 つくば谷田部インター店は公式の店舗ページが表示されず、公式のつくば市の店舗一覧にもないため、ここには掲載しておりません・2026年11月30日確認）"
} as const;

export default function Area_tsukuba() {
  return <CityAreaPage {...(PROPS as unknown as Parameters<typeof CityAreaPage>[0])} intro={<><p>つくば市でハウスクリーニングを業者に依頼する際の、大手3社の公式料金と市内の店舗を掲載しています。当サイトの店舗データベースでつくば市内に所在する店舗は8店（おそうじ本舗 4店・ダスキン 2店・おそうじ革命 2店）で、2026年11月30日に各ブランド公式の店舗一覧・店舗ページと照合しています。</p></>} />;
}

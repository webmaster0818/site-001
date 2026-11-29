// 2026-11-30 深夜04時 kwexp（競合 osouji.support「ハウスクリーニング 下関」）: これまでページの無かった下関市の市ページ（11/29 20:00・11/30 深夜02時の回の CityAreaPage.tsx と同じ型）。
// 掲載店は 2026年11月30日 に各ブランド公式の店舗ページと市（区）の店舗一覧で照合。料金は同日に各公式で再確認（brandPrices と全一致）。
import CityAreaPage from "../../components/CityAreaPage";
import { withPageSocial } from "../../siteOpenGraph";

const TITLE = "下関市のハウスクリーニング業者おすすめ比較｜大手3社の料金・6店舗";
const DESCRIPTION = "下関市のハウスクリーニング6店舗を比較。エアコンクリーニングの公式標準料金はおそうじ本舗 14,300円・ダスキン 15,400円・おそうじ革命 9,980円（税込・2026年11月30日確認）。浴室・キッチンの料金と公式の店舗一覧との照合も掲載。";

export const metadata = withPageSocial({
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://cleaning-choices.com/areas/shimonoseki/" },
});

const PROPS = {
  "slug": "shimonoseki",
  "city": "下関市",
  "pref": "山口県",
  "prefHref": "/areas/yamaguchi/",
  "mode": "house",
  "duskinArea": "B",
  "checked": "2026年11月30日",
  "stores": [
    {
      "name": "おそうじ本舗 下関長府店",
      "href": "/provider/honpo-20825/"
    },
    {
      "name": "おそうじ本舗 下関綾羅木店",
      "href": "/provider/honpo-21183/"
    },
    {
      "name": "おそうじ本舗 下関インター店",
      "href": "/provider/honpo-21369/"
    },
    {
      "name": "ダスキン長門サービスマスター",
      "href": "/provider/duskin-1740546/"
    },
    {
      "name": "ダスキン下関サービスマスター",
      "href": "/provider/duskin-1741045/"
    },
    {
      "name": "ダスキン 幡生支店",
      "href": "/provider/duskin-8001224/"
    }
  ],
  "checks": [
    {
      "brand": "おそうじ本舗",
      "official": "3店",
      "listed": 4,
      "note": "3店が一致。当サイト掲載の新下関店は公式店舗ページが表示されず、公式の下関市の一覧にもないため、上の店名には含めておりません",
      "sources": [
        {
          "name": "下関市の一覧",
          "href": "https://www.osoujihonpo.com/shop/chugoku/yamaguchi/35201/"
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
          "name": "下関市の一覧",
          "href": "https://www.duskin.jp/store/yamaguchi/shimonoseki/"
        }
      ]
    }
  ],
  "nearby": [
    {
      "name": "山口県",
      "href": "/areas/yamaguchi/"
    },
    {
      "name": "北九州市門司区",
      "href": "/areas/kitakyushu-moji/"
    },
    {
      "name": "北九州市小倉北区",
      "href": "/areas/kitakyushu-kokurakita/"
    }
  ],
  "duskinAreaLabel": "山口県",
  "storesNote": "（おそうじ本舗 新下関店は公式の店舗ページが表示されず、公式の下関市の店舗一覧にもないため、ここには掲載しておりません・2026年11月30日確認）"
} as const;

export default function Area_shimonoseki() {
  return <CityAreaPage {...(PROPS as unknown as Parameters<typeof CityAreaPage>[0])} intro={<><p>下関市でハウスクリーニングを業者に依頼する際の、大手3社の公式料金と市内の店舗を掲載しています。当サイトの店舗データベースで下関市内に所在する店舗は6店（おそうじ本舗 3店・ダスキン 3店）で、2026年11月30日に各ブランド公式の店舗一覧・店舗ページと照合しています。</p></>} />;
}

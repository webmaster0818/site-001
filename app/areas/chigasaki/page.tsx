// 2026-11-29 20:00 kwexp（競合 osouji.support「ハウスクリーニング 茅ヶ崎」）: これまでページの無かった茅ヶ崎市の市ページ。
// 掲載店は 2026年11月29日 に各ブランド公式の店舗ページ（全店 200）と市（区）の店舗一覧で照合。料金は同日に各公式で再確認（brandPrices と全一致）。
import CityAreaPage from "../../components/CityAreaPage";
import { withPageSocial } from "../../siteOpenGraph";

const TITLE = "茅ヶ崎市のハウスクリーニング業者おすすめ比較｜大手3社の料金・5店舗";
const DESCRIPTION = "茅ヶ崎市のハウスクリーニング5店舗を比較。エアコンクリーニングの公式標準料金はおそうじ本舗 14,300円・ダスキン 15,400円・おそうじ革命 9,980円（税込・2026年11月29日確認）。浴室・キッチンの料金と公式の店舗一覧との照合も掲載。";

export const metadata = withPageSocial({
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://cleaning-choices.com/areas/chigasaki/" },
});

const PROPS = {
  "slug": "chigasaki",
  "city": "茅ヶ崎市",
  "pref": "神奈川県",
  "prefHref": "/areas/kanagawa/",
  "mode": "house",
  "duskinArea": "S",
  "checked": "2026年11月29日",
  "stores": [
    {
      "name": "おそうじ本舗 茅ヶ崎東海岸店",
      "href": "/provider/honpo-13902/"
    },
    {
      "name": "ダスキン茅ヶ崎堤サービスマスター",
      "href": "/provider/duskin-1351884/"
    },
    {
      "name": "ダスキン 萩園支店",
      "href": "/provider/duskin-8005319/"
    },
    {
      "name": "おそうじ革命 茅ヶ崎駅前店",
      "href": "/provider/kakumei-chigasakiekimae/"
    },
    {
      "name": "おそうじ革命 茅ヶ崎浜見平店",
      "href": "/provider/kakumei-seijogakuenmae/"
    }
  ],
  "checks": [
    {
      "brand": "おそうじ本舗",
      "official": "1店",
      "listed": 1,
      "note": "一致",
      "sources": [
        {
          "name": "茅ヶ崎市の一覧",
          "href": "https://www.osoujihonpo.com/shop/kanto/kanagawa/14207/"
        }
      ]
    },
    {
      "brand": "ダスキン",
      "official": "2店",
      "listed": 2,
      "note": "2店とも一致",
      "sources": [
        {
          "name": "茅ヶ崎市の一覧",
          "href": "https://www.duskin.jp/store/kanagawa/chigasaki/"
        }
      ]
    },
    {
      "brand": "おそうじ革命",
      "official": "市区別の一覧なし",
      "listed": 2,
      "note": "2店とも公式店舗ページで所在地（茅ヶ崎市新栄町・松尾）を確認",
      "sources": [
        {
          "name": "茅ヶ崎駅前店",
          "href": "https://www.osoujikakumei.jp/chigasakiekimae/"
        },
        {
          "name": "茅ヶ崎浜見平店",
          "href": "https://www.osoujikakumei.jp/seijogakuenmae/"
        }
      ]
    }
  ],
  "nearby": [
    {
      "name": "神奈川県",
      "href": "/areas/kanagawa/"
    },
    {
      "name": "藤沢市",
      "href": "/areas/fujisawa/"
    },
    {
      "name": "横須賀市",
      "href": "/areas/yokosuka/"
    },
    {
      "name": "横浜市",
      "href": "/areas/yokohama/"
    }
  ]
} as const;

export default function Area_chigasaki() {
  return <CityAreaPage {...(PROPS as unknown as Parameters<typeof CityAreaPage>[0])} intro={<><p>茅ヶ崎市でハウスクリーニングを業者に依頼する際の、大手3社の公式料金と市内の店舗を掲載しています。当サイトの店舗データベースで茅ヶ崎市内に所在する店舗は5店（おそうじ本舗 1店・ダスキン 2店・おそうじ革命 2店）で、2026年11月29日に各ブランド公式の店舗一覧・店舗ページと照合しています。</p></>} />;
}

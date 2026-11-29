// 2026-11-29 20:00 kwexp（競合 osouji.support「ハウスクリーニング 函館」）: これまでページの無かった函館市の市ページ。
// 掲載店は 2026年11月29日 に各ブランド公式の店舗ページ（全店 200）と市（区）の店舗一覧で照合。料金は同日に各公式で再確認（brandPrices と全一致）。
import CityAreaPage from "../../components/CityAreaPage";
import { withPageSocial } from "../../siteOpenGraph";

const TITLE = "函館市のハウスクリーニング業者おすすめ比較｜大手3社の料金・6店舗";
const DESCRIPTION = "函館市のハウスクリーニング6店舗を比較。エアコンクリーニングの公式標準料金はおそうじ本舗 14,300円・ダスキン 15,400円・おそうじ革命 9,980円（税込・2026年11月29日確認）。浴室・キッチンの料金と公式の店舗一覧との照合も掲載。";

export const metadata = withPageSocial({
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://cleaning-choices.com/areas/hakodate/" },
});

const PROPS = {
  "slug": "hakodate",
  "city": "函館市",
  "pref": "北海道",
  "prefHref": "/areas/hokkaido/",
  "mode": "house",
  "duskinArea": "B",
  "checked": "2026年11月29日",
  "stores": [
    {
      "name": "おそうじ本舗 函館五稜郭店",
      "href": "/provider/honpo-16545/"
    },
    {
      "name": "おそうじ本舗 函館昭和店",
      "href": "/provider/honpo-17443/"
    },
    {
      "name": "ダスキン北任サービスマスター",
      "href": "/provider/duskin-1101435/"
    },
    {
      "name": "ダスキン函昌サービスマスター",
      "href": "/provider/duskin-1103605/"
    },
    {
      "name": "ダスキン 西桔梗支店",
      "href": "/provider/duskin-8000042/"
    },
    {
      "name": "ダスキン 五稜郭支店",
      "href": "/provider/duskin-8003399/"
    }
  ],
  "checks": [
    {
      "brand": "おそうじ本舗",
      "official": "2店",
      "listed": 2,
      "note": "2店とも一致",
      "sources": [
        {
          "name": "函館市の一覧",
          "href": "https://www.osoujihonpo.com/shop/hokkaido/hokkaido/1202/"
        }
      ]
    },
    {
      "brand": "ダスキン",
      "official": "4店",
      "listed": 4,
      "note": "4店とも一致",
      "sources": [
        {
          "name": "函館市の一覧",
          "href": "https://www.duskin.jp/store/hokkaido/hakodate/"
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
      "name": "旭川市",
      "href": "/areas/asahikawa/"
    }
  ],
  "duskinAreaLabel": "北海道"
} as const;

export default function Area_hakodate() {
  return <CityAreaPage {...(PROPS as unknown as Parameters<typeof CityAreaPage>[0])} intro={<><p>函館市でハウスクリーニングを業者に依頼する際の、大手3社の公式料金と市内の店舗を掲載しています。当サイトの店舗データベースで函館市内に所在する店舗は6店（おそうじ本舗 2店・ダスキン 4店）で、2026年11月29日に各ブランド公式の店舗一覧・店舗ページと照合しています。</p></>} />;
}

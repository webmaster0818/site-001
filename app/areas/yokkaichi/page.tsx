// 2026-11-30 20時 kwexp（競合 osouji.support「ハウスクリーニング 四日市」）: これまでページの無かった四日市市の市ページ（11/29 20:00・11/30 深夜02時/04時の回の CityAreaPage.tsx と同じ型）。
// 掲載店は 2026年11月30日 に各ブランド公式の店舗ページと市（区）の店舗一覧で照合。料金は同日に各公式で再確認（brandPrices と全一致）。
import CityAreaPage from "../../components/CityAreaPage";
import { withPageSocial } from "../../siteOpenGraph";

const TITLE = "四日市市のハウスクリーニング業者おすすめ比較｜大手3社の料金・9店舗";
const DESCRIPTION = "四日市市のハウスクリーニング9店舗を比較。エアコンクリーニングの公式標準料金はおそうじ本舗 14,300円・ダスキン 15,400円・おそうじ革命 9,980円（税込・2026年11月30日確認）。浴室・キッチンの料金と公式の店舗一覧との照合も掲載。";

export const metadata = withPageSocial({
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://cleaning-choices.com/areas/yokkaichi/" },
});

const PROPS = {
  "slug": "yokkaichi",
  "city": "四日市市",
  "pref": "三重県",
  "prefHref": "/areas/mie/",
  "mode": "house",
  "duskinArea": "A",
  "checked": "2026年11月30日",
  "stores": [
    {
      "name": "おそうじ本舗 四日市中央店",
      "href": "/provider/honpo-15335/"
    },
    {
      "name": "おそうじ本舗 四日市駅前店",
      "href": "/provider/honpo-17352/"
    },
    {
      "name": "おそうじ本舗 四日市富田店",
      "href": "/provider/honpo-19312/"
    },
    {
      "name": "おそうじ本舗 四日市波木店",
      "href": "/provider/honpo-20652/"
    },
    {
      "name": "おそうじ本舗 伊勢川島店",
      "href": "/provider/honpo-20834/"
    },
    {
      "name": "ダスキン四日市 サービスマスター事業部",
      "href": "/provider/duskin-1590642/"
    },
    {
      "name": "ダスキン清進舎サービスマスター",
      "href": "/provider/duskin-1591052/"
    },
    {
      "name": "ダスキン ときわ支店",
      "href": "/provider/duskin-8002228/"
    },
    {
      "name": "おそうじ革命 三重四日市店",
      "href": "/provider/kakumei-mie_yokkaichi/"
    }
  ],
  "checks": [
    {
      "brand": "おそうじ本舗",
      "official": "5店",
      "listed": 5,
      "note": "5店とも一致",
      "sources": [
        {
          "name": "四日市市の一覧",
          "href": "https://www.osoujihonpo.com/shop/tokai/mie/24202/"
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
          "name": "四日市市の一覧",
          "href": "https://www.duskin.jp/store/mie/yokkaichi/"
        }
      ]
    },
    {
      "brand": "おそうじ革命",
      "official": "市区別の一覧なし",
      "listed": 1,
      "note": "公式店舗ページで所在地（四日市市諏訪栄町）を確認",
      "sources": [
        {
          "name": "三重四日市店",
          "href": "https://www.osoujikakumei.jp/mie_yokkaichi/"
        }
      ]
    }
  ],
  "nearby": [
    {
      "name": "三重県",
      "href": "/areas/mie/"
    },
    {
      "name": "名古屋市港区",
      "href": "/areas/nagoya-minato/"
    }
  ],
  "duskinAreaLabel": "三重県"
} as const;

export default function Area_yokkaichi() {
  return <CityAreaPage {...(PROPS as unknown as Parameters<typeof CityAreaPage>[0])} intro={<><p>四日市市でハウスクリーニングを業者に依頼する際の、大手3社の公式料金と市内の店舗を掲載しています。当サイトの店舗データベースで四日市市内に所在する店舗は9店（おそうじ本舗 5店・ダスキン 3店・おそうじ革命 1店）で、2026年11月30日に各ブランド公式の店舗一覧・店舗ページと照合しています。</p></>} />;
}

// 2026-11-30 20時 kwexp（競合 osouji.support「ハウスクリーニング 平塚」）: これまでページの無かった平塚市の市ページ（11/29 20:00・11/30 深夜02時/04時の回の CityAreaPage.tsx と同じ型）。
// 掲載店は 2026年11月30日 に各ブランド公式の店舗ページと市（区）の店舗一覧で照合。料金は同日に各公式で再確認（brandPrices と全一致）。
import CityAreaPage from "../../components/CityAreaPage";
import { withPageSocial } from "../../siteOpenGraph";

const TITLE = "平塚市のハウスクリーニング業者おすすめ比較｜大手3社の料金・9店舗";
const DESCRIPTION = "平塚市のハウスクリーニング9店舗を比較。エアコンクリーニングの公式標準料金はおそうじ本舗 14,300円・ダスキン 15,400円・おそうじ革命 9,980円（税込・2026年11月30日確認）。浴室・キッチンの料金と公式の店舗一覧との照合も掲載。";

export const metadata = withPageSocial({
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://cleaning-choices.com/areas/hiratsuka/" },
});

const PROPS = {
  "slug": "hiratsuka",
  "city": "平塚市",
  "pref": "神奈川県",
  "prefHref": "/areas/kanagawa/",
  "mode": "house",
  "duskinArea": "S",
  "checked": "2026年11月30日",
  "stores": [
    {
      "name": "おそうじ本舗 平塚河内店",
      "href": "/provider/honpo-14302/"
    },
    {
      "name": "おそうじ本舗 平塚東店",
      "href": "/provider/honpo-17782/"
    },
    {
      "name": "おそうじ本舗 上平塚店",
      "href": "/provider/honpo-18106/"
    },
    {
      "name": "おそうじ本舗 平塚八幡店",
      "href": "/provider/honpo-18639/"
    },
    {
      "name": "おそうじ本舗 平塚駅前店",
      "href": "/provider/honpo-20968/"
    },
    {
      "name": "ダスキンスキル サービスマスター",
      "href": "/provider/duskin-1351173/"
    },
    {
      "name": "ダスキン平塚中原サービスマスター",
      "href": "/provider/duskin-1351456/"
    },
    {
      "name": "おそうじ革命 平塚金目店",
      "href": "/provider/kakumei-hiratsuka_kaname/"
    },
    {
      "name": "おそうじ革命 平塚駅南店",
      "href": "/provider/kakumei-hiratsukaeki_minami/"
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
          "name": "平塚市の一覧",
          "href": "https://www.osoujihonpo.com/shop/kanto/kanagawa/14203/"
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
          "name": "平塚市の一覧",
          "href": "https://www.duskin.jp/store/kanagawa/hiratsuka/"
        }
      ]
    },
    {
      "brand": "おそうじ革命",
      "official": "市区別の一覧なし",
      "listed": 2,
      "note": "2店とも公式店舗ページで所在地（平塚市夕陽ケ丘・南金目）を確認",
      "sources": [
        {
          "name": "平塚駅南店",
          "href": "https://www.osoujikakumei.jp/hiratsukaeki_minami/"
        },
        {
          "name": "平塚金目店",
          "href": "https://www.osoujikakumei.jp/hiratsuka_kaname/"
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
      "name": "茅ヶ崎市",
      "href": "/areas/chigasaki/"
    },
    {
      "name": "藤沢市",
      "href": "/areas/fujisawa/"
    }
  ],
  "duskinAreaLabel": "神奈川県"
} as const;

export default function Area_hiratsuka() {
  return <CityAreaPage {...(PROPS as unknown as Parameters<typeof CityAreaPage>[0])} intro={<><p>平塚市でハウスクリーニングを業者に依頼する際の、大手3社の公式料金と市内の店舗を掲載しています。当サイトの店舗データベースで平塚市内に所在する店舗は9店（おそうじ本舗 5店・ダスキン 2店・おそうじ革命 2店）で、2026年11月30日に各ブランド公式の店舗一覧・店舗ページと照合しています。</p></>} />;
}

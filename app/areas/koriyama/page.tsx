// 2026-11-30 20時 kwexp（競合 osouji.support「ハウスクリーニング 郡山」）: これまでページの無かった郡山市の市ページ（11/29 20:00・11/30 深夜02時/04時の回の CityAreaPage.tsx と同じ型）。
// 掲載店は 2026年11月30日 に各ブランド公式の店舗ページと市（区）の店舗一覧で照合。料金は同日に各公式で再確認（brandPrices と全一致）。
import CityAreaPage from "../../components/CityAreaPage";
import { withPageSocial } from "../../siteOpenGraph";

const TITLE = "郡山市のハウスクリーニング業者おすすめ比較｜大手3社の料金・15店舗";
const DESCRIPTION = "郡山市のハウスクリーニング15店舗を比較。エアコンクリーニングの公式標準料金はおそうじ本舗 14,300円・ダスキン 15,400円・おそうじ革命 9,980円（税込・2026年11月30日確認）。浴室・キッチンの料金と公式の店舗一覧との照合も掲載。";

export const metadata = withPageSocial({
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://cleaning-choices.com/areas/koriyama/" },
});

const PROPS = {
  "slug": "koriyama",
  "city": "郡山市",
  "pref": "福島県",
  "prefHref": "/areas/fukushima/",
  "mode": "house",
  "duskinArea": "B",
  "checked": "2026年11月30日",
  "stores": [
    {
      "name": "おそうじ本舗 郡山富田店",
      "href": "/provider/honpo-13979/"
    },
    {
      "name": "おそうじ本舗 郡山西店",
      "href": "/provider/honpo-19162/"
    },
    {
      "name": "おそうじ本舗 郡山安積店",
      "href": "/provider/honpo-20513/"
    },
    {
      "name": "おそうじ本舗 郡山八山田店",
      "href": "/provider/honpo-20936/"
    },
    {
      "name": "おそうじ本舗 郡山中央店",
      "href": "/provider/honpo-21203/"
    },
    {
      "name": "ダスキンクーリィーサービスマスター",
      "href": "/provider/duskin-1250216/"
    },
    {
      "name": "ダスキンななみサービスマスター",
      "href": "/provider/duskin-1250400/"
    },
    {
      "name": "ダスキン松川屋サービスマスター",
      "href": "/provider/duskin-1250777/"
    },
    {
      "name": "ダスキンつつみサービスマスター",
      "href": "/provider/duskin-1250850/"
    },
    {
      "name": "ダスキン横塚サービスマスター",
      "href": "/provider/duskin-1251143/"
    },
    {
      "name": "ダスキン 鳴神支店",
      "href": "/provider/duskin-8000614/"
    },
    {
      "name": "ダスキン 安積支店",
      "href": "/provider/duskin-8002034/"
    },
    {
      "name": "おそうじ革命 福島郡山島店",
      "href": "/provider/kakumei-fukushima_koriyama_shima/"
    },
    {
      "name": "おそうじ革命 福島郡山日和田店",
      "href": "/provider/kakumei-fukushima_koriyamahiyorida/"
    },
    {
      "name": "おそうじ革命 郡山長者店",
      "href": "/provider/kakumei-koriyama_choja/"
    }
  ],
  "checks": [
    {
      "brand": "おそうじ本舗",
      "official": "5店",
      "listed": 6,
      "note": "5店が一致。当サイト掲載の郡山インター店は公式店舗ページが表示されず、公式の郡山市の一覧にもないため、上の店名には含めておりません",
      "sources": [
        {
          "name": "郡山市の一覧",
          "href": "https://www.osoujihonpo.com/shop/tohoku/fukushima/7203/"
        }
      ]
    },
    {
      "brand": "ダスキン",
      "official": "7店",
      "listed": 7,
      "note": "7店とも一致",
      "sources": [
        {
          "name": "郡山市の一覧",
          "href": "https://www.duskin.jp/store/fukushima/koriyama/"
        }
      ]
    },
    {
      "brand": "おそうじ革命",
      "official": "市区別の一覧なし",
      "listed": 3,
      "note": "3店とも公式店舗ページで所在地（郡山市日和田町・島・長者）を確認",
      "sources": [
        {
          "name": "福島郡山日和田店",
          "href": "https://www.osoujikakumei.jp/fukushima_koriyamahiyorida/"
        },
        {
          "name": "福島郡山島店",
          "href": "https://www.osoujikakumei.jp/fukushima_koriyama_shima/"
        },
        {
          "name": "郡山長者店",
          "href": "https://www.osoujikakumei.jp/koriyama_choja/"
        }
      ]
    }
  ],
  "nearby": [
    {
      "name": "福島県",
      "href": "/areas/fukushima/"
    }
  ],
  "duskinAreaLabel": "福島県",
  "storesNote": "（おそうじ本舗 郡山インター店は公式の店舗ページが表示されず、公式の郡山市の店舗一覧にもないため、ここには掲載しておりません・2026年11月30日確認）"
} as const;

export default function Area_koriyama() {
  return <CityAreaPage {...(PROPS as unknown as Parameters<typeof CityAreaPage>[0])} intro={<><p>郡山市でハウスクリーニングを業者に依頼する際の、大手3社の公式料金と市内の店舗を掲載しています。当サイトの店舗データベースで郡山市内に所在する店舗は15店（おそうじ本舗 5店・ダスキン 7店・おそうじ革命 3店）で、2026年11月30日に各ブランド公式の店舗一覧・店舗ページと照合しています。</p></>} />;
}

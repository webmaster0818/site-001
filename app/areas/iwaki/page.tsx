// 2026-12-01 深夜02時 kwexp（競合 osouji.support「ハウスクリーニング いわき」）: これまでページの無かったいわき市の市ページ（11/29 20:00〜11/30 の各回の CityAreaPage.tsx と同じ型）。
// 掲載店は 2026年12月1日 に各ブランド公式の店舗ページと市の店舗一覧で照合（全店 200・一覧と全一致）。料金は同日に各公式で再確認（brandPrices と全一致）。
import CityAreaPage from "../../components/CityAreaPage";
import { withPageSocial } from "../../siteOpenGraph";

const TITLE = "いわき市のハウスクリーニング業者おすすめ比較｜大手3社の料金・12店舗";
const DESCRIPTION = "いわき市のハウスクリーニング12店舗を比較。エアコンクリーニングの公式標準料金はおそうじ本舗 14,300円・ダスキン 15,400円・おそうじ革命 9,980円（税込・2026年12月1日確認）。浴室・キッチンの料金と公式の店舗一覧との照合も掲載。";

export const metadata = withPageSocial({
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://cleaning-choices.com/areas/iwaki/" },
});

const PROPS = {
  "slug": "iwaki",
  "city": "いわき市",
  "pref": "福島県",
  "prefHref": "/areas/fukushima/",
  "mode": "house",
  "duskinArea": "B",
  "checked": "2026年12月1日",
  "stores": [
    {
      "name": "おそうじ本舗 いわき中央店",
      "href": "/provider/honpo-15704/"
    },
    {
      "name": "おそうじ本舗 いわき平店",
      "href": "/provider/honpo-16147/"
    },
    {
      "name": "おそうじ本舗 いわき小名浜店",
      "href": "/provider/honpo-16493/"
    },
    {
      "name": "おそうじ本舗 いわき勿来店",
      "href": "/provider/honpo-19440/"
    },
    {
      "name": "おそうじ本舗 いわき泉町店",
      "href": "/provider/honpo-21052/"
    },
    {
      "name": "おそうじ本舗 いわき内郷店",
      "href": "/provider/honpo-21314/"
    },
    {
      "name": "ダスキンアオバヤいわき店サービスマスター",
      "href": "/provider/duskin-1250822/"
    },
    {
      "name": "ダスキン たいら支店",
      "href": "/provider/duskin-8002828/"
    },
    {
      "name": "おそうじ革命 福島いわき店",
      "href": "/provider/kakumei-fukushima_iwaki/"
    },
    {
      "name": "おそうじ革命 福島いわき中央インター店",
      "href": "/provider/kakumei-fukushima_iwakichuointa/"
    },
    {
      "name": "おそうじ革命 いわき平塩店",
      "href": "/provider/kakumei-iwaki_tairashio/"
    },
    {
      "name": "おそうじ革命 いわき内郷店",
      "href": "/provider/kakumei-iwaki_uchigo/"
    }
  ],
  "checks": [
    {
      "brand": "おそうじ本舗",
      "official": "6店",
      "listed": 6,
      "note": "6店とも一致",
      "sources": [
        {
          "name": "いわき市の一覧",
          "href": "https://www.osoujihonpo.com/shop/tohoku/fukushima/7204/"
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
          "name": "いわき市の一覧",
          "href": "https://www.duskin.jp/store/fukushima/iwaki/"
        }
      ]
    },
    {
      "brand": "おそうじ革命",
      "official": "市区別の一覧なし",
      "listed": 4,
      "note": "4店とも公式店舗ページで所在地（いわき市平塩・好間町・内郷綴町・平沼ノ内）を確認",
      "sources": [
        {
          "name": "福島いわき店",
          "href": "https://www.osoujikakumei.jp/fukushima_iwaki/"
        },
        {
          "name": "福島いわき中央インター店",
          "href": "https://www.osoujikakumei.jp/fukushima_iwakichuointa/"
        },
        {
          "name": "いわき平塩店",
          "href": "https://www.osoujikakumei.jp/iwaki_tairashio/"
        },
        {
          "name": "いわき内郷店",
          "href": "https://www.osoujikakumei.jp/iwaki_uchigo/"
        }
      ]
    }
  ],
  "nearby": [
    {
      "name": "福島県",
      "href": "/areas/fukushima/"
    },
    {
      "name": "郡山市",
      "href": "/areas/koriyama/"
    }
  ],
  "duskinAreaLabel": "福島県"
} as const;

export default function Area_iwaki() {
  return <CityAreaPage {...(PROPS as unknown as Parameters<typeof CityAreaPage>[0])} intro={<><p>いわき市でハウスクリーニングを業者に依頼する際の、大手3社の公式料金と市内の店舗を掲載しています。当サイトの店舗データベースでいわき市内に所在する店舗は12店（おそうじ本舗 6店・ダスキン 2店・おそうじ革命 4店）で、2026年12月1日に各ブランド公式の店舗一覧・店舗ページと照合しています。</p></>} />;
}

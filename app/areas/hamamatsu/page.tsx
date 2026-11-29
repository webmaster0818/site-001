// 2026-11-29 20:00 kwexp（競合 osouji.support「エアコンクリーニング 浜松」）: これまでページの無かった浜松市の市ページ。
// 掲載店は 2026年11月29日 に各ブランド公式の店舗ページ（全店 200）と市（区）の店舗一覧で照合。料金は同日に各公式で再確認（brandPrices と全一致）。
import CityAreaPage from "../../components/CityAreaPage";
import { withPageSocial } from "../../siteOpenGraph";

const TITLE = "浜松市のエアコンクリーニング業者比較｜大手3社の料金・市内22店舗";
const DESCRIPTION = "浜松市のエアコンクリーニングを比較。公式の標準料金は壁掛け おそうじ本舗14,300円・ダスキン15,400円・おそうじ革命9,980円（税込）。市内22店舗を公式の店舗一覧と照合して掲載（2026年11月29日確認）。";

export const metadata = withPageSocial({
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://cleaning-choices.com/areas/hamamatsu/" },
});

const PROPS = {
  "slug": "hamamatsu",
  "city": "浜松市",
  "pref": "静岡県",
  "prefHref": "/areas/shizuoka/",
  "mode": "aircon",
  "duskinArea": "A",
  "checked": "2026年11月29日",
  "stores": [
    {
      "name": "おそうじ本舗 浜松半田山店",
      "href": "/provider/honpo-12736/"
    },
    {
      "name": "おそうじ本舗 浜松城北店",
      "href": "/provider/honpo-12807/"
    },
    {
      "name": "おそうじ本舗 浜松志都呂店",
      "href": "/provider/honpo-14944/"
    },
    {
      "name": "おそうじ本舗 浜松駅前店",
      "href": "/provider/honpo-18162/"
    },
    {
      "name": "おそうじ本舗 浜北駅前店",
      "href": "/provider/honpo-19028/"
    },
    {
      "name": "おそうじ本舗 浜松市野店",
      "href": "/provider/honpo-19134/"
    },
    {
      "name": "おそうじ本舗 浜松高丘店",
      "href": "/provider/honpo-19325/"
    },
    {
      "name": "おそうじ本舗 浜松中島店",
      "href": "/provider/honpo-20930/"
    },
    {
      "name": "おそうじ本舗 上島店",
      "href": "/provider/honpo-21310/"
    },
    {
      "name": "おそうじ本舗 浜松三方原店",
      "href": "/provider/honpo-21467/"
    },
    {
      "name": "ダスキン浜美サービスマスター",
      "href": "/provider/duskin-1570452/"
    },
    {
      "name": "ダスキントリイ浜松店サービスマスター事業部",
      "href": "/provider/duskin-1571567/"
    },
    {
      "name": "ダスキンアツミサービスマスター",
      "href": "/provider/duskin-1571773/"
    },
    {
      "name": "ダスキン浜美佐鳴台サービスマスター",
      "href": "/provider/duskin-1571856/"
    },
    {
      "name": "ダスキン浜美高丘北サービスマスター",
      "href": "/provider/duskin-1572200/"
    },
    {
      "name": "ダスキン 上島支店",
      "href": "/provider/duskin-8000214/"
    },
    {
      "name": "おそうじ革命 浜松駅南店",
      "href": "/provider/kakumei-hamamatsu_ekinan/"
    },
    {
      "name": "おそうじ革命 浜松浜北店",
      "href": "/provider/kakumei-hamamatsu_hamakita/"
    },
    {
      "name": "おそうじ革命 浜松浜北於呂店",
      "href": "/provider/kakumei-hamamatsu_hamakitaoro/"
    },
    {
      "name": "おそうじ革命 浜松西区店",
      "href": "/provider/kakumei-hamamatsu_nishiku/"
    },
    {
      "name": "おそうじ革命 浜松東区店",
      "href": "/provider/kakumei-shizuoka_hamamatsuhigashiku/"
    },
    {
      "name": "おそうじ革命 静岡浜松中区店",
      "href": "/provider/kakumei-shizuoka_hamamatsunakaku/"
    }
  ],
  "checks": [
    {
      "brand": "おそうじ本舗",
      "official": "中央区10店・浜名区1店",
      "listed": 10,
      "note": "中央区9店・浜名区1店が一致。公式の中央区一覧にある浜松和合店（中央区和合北）は、当サイトでは現在掲載しておりません",
      "sources": [
        {
          "name": "中央区の一覧",
          "href": "https://www.osoujihonpo.com/shop/tokai/shizuoka/47216/"
        },
        {
          "name": "浜名区の一覧",
          "href": "https://www.osoujihonpo.com/shop/tokai/shizuoka/47217/"
        }
      ]
    },
    {
      "brand": "ダスキン",
      "official": "中央区6店",
      "listed": 6,
      "note": "6店とも一致",
      "sources": [
        {
          "name": "浜松市中央区の一覧",
          "href": "https://www.duskin.jp/store/shizuoka/hamamatsu_chuo/"
        }
      ]
    },
    {
      "brand": "おそうじ革命",
      "official": "市区別の一覧なし",
      "listed": 6,
      "note": "6店とも公式店舗ページで所在地を確認（中央区4店・浜名区2店）",
      "sources": [
        {
          "name": "浜松駅南店",
          "href": "https://www.osoujikakumei.jp/hamamatsu_ekinan/"
        },
        {
          "name": "浜松浜北店",
          "href": "https://www.osoujikakumei.jp/hamamatsu_hamakita/"
        }
      ]
    }
  ],
  "nearby": [
    {
      "name": "静岡県",
      "href": "/areas/shizuoka/"
    },
    {
      "name": "静岡市葵区",
      "href": "/areas/shizuoka-aoi/"
    },
    {
      "name": "静岡市駿河区",
      "href": "/areas/shizuoka-suruga/"
    },
    {
      "name": "静岡市清水区",
      "href": "/areas/shizuoka-shimizu/"
    }
  ],
  "duskinAreaLabel": "静岡県"
} as const;

export default function Area_hamamatsu() {
  return <CityAreaPage {...(PROPS as unknown as Parameters<typeof CityAreaPage>[0])} intro={<><p>浜松市でエアコンクリーニングを業者に依頼する際の、大手3社の公式料金と市内の店舗を掲載しています。当サイトの店舗データベースで浜松市内に所在する店舗は22店（おそうじ本舗 10店・ダスキン 6店・おそうじ革命 6店）で、2026年11月29日に各ブランド公式の店舗一覧・店舗ページと照合しています。</p></>} />;
}

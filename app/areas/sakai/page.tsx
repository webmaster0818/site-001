// 2026-11-30 深夜02時 kwexp（競合 osouji.support「エアコンクリーニング 堺」）: これまでページの無かった堺市の市ページ（11/29 20:00 の回の CityAreaPage.tsx と同じ型）。
// 掲載店は 2026年11月30日 に各ブランド公式の店舗ページと市（区）の店舗一覧で照合。料金は同日に各公式で再確認（brandPrices と全一致）。
import CityAreaPage from "../../components/CityAreaPage";
import { withPageSocial } from "../../siteOpenGraph";

const TITLE = "堺市のエアコンクリーニング業者比較｜大手3社の料金・市内24店舗";
const DESCRIPTION = "堺市のエアコンクリーニングを比較。公式の標準料金は壁掛け おそうじ本舗14,300円・ダスキン15,400円・おそうじ革命9,980円（税込）。市内24店舗を公式の店舗一覧と照合して掲載（2026年11月30日確認）。";

export const metadata = withPageSocial({
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://cleaning-choices.com/areas/sakai/" },
});

const PROPS = {
  "slug": "sakai",
  "city": "堺市",
  "pref": "大阪府",
  "prefHref": "/areas/osaka/",
  "mode": "aircon",
  "duskinArea": "A",
  "checked": "2026年11月30日",
  "stores": [
    {
      "name": "おそうじ本舗 堺中百舌鳥店",
      "href": "/provider/honpo-11965/"
    },
    {
      "name": "おそうじ本舗 泉北ニュータウン店",
      "href": "/provider/honpo-16408/"
    },
    {
      "name": "おそうじ本舗 堺上野芝店",
      "href": "/provider/honpo-16789/"
    },
    {
      "name": "おそうじ本舗 堺初芝店",
      "href": "/provider/honpo-17041/"
    },
    {
      "name": "おそうじ本舗 堺泉ヶ丘店",
      "href": "/provider/honpo-18042/"
    },
    {
      "name": "おそうじ本舗 堺深井店",
      "href": "/provider/honpo-18487/"
    },
    {
      "name": "おそうじ本舗 堺金岡店",
      "href": "/provider/honpo-18943/"
    },
    {
      "name": "おそうじ本舗 堺東店",
      "href": "/provider/honpo-19291/"
    },
    {
      "name": "おそうじ本舗 堺駅前店",
      "href": "/provider/honpo-19462/"
    },
    {
      "name": "おそうじ本舗 堺福田店",
      "href": "/provider/honpo-21301/"
    },
    {
      "name": "おそうじ本舗 堺浜寺店",
      "href": "/provider/honpo-21373/"
    },
    {
      "name": "おそうじ本舗 堺鳳店",
      "href": "/provider/honpo-21428/"
    },
    {
      "name": "ダスキンマルエスサービスマスター",
      "href": "/provider/duskin-1632555/"
    },
    {
      "name": "ダスキンサービスマスターハンズ",
      "href": "/provider/duskin-1633309/"
    },
    {
      "name": "ダスキンあゆみサービスマスター",
      "href": "/provider/duskin-1633359/"
    },
    {
      "name": "ダスキン金岡サービスマスター",
      "href": "/provider/duskin-1633371/"
    },
    {
      "name": "ダスキン浜寺諏訪の森店サービスマスター",
      "href": "/provider/duskin-1634842/"
    },
    {
      "name": "ダスキン石津サービスマスター",
      "href": "/provider/duskin-1637238/"
    },
    {
      "name": "ダスキン 深井支店",
      "href": "/provider/duskin-8000347/"
    },
    {
      "name": "ダスキン 三宝支店",
      "href": "/provider/duskin-8001529/"
    },
    {
      "name": "ダスキン 美原支店",
      "href": "/provider/duskin-8002751/"
    },
    {
      "name": "おそうじ革命 堺市北区店",
      "href": "/provider/kakumei-sakaishi_kitaku/"
    },
    {
      "name": "おそうじ革命 堺市大和川店",
      "href": "/provider/kakumei-sakaishi_yamatogawa/"
    },
    {
      "name": "おそうじ革命 堺市堺区店",
      "href": "/provider/kakumei-tondabayashi_otomo/"
    }
  ],
  "checks": [
    {
      "brand": "おそうじ本舗",
      "official": "堺区2店・中区2店・東区1店・西区3店・南区2店・北区2店（美原区0店）",
      "listed": 13,
      "note": "12店が一致。当サイト掲載の堺鉄砲町店は公式店舗ページが表示されず、公式の堺区の一覧にもないため、上の店名には含めておりません",
      "sources": [
        {
          "name": "堺区",
          "href": "https://www.osoujihonpo.com/shop/kinki/osaka/27141/"
        },
        {
          "name": "中区",
          "href": "https://www.osoujihonpo.com/shop/kinki/osaka/27142/"
        },
        {
          "name": "東区",
          "href": "https://www.osoujihonpo.com/shop/kinki/osaka/27143/"
        },
        {
          "name": "西区",
          "href": "https://www.osoujihonpo.com/shop/kinki/osaka/27144/"
        },
        {
          "name": "南区",
          "href": "https://www.osoujihonpo.com/shop/kinki/osaka/27145/"
        },
        {
          "name": "北区",
          "href": "https://www.osoujihonpo.com/shop/kinki/osaka/27146/"
        },
        {
          "name": "美原区",
          "href": "https://www.osoujihonpo.com/shop/kinki/osaka/27147/"
        }
      ]
    },
    {
      "brand": "ダスキン",
      "official": "堺区3店・中区2店・西区1店・北区2店・美原区1店",
      "listed": 9,
      "note": "9店とも一致（公式の区別一覧に東区・南区のページはありません）",
      "sources": [
        {
          "name": "堺区",
          "href": "https://www.duskin.jp/store/osaka/sakai_sakai/"
        },
        {
          "name": "中区",
          "href": "https://www.duskin.jp/store/osaka/sakai_naka/"
        },
        {
          "name": "西区",
          "href": "https://www.duskin.jp/store/osaka/sakai_nishi/"
        },
        {
          "name": "北区",
          "href": "https://www.duskin.jp/store/osaka/sakai_kita/"
        },
        {
          "name": "美原区",
          "href": "https://www.duskin.jp/store/osaka/sakai_mihara/"
        }
      ]
    },
    {
      "brand": "おそうじ革命",
      "official": "市区別の一覧なし",
      "listed": 3,
      "note": "3店とも公式店舗ページで所在地を確認（堺区2店・北区1店）",
      "sources": [
        {
          "name": "堺市堺区店",
          "href": "https://www.osoujikakumei.jp/tondabayashi_otomo/"
        },
        {
          "name": "堺市大和川店",
          "href": "https://www.osoujikakumei.jp/sakaishi_yamatogawa/"
        },
        {
          "name": "堺市北区店",
          "href": "https://www.osoujikakumei.jp/sakaishi_kitaku/"
        }
      ]
    }
  ],
  "nearby": [
    {
      "name": "大阪府",
      "href": "/areas/osaka/"
    },
    {
      "name": "大阪市住吉区",
      "href": "/areas/osaka-sumiyoshi/"
    },
    {
      "name": "大阪市平野区",
      "href": "/areas/osaka-hirano/"
    },
    {
      "name": "東大阪市",
      "href": "/areas/higashiosaka/"
    }
  ],
  "duskinAreaLabel": "大阪府",
  "storesNote": "（おそうじ本舗 堺鉄砲町店は公式の店舗ページが表示されず、公式の堺区の店舗一覧にもないため、ここには掲載しておりません・2026年11月30日確認）"
} as const;

export default function Area_sakai() {
  return <CityAreaPage {...(PROPS as unknown as Parameters<typeof CityAreaPage>[0])} intro={<><p>堺市でエアコンクリーニングを業者に依頼する際の、大手3社の公式料金と市内の店舗を掲載しています。当サイトの店舗データベースで堺市内に所在する店舗は24店（おそうじ本舗 12店・ダスキン 9店・おそうじ革命 3店）で、2026年11月30日に各ブランド公式の店舗一覧・店舗ページと照合しています。堺市は7区（堺区・中区・東区・西区・南区・北区・美原区）に分かれており、照合は区ごとの公式一覧で行っています。</p></>} />;
}

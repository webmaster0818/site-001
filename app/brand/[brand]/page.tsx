import { PartnerShot, StoreBrandShot } from "../../components/CompanyShot";
import type { Metadata } from "next";
import providers from "../../data/providers.json";
import KakumeiAffiliateCTA from "../../components/KakumeiAffiliateCTA";
import HonpoAffiliateCTA from "../../components/HonpoAffiliateCTA";
import { prefPageHref } from "../../components/areaIndexData";
import { withPageSocial } from "../../siteOpenGraph";
import { BRAND_PRICES, KAKUMEI_HUB_PRICES } from "../../data/brandPrices";

type Provider = {
  slug: string;
  brand: string;
  brand_name: string;
  name: string;
  pref: string;
  pref_ja: string;
  address?: string | null;
  rating_official?: number;
  review_count_official?: number;
  rating_checked_at?: string;
  verified_at?: string;
};

const list = providers as Provider[];

// ブランド概要は company/1-6 で使用済みの実在情報のみ(新規の数値創作なし)
const BRANDS: Record<
  string,
  { name: string; description: string; features: string[] }
> = {
  osoujihonpo: {
    name: "おそうじ本舗",
    description:
      "全国1,765店舗（2023年9月現在）を展開し、公式に「店舗数業界No.1」（2026年4月期・日本マーケティングリサーチ機構の調査）と記載するハウスクリーニングチェーン。特許取得の「ファインバブルエアコンクリーニング」で、微細な泡で奥のカビ・汚れまで除去します。",
    features: ["全国1,765店舗（2023年9月現在）", "特許取得のファインバブル洗浄", "責任保険に加入（補償期間は作業後30日間）", "Web予約に対応"],
  },
  duskin: {
    name: "ダスキン サービスマスター",
    description:
      "株式会社ダスキン（1963年設立）が1971年から展開するサービスマスター事業。全国1,222拠点（2026年3月末現在）で展開し、浴室クリーニングをはじめとする各種ハウスクリーニングを提供しています。",
    features: ["1971年からサービスマスター事業を展開", "全国1,222拠点（2026年3月末現在）", "損害賠償責任保険に加入", "定期サービスも対応"],
  },
  osoujikakumei: {
    name: "おそうじ革命",
    description:
      "株式会社KIREI produceが本部を務めるフランチャイズ型のハウスクリーニングブランド。2ヶ月間の初期研修（イールシステム）を受けたスタッフが対応し、表示価格は消費税・出張費込みで当日の追加料金なしを公式に明記しています。",
    features: ["2ヶ月間の初期研修", "当日の追加料金なし", "無料再作業の品質保証", "全加盟店が賠償責任保険に加入"],
  },
};

// 2026-10-26: 「おそうじ本舗」「おそうじ本舗 店舗一覧」の検索で店舗ページからこのハブに表示が移ったが、順位が下がった（店舗ページ5〜9位→ハブ23.6位）。
// 検索した人が最初に知りたい「店舗の探し方・料金・追加料金・保険」をページ冒頭に置く（本舗・ダスキンのみ。おそうじ革命は対象外）。
// 値はすべて当日または直近に公式で確認したもの（確認日を併記）。
const BRAND_GUIDE: Record<
  string,
  {
    officialName: string;
    officialStoreUrl: string;
    officialStoreLabel: string;
    faq: { q: string; a: string; src: string; checked: string }[];
  }
> = {
  osoujihonpo: {
    officialName: "おそうじ本舗（正式表記はひらがなの「おそうじ」。「お掃除本舗」と検索されることもあります）",
    officialStoreUrl: "https://www.osoujihonpo.com/shop/",
    officialStoreLabel: "おそうじ本舗公式の店舗一覧（店名・地域名から検索）",
    faq: [
      {
        q: "おそうじ本舗の料金はいくらですか？",
        a: "公式サイトの通常価格（税込）は、エアコン（壁掛け・お掃除機能なし）14,300円／台（2台以上の注文は12,100円／台）、お掃除機能付き24,200円／台（2台以上は22,000円／台）、キッチン・浴室・レンジフードが各19,800円／式、トイレ9,900円／式です。複数箇所をまとめるセット料金と、2027年1月6日〜31日の作業が2,200円引きになる大掃除キャンペーンのセット価格もあります（このページの「大掃除キャンペーン」の表を参照）。",
        src: "https://www.osoujihonpo.com/house-cleaning/faq/price_payment/",
        checked: "2026-12-24",
      },
      {
        q: "追加料金がかかるのはどんな場合ですか？",
        a: "公式サイトの各サービスページには、特殊な汚れ・強い汚れ・追加範囲は0.5㎡ごとに3,300円（税込）の追加費用がかかると記載されています。オプション（コーティング等）も別料金です。公式のよくある質問では、出張料金は基本的にかからず、遠方の場合の交通費と、駐車スペースがない場合の駐車料金が必要になる場合があるとされています。見積もりの際に総額をご確認ください。",
        src: "https://www.osoujihonpo.com/house-cleaning/faq/price_payment/",
        checked: "2026-12-24",
      },
      {
        q: "近くの店舗はどう探せばよいですか？",
        a: "このページの「都道府県から探す」で都道府県を選ぶと、当サイトが公式サイトで所在を確認した店舗の一覧に移動します。各店舗ページに所在地・営業時間・対応エリアと公式店舗ページへのリンクがあります。公式サイトの店舗一覧でも店名・地域名から検索できます（公式は「全国47都道府県に対応」と記載）。",
        src: "https://www.osoujihonpo.com/shop/",
        checked: "2026-10-26",
      },
      {
        q: "作業中の事故に備えた保険はありますか？",
        a: "公式のよくある質問に「万一に備えて責任保険に加入しております」「補償期間は作業後30日間です」と記載されています。製造から9年以上経過したエアコン・換気扇・浴室乾燥機は、サービスを断る場合や保証できない可能性があると大掃除キャンペーンのページに記載されています。",
        src: "https://www.osoujihonpo.com/house-cleaning/faq/service/",
        checked: "2026-12-24",
      },
      // 2026-10-28: 「おそうじ本舗」の検索で知りたいことのうち、問い合わせ先がページに無かったため追加（公式店舗ページの記載）
      {
        q: "おそうじ本舗の電話番号（問い合わせ先）は？",
        a: "依頼・見積もりは各店舗のフリーダイヤルが窓口です（番号は公式の各店舗ページに記載）。公式の店舗ページには「上記の電話番号へ通話できない場合は、店舗の携帯電話か本部フリーダイヤル（0120-24-1000 ※年末年始を除き平日・土日祝問わず9:00～18:00）へ」と記載されています。2026年の年末は12月26日（土）17時が電話の最終受付で、2027年1月4日（月）9時に再開します。",
        src: "https://www.osoujihonpo.com/shop/detail/20047/",
        checked: "2026-12-24",
      },
      // 2026-12-24: 「おそうじ本舗 口コミ／評判」上位が答えていてこのページに無かった項目（年末年始・キャンセル・支払い・立ち会い・予約時期・人数）。すべて公式の記載
      {
        q: "おそうじ本舗は年末年始も営業していますか？",
        a: "公式のお知らせ（2026年12月17日）では、電話での見積もり・問い合わせ窓口を2026年12月26日（土）から2027年1月4日（月）8時59分まで休業し、最終受付は12月26日（土）17時、営業開始は1月4日（月）9時とされています。休業期間中に公式サイトから送った見積もり依頼・問い合わせへの返信は、1月4日以降に順次行うと記載されています。各店舗が年末年始に作業を行うかどうかはお知らせに記載がないため、依頼する店舗にご確認ください。",
        src: "https://www.osoujihonpo.com/info/news/2026-1217-01/",
        checked: "2026-12-24",
      },
      {
        q: "おそうじ本舗のキャンセル料はいつからかかりますか？",
        a: "公式のよくある質問では、見積もり後でもキャンセルは可能で、作業日前3日以内のキャンセルは料金が発生する場合があるとされています。金額は記載されていないため、予約時に担当店舗へご確認ください。",
        src: "https://www.osoujihonpo.com/house-cleaning/faq/estimate_application/",
        checked: "2026-12-24",
      },
      {
        q: "おそうじ本舗の支払い方法は？",
        a: "作業後に現金・クレジットカード・電子決済（楽天ペイ）で支払います。クレジットカード・電子決済は一部対応できない店舗があるため、事前に店舗へ確認するよう案内されています。",
        src: "https://www.osoujihonpo.com/campaign/yearend-oosouji/",
        checked: "2026-12-24",
      },
      {
        q: "おそうじ本舗は何日前までに予約すればよいですか？",
        a: "公式サイトから申し込む場合は、希望日の3営業日前までの依頼が勧められています。急ぎの場合は、申し込みの前に電話か問い合わせフォームで相談する案内です。エアコンクリーニングの繁忙期は5月中旬〜9月上旬頃と11月中旬〜12月中旬と記載されています。",
        src: "https://www.osoujihonpo.com/house-cleaning/faq/service/",
        checked: "2026-12-24",
      },
      {
        q: "作業中の立ち会いは必要ですか？スタッフは何人で来ますか？",
        a: "作業中の立ち会いは不要で、外出もできます。作業開始時の内容・最終見積もりの確認と、終了時の仕上がり確認・支払いの際は立ち会いが必要です。スタッフは通常1名で、日程や作業内容、店舗によって2名以上の場合もあります。女性スタッフの希望は、担当店舗か近隣の店舗に在籍していれば対応できるとされています。",
        src: "https://www.osoujihonpo.com/house-cleaning/faq/customer_reparation/",
        checked: "2026-12-24",
      },
    ],
  },
  // 2026-11-04: 「おそうじ革命」60表示が店舗ページに割れ、「お掃除革命」14表示はこのハブ（8.4位）に着地するのに料金の答えが無かった
  osoujikakumei: {
    officialName: "おそうじ革命（公式のブランド表記はひらがなの「おそうじ」。「お掃除革命」と検索されることもあります）",
    officialStoreUrl: "https://www.osoujikakumei.jp/locations/",
    officialStoreLabel: "おそうじ革命公式の全国店舗一覧（店舗名・地域名から検索）",
    faq: [
      {
        q: "おそうじ革命の料金はいくらですか？",
        a: "公式の料金ページの全国一律価格（税込）は、エアコン（壁掛け・お掃除機能なし）9,980円、お掃除機能付き18,700円、キッチン・レンジフード・浴室が各17,930円、トイレ・洗面所が各8,250円です。エアコンの2台目以降は1台につき最大2,000円引き（お掃除機能なし7,980円〜・お掃除機能付き16,700円〜）と公式のエアコンクリーニングのページに記載されています。",
        src: "https://www.osoujikakumei.jp/price/",
        checked: "2026-12-24",
      },
      {
        q: "追加料金や駐車場代はかかりますか？",
        a: "公式のよくある質問に「当ホームページに記載の料金以外に、別途料金や追加料金がかかることはございません」「駐車料金はご請求しません」と記載されています。",
        src: "https://www.osoujikakumei.jp/support/faq/",
        checked: "2026-12-24",
      },
      {
        q: "キャンセル料はかかりますか？",
        a: "公式のよくある質問には、作業日の2日前までのキャンセルは無料、前日は作業料金の50%、当日は100%と記載されています。",
        src: "https://www.osoujikakumei.jp/support/faq/",
        checked: "2026-12-24",
      },
      {
        q: "土日祝は料金が変わりますか？",
        a: "公式のよくある質問に「年末年始を除き、土日祝日も営業しております。料金は変わりません」と記載されています。2026〜2027年の年末年始は、本部が12月30日（水）〜1月3日（日）休業で、店舗ごとの休業日は各店舗に問い合わせるよう公式のお知らせに書かれています。",
        src: "https://www.osoujikakumei.jp/support/faq/",
        checked: "2026-12-24",
      },
      {
        q: "作業中の事故に備えた保険はありますか？",
        a: "公式のよくある質問に「損害賠償保険に加入しております」と記載されています。例外として、製造から10年以上のエアコン、7年以上の洗濯機は補償の対象外です。",
        src: "https://www.osoujikakumei.jp/support/faq/",
        checked: "2026-12-24",
      },
      {
        q: "近くの店舗はどう探せばよいですか？",
        a: "このページの「都道府県から探す」で都道府県を選ぶと、当サイトが公式サイトで所在を確認した店舗の一覧に移動します。公式の全国店舗一覧でも店舗名・地域名から探せます。公式サイトには「全国の各エリアに対応しています（一部を除く）」と記載されています。公式のよくある質問には「サービス対象外の地域でも対応が可能な場合がございます」とあり、近くに店舗が見当たらない場合も相談できます（よくある質問・2026-12-24確認）。",
        src: "https://www.osoujikakumei.jp/locations/",
        checked: "2026-11-04",
      },
      {
        q: "おそうじ革命の予約・申し込みはどうすればよいですか？",
        a: "公式サイトの専用フォームか電話（0120-963-933）で申し込みます。公式「初めての方へ」の流れは、お問い合わせ→料金の案内（内容により無料の訪問見積り）→予約確定→作業当日の再確認→作業→仕上がりを確認して支払い、です。予約は依頼日から半年先までが目安で、対応する決済方法は店舗により異なります。",
        src: "https://www.osoujikakumei.jp/support/first-time",
        checked: "2026-12-24",
      },
      // 2026-12-04: 「おそうじ革命 口コミ／評判」上位（asahieito・mynavi）は割引を具体的に書いているのに、このページには割引の答えが無かった
      {
        q: "おそうじ革命に割引・キャンペーンはありますか？",
        a: "公式サイトには、エアコンの2台目以降は1台につき最大2,000円引き、キッチン・レンジフード・浴室などの対象の水回りメニューと同時に注文するとエアコンクリーニングが2,000円引き（受付2027年3月31日まで・作業は4月30日まで・公式サイトの対象見積りフォームからの注文のみ。電話・店舗への直接注文・定期清掃は対象外）、12歳以下の子と同居または妊娠中の方は注文総額から3%OFFの子育て支援割（予約時の申告が必要）が掲載されています。ペットを飼っている方のペット割、65歳以上の方のシルバー割（各3%OFF・予約時の申告が必要）もあります。併用については、キャンペーンのページは「その他の割引との併用はできません」、子育て支援割のページは「他の割引とも併用が可能」と記載が異なるため、予約時にご確認ください。",
        src: "https://www.osoujikakumei.jp/news/archives/201",
        checked: "2026-12-24",
      },
      // 2026-11-14: 「おそうじ革命 口コミ／評判」の上位（みん評・比較サイト）は第三者の評価を出しているのに、このページには評判の答えが無かった。出典を開いて確認できた数値だけを書く
      {
        q: "おそうじ革命の口コミ・評判は？",
        a: "第三者の調査では、オリコン顧客満足度調査「2026年 ハウスクリーニング」（調査期間 2025年12月4日〜22日・回答5,211人・13社）で、おそうじ革命は総合3位（79.4点・おそうじ本舗と同点）、評価項目「コストパフォーマンス」は4位（79.6点）です。公式サイトは「2020〜2025年 オリコン顧客満足度調査 ハウスクリーニング コストパフォーマンス第1位」と掲示しています（2026年版のコストパフォーマンス1位はアイ・コーポレーション）。公式トップには「店舗全体のGoogle口コミ平均4.9」と記載があり、各店舗の公式ページに利用者の声が載っています（公式トップ・2026-11-14確認）。別の第三者調査「GMO顧客満足度ランキング」（GMOリサーチ&AI・調査期間 2025年7月28日〜9月8日・調査対象者4,324名）では、おそうじ革命は総合6位（51.40点）・コストパフォーマンス1位（70.62点）と、同社のコラムに掲載されています（2026-12-24確認）。調査によって順位が違うため、どちらか一方だけで判断しないことをおすすめします。当サイト独自の口コミ・評価は掲載していません。",
        src: "https://life.oricon.co.jp/rank-house-cleaning/",
        checked: "2026-11-14",
      },
    ],
  },
  duskin: {
    officialName: "ダスキン サービスマスター（株式会社ダスキンのハウスクリーニング事業）",
    officialStoreUrl: "https://www.duskin.jp/store/select.html?s1=0&s2=1&s3=0&s4=0&s5=0&s6=0&s7=0&s8=0&s9=0&s10=0&ccg=sm",
    officialStoreLabel: "ダスキン公式のサービスマスター全国店舗一覧（都道府県→市区郡で検索）",
    faq: [
      {
        q: "ダスキン サービスマスターの店舗はどう探せばよいですか？",
        a: "このページの「都道府県から探す」で都道府県を選ぶと、当サイトが公式サイトで所在を確認した店舗の一覧に移動します。公式の「サービスマスター 全国店舗一覧」では、都道府県と市区郡を順に選んで店舗を探せます。公式の店舗一覧には店舗名から担当店を調べる入口もあります。",
        src: "https://www.duskin.jp/store/select.html?s1=0&s2=1&s3=0&s4=0&s5=0&s6=0&s7=0&s8=0&s9=0&s10=0&ccg=sm",
        checked: "2026-11-16",
      },
      {
        q: "ダスキンのハウスクリーニングの料金はいくらですか？",
        a: "公式の標準料金（税込）は、エアコン（家庭用壁掛け・幅120cm未満）15,400円／1台、キッチン（間口3m未満）20,680円、浴室（床面積3m²・高さ2.4m未満）22,000円、トイレ（床面積2m²未満）10,340円です。",
        src: "https://www.duskin.jp/servicemaster/water/sm000080/",
        checked: "2026-11-16",
      },
      {
        q: "最低料金や追加費用はありますか？",
        a: "公式サイトには「サービスは1回あたり11,000円（税込）以上で承ります（加盟店によって異なる場合があります）」「土日・祝日・その他の休業日及び夜間の作業は、お受けできない場合や標準料金に加えて追加の費用が発生する場合があります」と記載されています。",
        src: "https://www.duskin.jp/servicemaster/water/sm000090/",
        checked: "2026-11-16",
      },
      {
        q: "仕上がりに満足できなかった場合はどうなりますか？",
        a: "公式の「満足の保証」では、品質が充分でなかった場合はやり直しに対応すると記載されています（サービス実施日を含む3日以内・土日祝を除く）。",
        src: "https://www.duskin.jp/manzoku/servicemaster/",
        checked: "2026-10-25",
      },
      {
        q: "作業中の事故に備えた保険はありますか？",
        a: "公式のよくある質問に「万一の場合に備えて損害賠償責任保険に加入」と記載されています。",
        src: "https://www.duskin.jp/faq/detail.aspx?id=634",
        checked: "2026-10-25",
      },
    ],
  },
};

// 2026-11-16: ダスキンハブの料金表を公式（sm000010/70/80/90/100/170）で再確認し全行一致。表示日はハブだけ更新（BRAND_PRICES.duskin.checkedAt は店舗ページ1,197頁に出るため据え置き）
const DUSKIN_HUB_CHECKED = "2026-11-16";

// 2026-12-24: おそうじ本舗ハブの料金表を公式の各サービスページで再確認し全6行一致。表示日はハブだけ更新（BRAND_PRICES.honpo.checkedAt は店舗ページに出るため据え置き）
const HONPO_HUB_CHECKED = "2026-12-24";

// 2026-12-24: 標準料金の表（6行）に無いメニューと通年セットの公式料金（税込）。ハブだけに出す
const HONPO_MORE_PRICES: [string, string, string][] = [
  ["洗面台", "9,350円／式（浴室とのセット 28,050円）", "https://www.osoujihonpo.com/house-cleaning/water/lavatory/"],
  ["浴室乾燥機", "11,000円／式（浴室とのセット 27,500円）", "https://www.osoujihonpo.com/campaign/yearend-oosouji/"],
  ["レンジフード・換気扇＋キッチンのセット", "36,300円／式", "https://www.osoujihonpo.com/house-cleaning/kitchen/fan/"],
  ["縦型洗濯機", "12,100円／台（完全分解洗浄は＋11,000円）", "https://www.osoujihonpo.com/house-cleaning/washer/top/"],
  ["追い焚き配管（風呂釜）の除菌", "25,300円／式", "https://www.osoujihonpo.com/house-cleaning/water/pipe/"],
  ["ガラス・サッシ（10㎡まで）", "11,000円", "https://www.osoujihonpo.com/campaign/yearend-oosouji/"],
  ["エアコンの追加メニュー", "完全分解洗浄 8,800円／防カビチタンコーティング 3,300円／室外機 5,500円（各1台・東芝とダイキンの完全分解洗浄は12,100円で対応店舗が限られる）", "https://www.osoujihonpo.com/house-cleaning/aircon/wall/"],
];

// 2026-12-24: 大掃除キャンペーン（公式 /campaign/yearend-oosouji/）。オフピーク割は 2027-01-06〜01-31 の作業でさらに2,200円引き＝期間が終わったらこの節ごと外す
const HONPO_YEAREND_SETS: [string, string, string, string][] = [
  ["大そうじ完全制覇セット", "浴室・キッチン・換気扇", "50,600円", "48,400円"],
  ["まるごとセット（お掃除機能なし）", "エアコン・室外機・防カビチタンコーティング", "19,800円", "17,600円"],
  ["まるごとセット（お掃除機能付き）", "エアコン・室外機・防カビチタンコーティング", "29,700円", "27,500円"],
  ["がんこ汚れ一掃セット（お掃除機能なし）", "エアコン・換気扇", "29,700円", "27,500円"],
  ["がんこ汚れ一掃セット（お掃除機能付き）", "エアコン・換気扇", "39,600円", "37,400円"],
  ["浴室・洗面台攻略セット", "浴室・浴室乾燥機・洗面台・鏡の水アカ除去", "35,750円", "33,550円"],
  ["福招きセット", "キッチンか浴室・トイレ・玄関床", "36,300円", "34,100円"],
  ["難所撃退セット（お掃除機能なし）", "エアコン・換気扇・窓ガラス", "40,700円", "38,500円"],
  ["難所撃退セット（お掃除機能付き）", "エアコン・換気扇・窓ガラス", "50,600円", "48,400円"],
];

// 2026-12-24: おそうじ革命の新店舗（公式お知らせ 2026-12-21 公開の表記どおり・開業日順）。providers.json に載せた店舗は次の確認時にここから外す
const KAKUMEI_NEW_STORES: [string, string, string][] = [
  ["板橋赤塚店", "板橋区、練馬区、杉並区、豊島区", "2026年12月18日"],
  ["福岡和白店", "福岡市、福津市、宗像市、新宮町", "2026年12月26日"],
  ["広島安佐北可部店", "広島市、廿日市市、安芸高田市、岩国市", "2026年12月27日"],
  ["倉敷中庄店", "岡山市、倉敷市、総社市、玉野市", "2026年12月27日"],
  ["柏豊四季台店", "柏市、松戸市、野田市、流山市", "2026年12月27日"],
  ["浦添港川店", "那覇市、宜野湾市、浦添市、沖縄市", "2026年12月27日"],
  ["寄居鉢形店", "前橋市、高崎市、川越市、所沢市", "2026年12月27日"],
  ["足立小台店", "足立区、葛飾区、荒川区、江戸川区", "2027年1月2日"],
  ["相模原千代田店", "町田市、横浜市、川崎市、相模原市", "2027年1月2日"],
  ["札幌大谷地店", "札幌市、千歳市、北広島市、江別市", "2027年1月2日"],
  ["鶴見東寺尾店", "横浜市、藤沢市、平塚市、茅ヶ崎市", "2027年1月2日"],
  ["古賀中央店", "古賀市、北九州市、直方市、飯塚市", "2027年1月2日"],
  ["須恵店", "福岡市、春日市、太宰府市、筑紫野市", "2027年1月5日"],
  ["豊橋潮崎店", "豊橋市、豊川市、蒲郡市、新城市", "2027年1月5日"],
  ["神立店", "水戸市、つくば市、ひたちなか市、鹿嶋市", "2027年1月5日"],
  ["秋田八橋店", "秋田市、横手市、大仙市、仙北市", "2027年1月5日"],
  ["駒込中里店", "北区、千代田区、新宿区、港区", "2027年1月5日※"],
  ["東福島店", "郡山市、福島市、南相馬市、相馬市", "2027年1月13日"],
  ["各務原蘇原店", "岐阜市、大垣市、各務原市、多治見市", "2027年1月13日※"],
];

// title・h1 だけで両表記を出すブランド（本文の表記は公式の b.name のまま）
const HEADING_NAME: Record<string, string> = {
  osoujikakumei: "おそうじ革命（お掃除革命）",
};

const BRAND_KEY: Record<string, string> = {
  osoujihonpo: "honpo",
  duskin: "duskin",
  osoujikakumei: "kakumei",
};

const PREF_ORDER = [
  "hokkaido","aomori","iwate","miyagi","akita","yamagata","fukushima","ibaraki","tochigi","gunma",
  "saitama","chiba","tokyo","kanagawa","niigata","toyama","ishikawa","fukui","yamanashi","nagano",
  "gifu","shizuoka","aichi","mie","shiga","kyoto","osaka","hyogo","nara","wakayama",
  "tottori","shimane","okayama","hiroshima","yamaguchi","tokushima","kagawa","ehime","kochi","fukuoka",
  "saga","nagasaki","kumamoto","oita","miyazaki","kagoshima","okinawa",
];

export async function generateStaticParams() {
  return Object.keys(BRANDS).map((brand) => ({ brand }));
}

export async function generateMetadata({ params }: { params: Promise<{ brand: string }> }): Promise<Metadata> {
  const { brand } = await params;
  const b = BRANDS[brand];
  if (!b) return {};
  const stores = list.filter((p) => p.brand === BRAND_KEY[brand]);
  const hasGuide = Boolean(BRAND_GUIDE[brand]);
  return withPageSocial({
    title: hasGuide
      ? `${HEADING_NAME[brand] ?? b.name}の店舗一覧（全国${stores.length.toLocaleString("ja-JP")}店舗）・料金・対応エリア｜クリーンナビ`
      : `${b.name}の店舗一覧・対応エリア検索（全国${stores.length}店舗）｜クリーンナビ`,
    // おそうじ本舗だけ: 「おそうじ本舗」表示313・ハブ22.6位でクリック0（2026-10-30）→ description に店舗数・標準料金・電話の答え（title は 10/26 変更のため不変）
    description:
      brand === "osoujihonpo"
        ? `おそうじ本舗の店舗一覧（全国${stores.length.toLocaleString("ja-JP")}店舗・47都道府県）と公式の標準料金（エアコン壁掛け14,300円・キッチン/浴室19,800円・税込）。都道府県から近くの店舗の電話番号・営業時間・公式クチコミを確認できます（本部 0120-24-1000）。`
        : brand === "osoujikakumei"
        ? `おそうじ革命（お掃除革命）の店舗一覧（全国${stores.length}店舗）と公式の全国一律料金（エアコン壁掛け9,980円・お掃除機能付き18,700円・キッチン/浴室/レンジフード17,930円・トイレ8,250円・税込）。都道府県から近くの店舗の所在地・対応エリアを確認できます。`
        : brand === "duskin"
        ? // 2026-11-16: 「ダスキン 店舗一覧」40@8.5 向け。本舗・革命と同じく description に店舗数と公式の標準料金の答え（title は不変）
          `ダスキン サービスマスターの店舗一覧（全国${stores.length.toLocaleString("ja-JP")}店舗・47都道府県）と公式の標準料金（エアコン壁掛け15,400円・キッチン20,680円・浴室22,000円・トイレ10,340円・税込）。公式の拠点数は1,222拠点（2026年3月末）。`
        : `${b.name}の全国${stores.length}店舗を都道府県別に検索できます。公式サイトで所在を確認した店舗のみを対象に、所在地・対応エリア・公式評価を確認日を明記して掲載しています。`,
    alternates: { canonical: `https://cleaning-choices.com/brand/${brand}/` },
  });
}

export default async function BrandPage({ params }: { params: Promise<{ brand: string }> }) {
  const { brand } = await params;
  const b = BRANDS[brand];
  if (!b) return null;
  const stores = list.filter((p) => p.brand === BRAND_KEY[brand]);
  const byPref = new Map<string, Provider[]>();
  for (const s of stores) {
    if (!byPref.has(s.pref)) byPref.set(s.pref, []);
    byPref.get(s.pref)!.push(s);
  }
  const rated = stores
    .filter((s) => typeof s.rating_official === "number" && (s.review_count_official ?? 0) >= 50)
    .sort((x, y) => y.rating_official! - x.rating_official! || (y.review_count_official ?? 0) - (x.review_count_official ?? 0))
    .slice(0, 6);

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: "https://cleaning-choices.com/" },
      { "@type": "ListItem", position: 2, name: `${b.name}の店舗一覧`, item: `https://cleaning-choices.com/brand/${brand}/` },
    ],
  };
  // 2026-10-09: Organization→Brand。サイト運営者のOrganization(layout)と同じ頁に2個目のOrganizationが出ていたため
  const org = {
    "@context": "https://schema.org",
    "@type": "Brand",
    name: b.name,
    description: b.description,
    url: `https://cleaning-choices.com/brand/${brand}/`,
  };
  const guide = BRAND_GUIDE[brand];
  const prices = brand === "osoujikakumei" ? KAKUMEI_HUB_PRICES : BRAND_PRICES[BRAND_KEY[brand]];
  const prefsShown = PREF_ORDER.filter((pref) => byPref.has(pref));
  // 2026-10-28: 「おそうじ本舗 口コミ／評判」向けに、公式店舗ページのクチコミ評価の集計（当サイトが公式で確認した値の件数のみ。独自評価ではない）をFAQに足す
  const faqs = guide ? [...guide.faq] : [];
  if (brand === "osoujihonpo") {
    const withRating = stores.filter((s) => typeof s.rating_official === "number");
    const high = withRating.filter((s) => s.rating_official! >= 4.5).length;
    const reviews = withRating.reduce((n, s) => n + (s.review_count_official ?? 0), 0);
    const checked = Array.from(new Set(stores.map((s) => s.rating_checked_at).filter(Boolean) as string[])).sort();
    const checkedLabel = checked.length > 1 ? `${checked[0]}〜${checked[checked.length - 1]}` : (checked[0] ?? "");
    faqs.push({
      q: "おそうじ本舗の口コミ・評判はどこで確認できますか？",
      a: `公式サイトの各店舗ページに、利用者のクチコミ（5段階評価と件数）が店舗ごとに掲載されています。当サイトが公式で確認した時点（${checkedLabel}）では、全${stores.length.toLocaleString("ja-JP")}店のうち評価が表示されている店舗は${withRating.length.toLocaleString("ja-JP")}店（クチコミ合計${reviews.toLocaleString("ja-JP")}件）、そのうち評価4.5以上は${high.toLocaleString("ja-JP")}店でした。評価は店舗ごとに違うため、依頼する店舗のページでご確認ください（このページの「公式サイト評価の高い店舗」は公式の値を並べたもので、当サイト独自の評価ではありません）。`,
      src: "https://www.osoujihonpo.com/shop/",
      checked: checkedLabel,
    });
  }
  const faqLd = guide
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }
    : null;

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
      {faqLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />}
      <section className="bg-gradient-to-r from-primary to-secondary text-primary-content py-14">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">{HEADING_NAME[brand] ?? b.name}の店舗一覧{guide ? "・料金・特徴" : "・特徴"}</h1>
          <p className="text-sm opacity-90">
            公式サイトで確認した全国{stores.length}店舗を都道府県別に掲載しています
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 pt-6">
        <nav className="breadcrumbs" aria-label="パンくず">
          <ol>
            <li><a href="/">ホーム</a></li>
            <li>{b.name}</li>
          </ol>
        </nav>
      </div>

      {guide && prices && (
        <section className="container mx-auto px-4 pt-8 max-w-4xl" aria-label="要点">
          <div className="card p-6 border border-gray-200">
            <h2 className="text-xl font-bold text-ink mb-3">{b.name}の要点（店舗数・料金・探し方）</h2>
            <ul className="text-sm text-ink-soft leading-relaxed space-y-2 mb-4">
              <li>・名称: {guide.officialName}</li>
              <li>
                ・当サイト掲載の店舗: <strong>全国{stores.length.toLocaleString("ja-JP")}店舗・{prefsShown.length}都道府県</strong>（公式サイトで所在を確認した店舗のみ）。
                <a href="#pref-index" className="underline text-primary">都道府県から探す</a>
              </li>
              {/* 2026-11-14: 「おそうじ革命 評判」向け。第三者調査（オリコン 2026年）の順位を要点で先に答える。詳細と出典は FAQ */}
              {brand === "osoujikakumei" && (
                <li>
                  ・評判（第三者の調査）: オリコン顧客満足度調査「2026年 ハウスクリーニング」で<strong>総合3位（79.4点）</strong>・コストパフォーマンス4位（79.6点）。公式サイトの「コストパフォーマンス6年連続第1位」は2020〜2025年の結果です（
                  <a href="https://life.oricon.co.jp/rank-house-cleaning/" target="_blank" rel="noopener noreferrer" className="underline text-primary">オリコン</a>・2026-11-14確認）。GMO顧客満足度ランキング（2025年7〜9月調査）では総合6位・コストパフォーマンス1位（
                  <a href="https://r-portal.gmo-research.ai/ranking/columns/about-osoujikakumei/" target="_blank" rel="noopener noreferrer" className="underline text-primary">GMOリサーチ&amp;AI</a>・2026-12-24確認）。
                  <a href="#faq" className="underline text-primary">口コミの確認先</a>
                </li>
              )}
              {/* 2026-12-24: 公式の店舗数（当サイトの掲載数と時点が違う）と新店の案内 */}
              {brand === "osoujikakumei" && (
                <li>
                  ・公式の店舗数: <strong>469店舗</strong>（2026年9月時点。
                  <a href="https://www.osoujikakumei.jp/company/numbers" target="_blank" rel="noopener noreferrer" className="underline text-primary">運営会社の公表値</a>・2026-12-24確認）。当サイトの{stores.length.toLocaleString("ja-JP")}店舗は、公式サイトで所在を確認できた店舗の数です。2026年12月〜2027年1月に開店する19店舗は
                  <a href="#new-stores" className="underline text-primary">下の一覧</a>をご覧ください
                </li>
              )}
              {/* 2026-11-16: 「ダスキン 店舗一覧」向け。当サイトの掲載数と公式の拠点数（数え方が違う）を出典つきで並べる */}
              {brand === "duskin" && (
                <li>
                  ・公式の拠点数: サービスマスター <strong>1,222拠点</strong>（2026年3月末現在・国内。公式の注記では拠点数は事業加盟数で、複数の事業を兼ねる店舗があるため実際の店舗数とは異なります。
                  <a href="https://www.duskin.co.jp/company/business/cleancare/" target="_blank" rel="noopener noreferrer" className="underline text-primary">株式会社ダスキン 事業内容</a>・2026-11-16確認）。当サイトの{stores.length.toLocaleString("ja-JP")}店舗は、公式の店舗一覧で所在を確認できた店舗の数です
                </li>
              )}
              {/* 2026-12-24: 年末年始の窓口（公式 12/17 のお知らせ） */}
              {brand === "osoujihonpo" && (
                <li>
                  ・年末年始の受付: 電話での見積もり・問い合わせは<strong>2026年12月26日（土）17時が最終受付</strong>、2027年1月4日（月）9時に再開。店舗ごとの作業日は店舗に直接確認（
                  <a href="https://www.osoujihonpo.com/info/news/2026-1217-01/" target="_blank" rel="noopener noreferrer" className="underline text-primary">公式のお知らせ</a>・2026-12-24確認）
                </li>
              )}
              {brand === "osoujihonpo" && (
                <li>
                  ・キャンセル: 作業日前3日以内は料金が発生する場合あり。支払いは作業後に現金・クレジットカード・電子決済（一部店舗は現金以外に非対応）。
                  <a href="#faq" className="underline text-primary">条件の詳細</a>
                </li>
              )}
              <li>
                ・公式の店舗検索:{" "}
                <a href={guide.officialStoreUrl} target="_blank" rel="noopener noreferrer" className="underline text-primary">{guide.officialStoreLabel}</a>
              </li>
            </ul>
            <h3 className="font-bold text-ink mb-2">{b.name}の標準料金（公式サイト記載・税込）</h3>
            <table className="table">
              <tbody>
                {prices.rows.map(([k, v, u]) => (
                  <tr key={k}>
                    <th className="w-64">{k}</th>
                    <td>
                      {v}（<a href={u} target="_blank" rel="noopener noreferrer" className="underline text-primary">公式</a>）
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <ul className="text-xs text-muted mt-3 space-y-1">
              <li>・{brand === "duskin" ? DUSKIN_HUB_CHECKED : brand === "osoujihonpo" ? HONPO_HUB_CHECKED : prices.checkedAt}に{b.name}公式サイトで確認した{brand === "osoujikakumei" ? "全国一律の料金です。" : "ブランド共通の料金です。店舗ごとの料金は見積もりでご確認ください。"}</li>
              {brand === "duskin" && (
                <li>
                  ・エアコンの複数台料金（同一世帯）: 壁掛け 2台セット25,300円・3台目から1台12,650円、お掃除機能付き 2台セット47,300円・3台目から1台23,650円、お掃除機能なし1台＋付き1台 36,300円（
                  <a href="https://www.duskin.jp/servicemaster/spot/sm000010/" target="_blank" rel="noopener noreferrer" className="underline text-primary">公式</a>・{DUSKIN_HUB_CHECKED}確認）
                </li>
              )}
              {/* 本舗ハブは大掃除キャンペーンの表を別に出すため、「キャンペーン価格は掲載していません」の注記（店舗ページ用）は出さない */}
              {prices.notes.filter((n) => !(brand === "osoujihonpo" && n.includes("キャンペーン価格は掲載していません"))).map((n) => (
                <li key={n}>・{n}</li>
              ))}
              {brand === "osoujihonpo" && (
                <li>
                  ・公式サイトの通常価格（税込）です。2027年1月6日〜31日の作業を対象にしたセット価格は
                  <a href="#yearend" className="underline text-primary">大掃除キャンペーンの表</a>をご覧ください。
                </li>
              )}
              {/* 2026-12-04: 割引の要約（詳細と併用の注意は検証ページ・FAQ） */}
              {brand === "osoujikakumei" && (
                <li>
                  ・割引: エアコン2台目以降は1台につき最大2,000円引き。水回りメニューと同時注文でエアコン2,000円引き（2027年3月31日受付分まで・公式の対象見積りフォーム限定）、子育て支援割・ペット割・シルバー割（各3%OFF）もあります（併用の可否は公式の記載が分かれるため予約時に確認。
                  <a href="https://www.osoujikakumei.jp/news/archives/201" target="_blank" rel="noopener noreferrer" className="underline text-primary">公式</a>・2026-12-24確認）。
                  <a href="/review/osoujikakumei/" className="underline text-primary">割引と条件の詳細</a>
                </li>
              )}
            </ul>
          </div>
          <nav id="pref-index" className="mt-6" aria-label="都道府県から探す">
            <h2 className="text-lg font-bold text-ink mb-2">都道府県から{b.name}の店舗を探す</h2>
            <ul className="flex flex-wrap gap-2">
              {prefsShown.map((pref) => {
                const ps = byPref.get(pref)!;
                return (
                  <li key={pref}>
                    <a href={`#pref-${pref}`} className="badge badge-outline">
                      {ps[0].pref_ja}（{ps.length}）
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </section>
      )}

      <section className="container mx-auto px-4 py-8 max-w-4xl">
        <PartnerShot slug={brand} name={b.name} />
        <div className="card p-6">
          <h2 className="text-xl font-bold text-ink mb-3">{b.name}とは</h2>
          <p className="text-sm text-ink-soft leading-relaxed mb-4">{b.description}</p>
          <div className="flex flex-wrap gap-2">
            {b.features.map((f) => (
              <span key={f} className="badge badge-outline">{f}</span>
            ))}
          </div>
          <p className="text-xs text-muted mt-4">
            掲載店舗は{b.name}公式サイトで所在を確認した店舗のみです（各店舗ページに出典・確認日を記載しています）。最新の営業状況・料金は、ご利用前に公式サイトまたは店舗にてご確認ください。
          </p>
        </div>
        {brand === "osoujikakumei" && (
          <p className="text-sm mt-4">
            料金・保証・キャンセル規定は
            <a href="/review/osoujikakumei/" className="text-primary underline decoration-primary/30 underline-offset-2 font-bold">おそうじ革命の口コミ・評判を公式情報で検証したページ</a>
            にまとめています。
          </p>
        )}
        {brand === "duskin" && (
          <p className="text-sm mt-4">
            このページは店舗一覧です。ダスキン本部の公式サイトで申し込むサービスの料金・やり直しの保証・申込み方法は
            <a href="/review/duskin/" className="text-primary underline decoration-primary/30 underline-offset-2 font-bold">ダスキン サービスマスターの口コミ・評判を公式情報で検証したページ</a>
            に、加盟店の株式会社ナックが運営する別の窓口は
            <a href="/review/nac-duskin/" className="text-primary underline decoration-primary/30 underline-offset-2 font-bold">ナックダスキンの検証ページ</a>
            にまとめています。
          </p>
        )}
        {brand === "osoujikakumei" && <KakumeiAffiliateCTA variant="text1" banner />}
        {brand === "osoujihonpo" && <HonpoAffiliateCTA banner />}
      </section>

      {brand === "osoujihonpo" && (
        <section className="container mx-auto px-4 pb-8 max-w-4xl" id="yearend">
          <div className="card p-6">
            <h2 className="text-xl font-bold text-ink mb-3">おそうじ本舗の大掃除キャンペーン（2027年1月の作業）</h2>
            <p className="text-sm text-ink-soft leading-relaxed mb-3">
              公式の「大掃除キャンペーン」のセット価格（税込）です。公式の表示価格は2026年内の作業を対象にしたもので、2027年1月6日〜31日の作業を指定すると「オフピーク割」でさらに2,200円引きになります。1月1日〜5日と2月以降の作業の価格は、公式のページに記載がありません。申込時に「オフピーク割」の選択（電話の場合は希望の申し出）が必要です。
            </p>
            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr><th>セット</th><th>内容</th><th>公式の表示価格（2026年内の作業・終了）</th><th>1月6日〜31日の作業（当サイト計算）</th></tr>
                </thead>
                <tbody>
                  {HONPO_YEAREND_SETS.map(([name, content, price, off]) => (
                    <tr key={name}>
                      <th>{name}</th>
                      <td>{content}</td>
                      <td className="whitespace-nowrap">{price}</td>
                      <td className="whitespace-nowrap">{off}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="text-sm text-ink-soft leading-relaxed mt-3 space-y-1">
              <li>・オフピーク割の対象はこのキャンペーンのセットのみで、単品のサービスは対象外</li>
              <li>・セット内のエアコンは、2台以上の注文で1台あたりの料金が下がる「まとめ割」の対象外</li>
              <li>
                ・公式サイトの見積もり依頼で使えた歳末感謝クーポン（2,200円引き）は、2026年12月25日で利用期限が終わりました。期限までに使った場合の対象は2027年3月末までの作業で、オフピーク割と併用可と案内されています（
                <a href="https://www.osoujihonpo.com/info/news/2026-1210-01/" className="underline text-primary" target="_blank" rel="noopener noreferrer">公式のお知らせ</a>）
              </li>
            </ul>
            <h3 className="font-bold text-ink mt-6 mb-2">その他のメニューとセットの通常価格（公式サイト記載・税込）</h3>
            <table className="table">
              <tbody>
                {HONPO_MORE_PRICES.map(([k, v, u]) => (
                  <tr key={k}>
                    <th className="w-64">{k}</th>
                    <td>
                      {v}（<a href={u} target="_blank" rel="noopener noreferrer" className="underline text-primary">公式</a>）
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-xs text-muted mt-3">
              出典：
              <a href="https://www.osoujihonpo.com/campaign/yearend-oosouji/" className="underline" target="_blank" rel="noopener noreferrer">おそうじ本舗「大掃除キャンペーン」</a>
              （2027-01-01確認）と各サービスページ（{HONPO_HUB_CHECKED}確認）。サービス内容と価格は予告なく変更する場合があると記載されています。
            </p>
          </div>
        </section>
      )}

      {brand === "osoujikakumei" && (
        <section className="container mx-auto px-4 pb-8 max-w-4xl" id="flow">
          <div className="card p-6">
            <h2 className="text-xl font-bold text-ink mb-3">おそうじ革命の予約・申込の流れ（公式）</h2>
            <p className="text-sm text-ink-soft leading-relaxed mb-3">
              申込は公式サイトの専用フォームか電話（本部 0120-963-933）です。公式「初めての方へ」の流れは次の6段階です。
            </p>
            <ol className="text-sm text-ink-soft leading-relaxed list-decimal pl-5 space-y-1">
              <li>お問い合わせ：サービス内容・希望日程・作業箇所の状況を伝える</li>
              <li>料金の案内：作業内容によっては無料の訪問見積り（現地調査）が入る</li>
              <li>予約確定：見積り内容に納得したら確定</li>
              <li>作業当日：担当スタッフが予約時間に訪問し、作業内容を再確認</li>
              <li>作業開始（基本1名・内容により人数を調整）</li>
              <li>完了確認・支払い：仕上がりを一緒に確認してから支払う</li>
            </ol>
            <ul className="text-sm text-ink-soft leading-relaxed mt-3 space-y-1">
              <li>・予約は依頼日から半年先までが目安。翌日の予約も空き状況しだい</li>
              {/* 2026-12-14: 「おそうじ革命 口コミ／評判」上位3件がそろって「予約が取りにくい」を挙げていたため、公式FAQの答えを1行 */}
              <li>・予約の取りやすい時期：公式FAQは「比較的9～10月、1～2月のご予約が取りやすい傾向」。エアコンは冷房を使う6〜8月が大変混み合うと記載</li>
              <li>・作業日前日などの事前連絡は行っていない（公式FAQ）</li>
              {/* 2026-12-24: 公式 12/23 のお知らせ。割引・申込みへの影響の詳細は検証ページ側 */}
              <li>
                ・年末年始：本部は2026年12月30日（水）〜2027年1月3日（日）が休業、1月4日（月）から通常営業。店舗ごとの休業日は店舗に直接確認（
                <a href="https://www.osoujikakumei.jp/news/archives/208" className="underline text-primary" target="_blank" rel="noopener noreferrer">公式のお知らせ</a>・2026年12月24日確認）
              </li>
              <li>・支払い：一般家庭は現金・クレジットカード・電子マネー・交通系IC・各種ポイント（PayPayなどのバーコード決済にも対応と記載）。対応する決済方法は店舗により異なるため事前に確認が必要</li>
              <li>・最低出張料金は7,700円（作業料金がこれを下回る場合は差額を請求）。夕方〜夜の作業は時間外料金がかかる場合あり</li>
            </ul>
            <p className="text-xs text-muted mt-3">
              出典：
              <a href="https://www.osoujikakumei.jp/support/first-time" className="underline" target="_blank" rel="noopener noreferrer">おそうじ革命「初めての方へ」</a>・
              <a href="https://www.osoujikakumei.jp/support/faq/" className="underline" target="_blank" rel="noopener noreferrer">よくある質問</a>・
              <a href="https://www.osoujikakumei.jp/price/" className="underline" target="_blank" rel="noopener noreferrer">料金</a>（2026年12月24日確認）
            </p>
          </div>
        </section>
      )}

      {brand === "osoujikakumei" && (
        <section className="container mx-auto px-4 pb-8 max-w-4xl" id="new-stores">
          <div className="card p-6">
            <h2 className="text-xl font-bold text-ink mb-3">おそうじ革命の新店舗（2026年12月〜2027年1月開店の19店舗）</h2>
            <p className="text-sm text-ink-soft leading-relaxed mb-3">
              公式が2026年12月21日に発表した新店舗です。開業日より前の予約も受け付け、開業した店舗では期間限定のキャンペーンを行うと案内されています（内容は各店舗のページで確認）。このページの都道府県別の一覧にはまだ含まれていません。
            </p>
            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr><th>店舗</th><th>対応エリア（公式の記載）</th><th>開業日</th></tr>
                </thead>
                <tbody>
                  {KAKUMEI_NEW_STORES.map(([name, area, open]) => (
                    <tr key={name}>
                      <th>{name}</th>
                      <td>{area}</td>
                      <td className="whitespace-nowrap">{open}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-muted mt-3">
              出典：
              <a href="https://www.osoujikakumei.jp/news/archives/207" className="underline" target="_blank" rel="noopener noreferrer">おそうじ革命「12月～1月 新たに19店舗開店します」</a>（2026年12月24日確認）。※の2店舗は、公式の表記が「2026年1月」です。告知の内容（2026年12月から2027年1月の開店）から、2027年1月の誤記とみられます。
            </p>
          </div>
        </section>
      )}

      {rated.length > 0 && (
        <section className="container mx-auto px-4 pb-8 max-w-4xl">
          <h2 className="text-xl font-bold text-ink mb-2">公式サイト評価の高い{b.name}の店舗</h2>
          <p className="text-xs text-muted mb-4">公式サイト掲載のレビュー集計（50件以上）を評価順に表示しています。当サイトが独自に集計した評価ではありません。</p>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {rated.map((s) => (
              <a key={s.slug} href={`/provider/${s.slug}/`} className="card p-4 block">
               <div className="cn-store-row">
                <StoreBrandShot brand={s.brand} name={b.name} compact />
                <div>
                <p className="text-sm font-bold text-ink">{s.name}</p>
                <p className="text-xs text-muted mt-1">{s.pref_ja}</p>
                <p className="text-xs text-primary mt-1">
                  公式評価 {s.rating_official!.toFixed(2)}（{s.review_count_official}件）
                </p>
                </div>
               </div>
              </a>
            ))}
          </div>
        </section>
      )}

      <section className="container mx-auto px-4 pb-14 max-w-5xl">
        <h2 className="text-xl font-bold text-ink mb-4">都道府県別の{b.name}店舗一覧</h2>
        <div className="space-y-6">
          {PREF_ORDER.filter((pref) => byPref.has(pref)).map((pref) => {
            const ps = byPref.get(pref)!;
            return (
              <div key={pref} id={`pref-${pref}`}>
                <h3 className="font-bold text-ink-soft mb-2">
                  <a href={prefPageHref(ps[0].pref_ja)} className="hover:text-primary">{ps[0].pref_ja}</a>
                  <span className="text-xs text-muted font-normal">（{ps.length}店舗）</span>
                </h3>
                <ul className="flex flex-wrap gap-x-4 gap-y-1">
                  {ps.map((s) => (
                    <li key={s.slug}>
                      <a href={`/provider/${s.slug}/`} className="text-sm text-primary underline decoration-primary/30 underline-offset-2">
                        {s.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        {guide && (
          <div className="mt-10" id={brand === "osoujikakumei" || brand === "osoujihonpo" ? "faq" : undefined}>
            <h2 className="text-xl font-bold text-ink mb-4">{b.name}についてよくある質問</h2>
            <div className="space-y-4">
              {faqs.map((f) => (
                <div key={f.q} className="card p-5">
                  <h3 className="font-bold text-ink mb-2">{f.q}</h3>
                  <p className="text-sm text-ink-soft leading-relaxed">{f.a}</p>
                  <p className="text-xs text-muted mt-2">
                    出典: <a href={f.src} target="_blank" rel="noopener noreferrer" className="underline text-primary">{f.src.includes("oricon.co.jp") ? "オリコン顧客満足度調査（life.oricon.co.jp）" : <>{b.name}公式サイト</>}</a>（{f.checked}確認）
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
        <div className="alert alert-info mt-8">
          <p className="text-sm">
            ご依頼の前には、2〜3社から相見積もりを取ることをおすすめします。他ブランドとの比較は
            <a href="/ranking/" className="underline text-primary">比較ランキング</a>・お住まいの地域の全店舗は
            <a href="/areas/" className="underline text-primary">地域から探す</a>をご覧ください。
          </p>
        </div>
      </section>
    </main>
  );
}

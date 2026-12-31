import Link from "next/link";
import { Metadata } from "next";
import {Sparkles, DollarSign, TrendingUp, Info } from "lucide-react";
import { withPageSocial } from "../siteOpenGraph";
import { PriceTopAnswer } from "../components/OosoujiPriceAnswer";
import { CHECKED_GROUPS, COMPANY_COUNT, EXCLUDED, PRICE_RANGES as R, SET_CHECKED, SET_ROWS, setRate, type Range } from "../data/priceRanges";

export const metadata: Metadata = withPageSocial({
  title: "ハウスクリーニング料金相場一覧【エアコン・浴室・キッチン】 | クリーンナビ",
  description:
    "ハウスクリーニングの料金相場をエアコン・浴室・キッチン別に掲載しています。料金が変わる6つの要因（作業範囲・汚れ・設備・地域・時期・オプション）と、セット割引や閑散期の利用など費用を抑える方法をご説明します。",
  alternates: {
    canonical: "https://cleaning-choices.com/price/",
  },
});

const yen = (n: number) => n.toLocaleString("ja-JP");
const jpDate = (d: string) => {
 const [y, m, day] = d.split("-").map(Number);
 return `${y}年${m}月${day}日`;
};
const RATES = SET_ROWS.map(setRate);

// 2026-12-31: 出典のない相場の幅をやめ、各社の公式料金データ（app/data/servicePrices.json）の集計に差し替え。集計できない項目（ガスコンロ単独など）は載せない
const PRICE_DATA: { service: string; category: string; prices: { type: string; range: Range }[]; notes: string }[] = [
 {
 service: "エアコンクリーニング",
 category: "aircon",
 prices: [
 {type: "壁掛けエアコン（お掃除機能なし・1台）", range: R.airconWall},
 {type: "壁掛けエアコン（お掃除機能付き・1台）", range: R.airconAuto},
 {type: "天井埋込エアコン（家庭用・お掃除機能なし・1台）", range: R.airconCeiling},
 ],
 notes: "※2台目以降の割引を設けている業者があります。ワンヒッターは、5〜7月と12月は1台・1か所あたり3,300円が加算されると公式サイトに記載しています（2026年12月31日確認）。",
 },
 {
 service: "浴室クリーニング",
 category: "bathroom",
 prices: [
 {type: "浴室のみ", range: R.bath},
 ],
 notes: "※浴室の広さで追加料金が発生する業者があります。洗面所・トイレと合わせた料金は、下の「セット料金と単品合計の比較」をご覧ください。",
 },
 {
 service: "キッチンクリーニング",
 category: "kitchen",
 prices: [
 {type: "キッチン（換気扇を除く）", range: R.kitchen},
 {type: "レンジフード", range: R.rangehood},
 ],
 notes: "※キッチンはI型など各社の基本の区分の料金です。L型・アイランド型や間口の広いキッチンは追加料金になる業者があります。",
 },
];

// 料金に影響する要因
const PRICE_FACTORS = [
 {
 title: "作業範囲",
 description: "清掃する箇所が多いほど料金は高くなります。セットプランで割引になる場合があります。",
 icon: "",
 },
 {
 title: "汚れの程度",
 description: "長期間蓄積した汚れは、追加料金が発生する場合があります。",
 icon: "",
 },
 {
 title: "設備の種類",
 description: "お掃除機能付きエアコンや特殊な設備は、通常より料金が高くなります。",
 icon: "",
 },
 {
 title: "地域",
 description: "都市部は地方よりやや高めの傾向があります。交通費が別途かかる場合もあります。",
 icon: "",
 },
 {
 title: "時期",
 description: "エアコンは夏前、大掃除シーズンは繁忙期で料金が上がることがあります。",
 icon: "",
 },
 {
 title: "オプション",
 description: "防カビコート、抗菌処理などのオプションは別途料金がかかります。",
 icon: "",
 },
];

export default function PricePage() {
 return (
 <div className="min-h-screen bg-gray-50">

 {/* ページヘッダー */}
 <section className="bg-gradient-to-r from-green-600 to-green-700 text-white py-16">
 <div className="container mx-auto px-4">
 <div className="flex items-center gap-3 mb-4">
 <DollarSign className="w-12 h-12"/>
 <h1 className="text-4xl md:text-5xl font-bold">
 ハウスクリーニング料金相場
 </h1>
 </div>
 <p className="text-xl opacity-90 max-w-3xl">
 各サービスの料金相場をご説明します。業者選びの際の目安としてご活用ください。
 </p>
 </div>
 </section>

 {/* 2026-11-17 16:00 遅れ挽回: 「ハウスクリーニング 相場」向けに、相場の目安の前に大手3社の公式標準料金の早見表。2026-11-24 16:00 遅れ挽回: 場所別の答えの1段落とカビ取りの費用を追加し、全値を公式で再確認。2026-12-27 全値を公式で再確認（全一致）・ダスキンの1回あたりの受付下限を追記 */}
 <PriceTopAnswer checked="2026年12月27日" />

 {/* 料金相場一覧 */}
 <section className="py-12 bg-white">
 <div className="container mx-auto px-4">
 <div className="max-w-5xl mx-auto">
 <h3 className="text-3xl font-bold text-gray-900 text-center mb-6">
 サービス別料金相場
 </h3>
 <p className="text-gray-700 mb-8">
 当サイトが各社の公式料金ページで確認した料金を集計し、{COMPANY_COUNT}社の最安から最高までの幅と中央値を掲載しています。金額は税込で、1社に複数の区分がある場合は最も安い区分を使っています。
 </p>

 <div className="space-y-8">
 {PRICE_DATA.map((service, idx) =>(
 <div
 key={idx}
 className="bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-green-600 hover:shadow-lg transition"
 >
 <div className="flex items-center justify-between mb-6">
 <h4 className="text-2xl font-bold text-gray-900">
 {service.service}
 </h4>
 <Link
 href={`/services/${service.category}/`}
 className="text-green-600 hover:text-green-700 font-semibold text-sm"
 >
 業者を探す →
 </Link>
 </div>

 <div className="space-y-4 mb-6">
 {service.prices.map((item, i) =>(
 <div
 key={i}
 className="py-3 border-b last:border-b-0"
 >
 <div className="flex flex-wrap items-center justify-between gap-x-4">
 <div className="font-medium text-gray-900">{item.type}</div>
 <div className="text-xl font-bold text-green-600">{yen(item.range.min)}〜{yen(item.range.max)}円</div>
 </div>
 <p className="text-sm text-gray-700 mt-1">
 中央値 {yen(item.range.median)}円・{item.range.list.length}社の集計（{item.range.list.map((x) => `${x.company} ${yen(x.yen)}円`).join("、")}）
 </p>
 </div>
 ))}
 </div>

 <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded">
 <div className="flex items-start gap-2">
 <Info className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0"/>
 <p className="text-sm text-gray-700">{service.notes}</p>
 </div>
 </div>
 </div>
 ))}
 </div>

 <div className="mt-8 text-sm text-gray-700 space-y-2">
 <p className="font-bold text-gray-900">集計の元にした会社と確認日</p>
 <ul className="space-y-1">
 {CHECKED_GROUPS.map((g) => (
 <li key={g.date}>{jpDate(g.date)}確認：{g.companies.join("、")}</li>
 ))}
 </ul>
 <p>
 次の料金は集計に含めていません。見積もりサイトなどの「相場」表示（{EXCLUDED.market.join("、")}）、通常価格より安い特別価格の表示（{EXCLUDED.special.join("、")}の該当メニュー）、税込か税抜かの記載を確認できない料金（{EXCLUDED.tax.join("、")}の該当メニュー）、空室の清掃に限る料金（{EXCLUDED.vacant.join("、")}）です。
 </p>
 <p>
 出張費・駐車場代・諸経費が別にかかる業者や、対応地域が限られる業者を含みます。ご依頼の前に、各社の公式サイトで最新の料金をご確認ください。
 </p>
 </div>
 </div>
 </div>
 </section>

 {/* 料金に影響する要因 */}
 <section className="py-12 bg-gray-50">
 <div className="container mx-auto px-4">
 <div className="max-w-5xl mx-auto">
 <div className="flex items-center gap-2 mb-8 justify-center">
 <TrendingUp className="w-8 h-8 text-green-600"/>
 <h3 className="text-3xl font-bold text-gray-900">
 料金に影響する要因
 </h3>
 </div>

 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
 {PRICE_FACTORS.map((factor, idx) =>(
 <div
 key={idx}
 className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition"
 >
 <div className="text-4xl mb-3">{factor.icon}</div>
 <h4 className="text-lg font-bold text-gray-900 mb-2">
 {factor.title}
 </h4>
 <p className="text-gray-600 text-sm leading-relaxed">
 {factor.description}
 </p>
 </div>
 ))}
 </div>
 </div>
 </div>
 </section>

 {/* 費用を抑える方法 */}
 <section className="py-12 bg-white">
 <div className="container mx-auto px-4">
 <div className="max-w-4xl mx-auto">
 <h3 className="text-3xl font-bold text-gray-900 text-center mb-8">
 費用を抑える方法
 </h3>

 <div className="space-y-6">
 <div className="bg-gradient-to-r from-green-50 to-blue-50 border-l-4 border-green-600 p-6 rounded-lg">
 <h4 className="text-lg font-bold text-gray-900 mb-2">
 複数箇所をまとめて依頼
 </h4>
 <p className="text-gray-700">
 複数の箇所や台数をまとめると、単品の合計より安いセット料金になる業者があります。
 当サイトが公式料金を確認した{new Set(SET_ROWS.map((r) => r.company)).size}社・{SET_ROWS.length}通りの組み合わせでは、単品合計との差は{Math.min(...RATES)}〜{Math.max(...RATES)}%でした（{SET_CHECKED}確認）。
 </p>
 <h5 id="set-price" className="font-bold text-gray-900 mt-4 mb-2">セット料金と単品合計の比較（税込）</h5>
 <div className="overflow-x-auto">
 <table className="table table-sm text-sm bg-white">
 <thead>
 <tr>
 <th>組み合わせ</th>
 <th>業者</th>
 <th>単品の合計</th>
 <th>セット料金</th>
 <th>差</th>
 </tr>
 </thead>
 <tbody>
 {SET_ROWS.map((r) => (
 <tr key={r.combo + r.company}>
 <td>{r.combo}</td>
 <td>
 {r.company}（<a href={r.url} target="_blank" rel="nofollow noopener noreferrer" className="underline text-primary">公式</a>）
 </td>
 <td className="whitespace-nowrap">{yen(r.single)}円{r.from ? "〜" : ""}</td>
 <td className="whitespace-nowrap">{yen(r.set)}円{r.from ? "〜" : ""}</td>
 <td className="whitespace-nowrap">−{yen(r.single - r.set)}円（{setRate(r)}%）</td>
 </tr>
 ))}
 </tbody>
 </table>
 </div>
 <p className="text-xs text-gray-600 mt-2">
 差の割合は、各社の公式料金をもとに当サイトで計算しました。ミニメイド・サービスは、このほかに諸経費1,100円（税込）がかかります。おそうじ革命は、洗面所とトイレを合わせて1点と数えます。
 </p>
 </div>

 <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-l-4 border-blue-600 p-6 rounded-lg">
 <h4 className="text-lg font-bold text-gray-900 mb-2">
 閑散期に依頼する
 </h4>
 <p className="text-gray-700">
 エアコンクリーニングなら春・秋、大掃除なら1〜2月など、
 閑散期は料金が安く、予約も取りやすい傾向にあります。
 </p>
 </div>

 <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-600 p-6 rounded-lg">
 <h4 className="text-lg font-bold text-gray-900 mb-2">
 複数社から見積もりを取る
 </h4>
 <p className="text-gray-700">
 複数の業者から見積もりを取ることをおすすめします。料金だけでなく、
 サービス内容や保証、口コミも比較することが重要です。
 </p>
 </div>

 <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-l-4 border-yellow-600 p-6 rounded-lg">
 <h4 className="text-lg font-bold text-gray-900 mb-2">
 定期契約を検討
 </h4>
 <p className="text-gray-700">
 年2回などの定期契約をすると、1回あたりの料金が割引になる業者があります。
 長期的には費用を抑えられます。
 </p>
 </div>
 </div>
 </div>
 </div>
 </section>

 {/* CTA */}
 <section className="py-16 bg-gradient-to-r from-green-600 to-green-700">
 <div className="container mx-auto px-4 text-center">
 <h3 className="text-3xl font-bold text-white mb-4">
 料金相場を把握して業者を選ぶ
 </h3>
 <p className="text-xl text-white opacity-90 mb-8 max-w-2xl mx-auto">
 クリーンナビでは、各社の公式料金と対応エリアを比較できます。
 複数社の見積もりを比較したうえで、依頼先をお選びください。
 </p>
 <div className="flex gap-4 justify-center flex-wrap">
 <Link
 href="/services/aircon/"
 className="bg-white text-green-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition shadow-lg"
 >
 業者を探す
 </Link>
 <Link
 href="/"
 className="bg-green-800 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-900 transition shadow-lg"
 >
 トップページへ
 </Link>
 </div>
 </div>
 </section>

 </div>
 );
}

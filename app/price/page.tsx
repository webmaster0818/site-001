import Link from "next/link";
import { Metadata } from "next";
import {Sparkles, DollarSign, TrendingUp, Info } from "lucide-react";
import { withPageSocial } from "../siteOpenGraph";
import { PriceTopAnswer } from "../components/OosoujiPriceAnswer";

export const metadata: Metadata = withPageSocial({
  title: "ハウスクリーニング料金相場一覧【エアコン・浴室・キッチン】 | クリーンナビ",
  description:
    "ハウスクリーニングの料金相場をエアコン・浴室・キッチン別に掲載しています。料金が変わる6つの要因（作業範囲・汚れ・設備・地域・時期・オプション）と、セット割引や閑散期の利用など費用を抑える方法をご説明します。",
  alternates: {
    canonical: "https://cleaning-choices.com/price/",
  },
});

// 料金相場データ
const PRICE_DATA = [
 {
 service: "エアコンクリーニング",
 category: "aircon",
 prices: [
 {type: "壁掛けエアコン（通常タイプ）", price: "8,000〜15,000円"},
 {type: "お掃除機能付きエアコン", price: "15,000〜25,000円"},
 {type: "業務用エアコン（天井埋込型）", price: "20,000〜40,000円"},
 ],
 notes: "※2台目以降の割引を設けている業者があります。繁忙期（5〜8月）は料金が上がる場合があります。",
 },
 {
 service: "浴室クリーニング",
 category: "bathroom",
 prices: [
 {type: "浴室のみ", price: "15,000〜20,000円"},
 {type: "浴室+洗面所", price: "20,000〜28,000円"},
 {type: "浴室+トイレ", price: "22,000〜30,000円"},
 {type: "浴室+洗面所+トイレ", price: "28,000〜38,000円"},
 ],
 notes: "※カビ除去、防カビコーティングは追加料金が発生する場合があります。",
 },
 {
 service: "キッチンクリーニング",
 category: "kitchen",
 prices: [
 {type: "キッチン全体", price: "12,000〜18,000円"},
 {type: "換気扇・レンジフード", price: "10,000〜16,000円"},
 {type: "ガスコンロ", price: "6,000〜10,000円"},
 {type: "キッチン+換気扇セット", price: "18,000〜28,000円"},
 ],
 notes: "※固着した油汚れがある場合は、追加料金が発生することがあります。",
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
 <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">
 サービス別料金相場
 </h3>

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
 className="flex items-center justify-between py-3 border-b last:border-b-0"
 >
 <div className="font-medium text-gray-900">{item.type}</div>
 <div className="text-xl font-bold text-green-600">{item.price}</div>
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
 エアコン+浴室など、複数箇所をセットで依頼すると割引が適用される場合があります。
 総額で10〜20%程度安くなる場合もあります。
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

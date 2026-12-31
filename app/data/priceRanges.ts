// /price/ の「サービス別料金相場」。servicePrices.json（各社の公式料金ページで確認した料金）から、ビルド時に最安・中央値・最高・社数を出す（2026-12-31）。
// 料金を直すときは scripts/svcprice/*.tsv → scripts/gen-service-prices.py。ここに金額は書かない（セットの比較 SET_ROWS だけは公式の値を直接持つ）
import PRICES from "./servicePrices.json";

type Row = { company: string; price: string; unit: string; notes: string; checkedAt: string; taxIn: number | null; market: boolean };
const DATA = PRICES as unknown as Record<string, { rows: Row[] }>;

// 2026-12-31 に公式ページを開き、この集計に使う全項目の金額が一致した会社（servicePrices.json の確認日は他の頁にも出るため、ここだけで持つ）
const RECHECKED = "2026-12-31";
const RECHECKED_COMPANIES = new Set([
  "おそうじ本舗",
  "ダスキン サービスマスター",
  "おそうじ革命",
  "ハウスクリーニングのオン",
  "CaSy（カジー）",
  "あなたの町のハウスクリーニング屋さん",
  "ミニメイド・サービス",
  "フォーエル",
  "ワンヒッター",
  "エアコンクリーニング清風",
  "ハートクリーニング",
  "カジタク",
  "風呂釜洗浄キレイユ",
]);

// 値引き前の料金と並べて示す特別価格は、通常の料金の幅に含めない
const SPECIAL = /特別価格|感謝価格|期間限定価格/;

type Reason = "market" | "special" | "tax" | "vacant" | "unit";
function amount(r: Row): number | Reason {
  if (r.market) return "market";
  if (/空室/.test(r.unit + r.notes) && /セットのオプション価格|空室水回り/.test(r.unit + r.notes)) return "vacant";
  if (SPECIAL.test(r.price + r.notes)) return "special";
  if (r.price.startsWith("+") || r.unit.startsWith("業務用")) return "unit";
  if (r.taxIn !== null) return r.taxIn;
  if (/明記なし|表記なし/.test(r.notes)) return "tax";
  if (!/税込|税抜/.test(r.price) && !/(^|。)税込。|金額（税込）/.test(r.notes)) return "tax";
  const m = r.price.match(/([\d,]+)\s*(?:円|[（(]税込)/);
  return m ? Number(m[1].replace(/,/g, "")) : "tax";
}

export type Range = { min: number; median: number; max: number; list: { company: string; yen: number; checkedAt: string }[] };
const excluded: Record<Reason, Set<string>> = { market: new Set(), special: new Set(), tax: new Set(), vacant: new Set(), unit: new Set() };

function build(key: string): Range {
  const best = new Map<string, { company: string; yen: number; checkedAt: string }>();
  for (const r of DATA[key].rows) {
    const v = amount(r);
    if (typeof v !== "number") {
      excluded[v].add(r.company);
      continue;
    }
    const cur = best.get(r.company);
    const checkedAt = RECHECKED_COMPANIES.has(r.company) && r.checkedAt < RECHECKED ? RECHECKED : r.checkedAt;
    if (!cur || v < cur.yen) best.set(r.company, { company: r.company, yen: v, checkedAt });
  }
  const list = [...best.values()].sort((a, b) => a.yen - b.yen);
  const n = list.length;
  const median = n % 2 ? list[(n - 1) / 2].yen : Math.round((list[n / 2 - 1].yen + list[n / 2].yen) / 2);
  return { min: list[0].yen, median, max: list[n - 1].yen, list };
}

export const PRICE_RANGES = {
  airconWall: build("aircon_wall"),
  airconAuto: build("aircon_auto"),
  airconCeiling: build("aircon_ceiling"),
  bath: build("bath"),
  kitchen: build("kitchen"),
  rangehood: build("rangehood"),
};

export const EXCLUDED = {
  market: [...excluded.market],
  special: [...excluded.special],
  tax: [...excluded.tax],
  vacant: [...excluded.vacant],
};

// 集計に使った会社を、確認日ごとにまとめる（同じ会社で確認日が分かれるときは両方に出る）
export const CHECKED_GROUPS: { date: string; companies: string[] }[] = (() => {
  const g = new Map<string, Set<string>>();
  for (const r of Object.values(PRICE_RANGES)) for (const x of r.list) g.set(x.checkedAt, (g.get(x.checkedAt) ?? new Set()).add(x.company));
  return [...g.entries()].sort((a, b) => (a[0] < b[0] ? 1 : -1)).map(([date, s]) => ({ date, companies: [...s] }));
})();
export const COMPANY_COUNT = new Set(CHECKED_GROUPS.flatMap((g) => g.companies)).size;

// セット料金と、同じ会社の単品料金の合計（すべて 2026-12-31 に公式ページで確認・税込）。値引き率は当サイトの計算
export const SET_CHECKED = "2026年12月31日";
const ON = "https://al-on.com/sv/price.html";
const KAKUMEI = "https://www.osoujikakumei.jp/price/";
const CASY = "https://casy.co.jp/service/housecleaning/packaged";
const MINI = "https://www.minimaid.co.jp/houseclean/bath/";
export const SET_ROWS: { combo: string; company: string; single: number; set: number; from?: boolean; url: string }[] = [
  { combo: "壁掛けエアコン2台（お掃除機能なし）", company: "ダスキン", single: 15400 * 2, set: 25300, url: "https://www.duskin.jp/servicemaster/spot/sm000010/" },
  { combo: "壁掛けエアコン2台（お掃除機能なし）", company: "おそうじ本舗", single: 14300 * 2, set: 12100 * 2, url: "https://www.osoujihonpo.com/house-cleaning/aircon/wall/" },
  { combo: "壁掛けエアコン2台（お掃除機能なし）", company: "CaSy（カジー）", single: 13200 * 2, set: 13200 * 2 - 2200, url: "https://casy.co.jp/service/housecleaning/air-conditioner" },
  { combo: "壁掛けエアコン2台（お掃除機能なし）", company: "フォーエル", single: 12000 * 2, set: 12000 + 10000, url: "https://www.4l-japan.com/ac.html" },
  { combo: "キッチン＋レンジフード", company: "あなたの町のハウスクリーニング屋さん", single: 16500 + 14300, set: 24200, from: true, url: "https://machino-housecleaning.com/service/kitchen/" },
  { combo: "キッチン＋レンジフード", company: "ハウスクリーニングのオン", single: 16500 + 16500, set: 29700, url: ON },
  { combo: "キッチン＋レンジフード", company: "CaSy（カジー）", single: 19800 + 16500, set: 33000, url: CASY },
  { combo: "キッチン＋レンジフード", company: "おそうじ本舗", single: 19800 + 19800, set: 36300, url: "https://www.osoujihonpo.com/house-cleaning/kitchen/fan/" },
  { combo: "キッチン＋レンジフード", company: "おそうじ革命", single: 17930 * 2, set: 32890, url: KAKUMEI },
  { combo: "キッチン＋レンジフード", company: "ミニメイド・サービス", single: 18150 + 16500, set: 31900, from: true, url: MINI },
  { combo: "浴室＋トイレ", company: "ミニメイド・サービス", single: 16500 + 9900, set: 22990, from: true, url: MINI },
  { combo: "浴室＋トイレ", company: "ハウスクリーニングのオン", single: 17600 + 10200, set: 25300, url: ON },
  { combo: "浴室＋洗面所＋トイレ", company: "ハウスクリーニングのオン", single: 17600 + 10200 * 2, set: 35200, url: ON },
  { combo: "浴室＋キッチン＋レンジフード", company: "CaSy（カジー）", single: 19250 + 19800 + 16500, set: 45100, url: CASY },
  { combo: "浴室＋キッチン＋レンジフード", company: "おそうじ革命", single: 17930 * 3, set: 45980, url: KAKUMEI },
  { combo: "浴室＋キッチン＋レンジフード", company: "ミニメイド・サービス", single: 51150, set: 43780, from: true, url: MINI },
  { combo: "水まわり5か所（浴室・キッチン・レンジフード・洗面所・トイレ）", company: "ミニメイド・サービス", single: 70400, set: 54780, from: true, url: MINI },
  { combo: "水まわり5か所（浴室・キッチン・レンジフード・洗面所・トイレ）", company: "おそうじ革命", single: 17930 * 3 + 8250 * 2, set: 57970, url: KAKUMEI },
  { combo: "水まわり5か所（浴室・キッチン・レンジフード・洗面所・トイレ）", company: "ハウスクリーニングのオン", single: 16500 * 2 + 17600 + 10200 * 2, set: 60500, url: ON },
];
export const setRate = (r: { single: number; set: number }) => Math.round(((r.single - r.set) / r.single) * 1000) / 10;

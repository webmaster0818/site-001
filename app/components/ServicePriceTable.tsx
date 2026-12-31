import Link from "next/link";
import PRICES from "@/app/data/servicePrices.json";
import { PRICE_RANGES } from "@/app/data/priceRanges";

// 各社の公式料金ページで確認した料金（scripts/gen-service-prices.py → app/data/servicePrices.json）
// 確認日は行ごとに出す（2026-12-30）。見出しに一番新しい1社の日付を出すと、全社をその日に確認したように読めるため
type Row = {
  company: string;
  href: string | null;
  price: string;
  unit: string;
  notes: string;
  sources: string[];
  checkedAt: string;
  taxIn: number | null;
  market: boolean;
};
type Svc = { rows: Row[]; companies: number; checkedAt: string; stats: { n: number; min: number; median: number; max: number } | null };
const DATA = PRICES as unknown as Record<string, Svc>;

export const SERVICE_PRICE_KEYS: Record<string, { key: string; label: string }[]> = {
  "窓・サッシクリーニング": [{ key: "window", label: "窓・サッシ" }, { key: "screen", label: "網戸" }],
  "トイレクリーニング": [{ key: "toilet", label: "トイレ" }],
  "カーペット・絨毯クリーニング": [{ key: "carpet", label: "カーペット" }],
  "ソファクリーニング": [{ key: "sofa", label: "ソファ" }],
  "洗濯機クリーニング（分解洗浄）": [{ key: "washing_machine", label: "洗濯機" }],
  "洗面所クリーニング": [{ key: "washroom", label: "洗面所" }],
  "換気扇・レンジフードクリーニング": [{ key: "rangehood", label: "レンジフード" }, { key: "ventilation_fan", label: "換気扇（浴室・トイレ等）" }],
  "床ワックスがけ（フローリング）": [{ key: "floor_wax", label: "床ワックス" }],
  "ベランダ・バルコニークリーニング": [{ key: "balcony", label: "ベランダ・バルコニー" }],
  "家全体・空室まるごとクリーニング": [{ key: "whole_house", label: "家全体・空室" }],
};

const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;
const fmtDate = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return `${y}年${m}月${d}日`;
};
const host = (u: string) => {
  try {
    return new URL(u).hostname.replace(/^www\./, "");
  } catch {
    return u;
  }
};

export function ServicePriceSection({ svcKey, label }: { svcKey: string; label: string }) {
  const svc = DATA[svcKey];
  if (!svc) return null;
  // お掃除機能付きは /price/ と同じ集計を使う（2026-12-31: 加算額 6,600円を最安に数えていた誤りの訂正）
  const shared = svcKey === "aircon_auto" ? PRICE_RANGES.airconAuto : null;
  return (
    <section className="mb-8" id={`price-${svcKey}`}>
      <h3 className="font-bold mb-2">
        {label}：公式サイトに料金を掲載している{svc.companies}社
      </h3>
      {shared && (
        <p className="text-sm mb-2">
          税込の基本料金が比べられる{shared.list.length}社では、最安 {yen(shared.min)}・中央値 {yen(shared.median)}・最高 {yen(shared.max)}です（各社の最も安い区分で集計。通常価格より安い特別価格と、壁掛け料金への加算額は含みません）。
        </p>
      )}
      {!shared && svc.stats && (
        <p className="text-sm mb-2">
          税込の基本料金が比べられる{svc.stats.n}社では、最安 {yen(svc.stats.min)}・中央値 {yen(svc.stats.median)}・最高 {yen(svc.stats.max)}です（各社の最も安い区分で集計）。
        </p>
      )}
      <div className="overflow-x-auto">
        <table className="table w-full text-sm">
          <thead>
            <tr>
              <th>業者</th>
              <th>公式の料金</th>
              <th>区分・条件</th>
              <th>確認日・出典</th>
            </tr>
          </thead>
          <tbody>
            {svc.rows.map((r, i) => (
              <tr key={i}>
                <td className="whitespace-nowrap">{r.href ? <Link href={r.href}>{r.company}</Link> : r.company}</td>
                <td>{r.price}</td>
                <td>
                  {r.unit}
                  {r.notes ? <span className="block text-xs text-base-content/60">{r.notes}</span> : null}
                </td>
                <td className="text-xs">
                  <span className="block whitespace-nowrap">{fmtDate(r.checkedAt)}</span>
                  {r.sources.map((u, j) => (
                    <a key={j} href={u} target="_blank" rel="nofollow noopener" className="block">
                      {host(u)}
                    </a>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export const GUIDE_PRICE_KEYS: Record<string, { key: string; label: string }[]> = (() => {
  const AC = [{ key: "aircon_wall", label: "壁掛けエアコン" }, { key: "aircon_auto", label: "お掃除機能付きエアコン" }];
  const BATH = [{ key: "bath", label: "浴室" }];
  const TOILET = [{ key: "toilet", label: "トイレ" }];
  const KITCHEN = [{ key: "kitchen", label: "キッチン" }];
  const WASHER = [{ key: "washing_machine", label: "洗濯機" }];
  return {
    "aircon-water-leak": AC,
    "aircon-not-cooling": AC,
    "aircon-cleaning-spray": AC,
    "outdoor-unit-cleaning": [{ key: "aircon_outdoor", label: "室外機" }],
    "ceiling-aircon-cleaning": [{ key: "aircon_ceiling", label: "天井埋込エアコン" }],
    "gas-stove-cleaning": KITCHEN,
    "sink-water-stains": KITCHEN,
    "toilet-citric-acid": TOILET,
    "toilet-cleaning-basics": TOILET,
    "toilet-fan-cleaning": [...TOILET, { key: "ventilation_fan", label: "換気扇（浴室・トイレ等）" }],
    "bath-floor-black-stains": BATH,
    "bath-chair-cleaning": BATH,
    "bath-wall-cleaning": BATH,
    "bath-drain-cleaning": BATH,
    "unit-bath-cleaning": BATH,
    "washer-tub-cleaning": WASHER,
    "washer-auto-dosing-cleaning": WASHER,
    "window-screen-cleaning": [{ key: "window", label: "窓・サッシ" }, { key: "screen", label: "網戸" }],
    "propeller-fan-cleaning": [{ key: "ventilation_fan", label: "換気扇（浴室・トイレ等）" }],
    "rental-move-out-cleaning": [{ key: "whole_house", label: "家全体・空室" }],
    "flooring-cleaning": [{ key: "floor_wax", label: "床ワックス" }],
  };
})();

export default function ServicePriceTable({ name, keys: keysProp, heading }: { name?: string; keys?: { key: string; label: string }[]; heading?: string }) {
  const keys = keysProp ?? (name ? SERVICE_PRICE_KEYS[name] : undefined) ?? [];
  const svcs = keys.map((k) => DATA[k.key]).filter(Boolean);
  if (svcs.length === 0) return null;
  return (
    <>
      <h2 className="text-xl font-bold border-l-4 border-primary pl-3 mb-3">{heading ?? "各社の公式料金"}</h2>
      <p className="text-sm leading-relaxed mb-4">
        当サイトが各社の公式サイトで確認した料金を掲載しています。確認した日は業者ごとに異なるため、表の「確認日・出典」の列に行ごとに記載しています。区分・条件が業者ごとに異なるため、単純に比べられない行があります。「相場」と書かれた行は、見積もりサイトに登録された事業者の料金の相場です。最新の料金と適用条件は各社の公式サイトでご確認ください。
      </p>
      {keys.map((k) => (
        <ServicePriceSection key={k.key} svcKey={k.key} label={k.label} />
      ))}
    </>
  );
}

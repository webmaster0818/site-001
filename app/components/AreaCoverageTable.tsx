import data from "../data/areaCoverage.json";

// 2026-12-03 回復プラン step3: エリアページの「この地域で依頼できる業者（各社公式で確認）」と「この地域の店舗データ（当サイト集計）」。
// 元データは scripts/gen-area-coverage.py が scripts/citydata/*.tsv から作る app/data/areaCoverage.json。
// データの無い slug では何も出さない（バッチの追加はデータだけ足せばよい）。

type Row = {
  company: string;
  slug: string;
  href: string | null;
  status: string;
  statusNote: string | null;
  fee: string;
  aircon: string;
  bath: string;
  kitchen: string;
  conditions: string;
  extra: string[];
  sources: string[];
  checkedAt: string;
  sortPrice: number | null;
};

type Stores = Record<string, string>;

type Area = {
  label: string;
  kind: string;
  checkedAt: string;
  rows: Row[];
  outOfArea: { company: string; slug: string }[];
  stores: Stores | null;
};

const AREAS = data as unknown as Record<string, Area>;

function jaDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${y}年${m}月${d}日`;
}

function host(u: string) {
  try {
    return new URL(u).hostname.replace(/^www\./, "");
  } catch {
    return u;
  }
}

const STATUS_CLASS: Record<string, string> = {
  "○": "font-bold text-primary",
  "○一部": "font-bold",
  "店舗あり": "font-bold",
  "掲載あり": "font-bold",
  "全国対応の記載": "font-bold",
  "要問い合わせ": "text-gray-700",
};

export function hasAreaCoverage(slug: string) {
  return Boolean(AREAS[slug]);
}

export default function AreaCoverageTable({ slug }: { slug: string }) {
  const a = AREAS[slug];
  if (!a) return null;
  const checked = jaDate(a.checkedAt);
  const platform = a.rows.some((r) => ["meetsmore", "yourmystar", "osoujimaster"].includes(r.slug));
  return (
    <>
      <section className="py-12 bg-base-200" id="coverage">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-2xl font-bold mb-3">{a.label}で依頼できる業者（各社公式で確認）</h2>
          <p className="text-sm text-gray-700 mb-2">
            各社の公式サイトに掲載されている対応エリア・出張費・料金を、{checked}に当サイトで確認し、{a.label}に対応している社（{a.rows.length}社）を掲載しています。料金は家庭用の壁掛けエアコン（お掃除機能なし）1台・浴室・キッチンの公式表記で、税込・税抜の表記も原文どおりです。お申し込みの前に、最新の料金と対応可否を各社の公式サイトでご確認ください。
          </p>
          <p className="text-sm font-bold mb-2">
            並び順: 対応「○」の社、「店舗あり・掲載あり・全国対応の記載」の社、「○一部」の社、「要問い合わせ」の社の順とし、同じ区分の中は壁掛けエアコン1台の公式料金（税込）の安い順としています（12月に加算がある社は加算後の料金、税込表記の無い料金・相場の表示は区分内の後ろ）。
          </p>
          <details className="text-xs text-gray-600 mb-4">
            <summary className="cursor-pointer">「対応」欄の見方</summary>
            <ul className="mt-2 space-y-1">
              <li>○：公式の対応エリア表・ページで、この地域（または都道府県全体）が対応と確認できた社</li>
              <li>○一部：この地域のうち一部の市区町村だけが対応の社（対象は条件欄に記載）</li>
              <li>店舗あり：公式の店舗一覧にこの地域の店舗があるものの、店舗ごとの対応エリアは公開されていない社</li>
              <li>掲載あり：見積もり・予約サイトに、この地域の事業者・出店者の掲載がある社（対応・料金は事業者ごとに異なります）</li>
              <li>全国対応の記載：公式に全国対応（一部地域を除く）の記載があるものの、市区町村別の一覧が無い社</li>
              <li>要問い合わせ：公式の記載だけでは、この地域への対応可否を判断できない社</li>
            </ul>
          </details>
          <div className="overflow-x-auto">
            <table className="table w-full bg-white text-sm">
              <thead>
                <tr>
                  <th>業者</th>
                  <th>対応</th>
                  <th>出張費</th>
                  <th>エアコン（壁掛け1台）</th>
                  <th>浴室</th>
                  <th>キッチン</th>
                  <th>確認日・出典</th>
                </tr>
              </thead>
              <tbody>
                {a.rows.map((r) => (
                  <tr key={r.slug} className="align-top">
                    <td className="min-w-[10rem]">
                      <div className="font-bold">{r.company}</div>
                      {r.href && (
                        <a href={r.href} className="underline text-primary text-xs">
                          {r.slug === "osoujihonpo" ? "店舗一覧" : "公式情報の確認ページ"}
                        </a>
                      )}
                      <p className="text-xs text-gray-600 mt-1">{r.conditions}</p>
                      {r.statusNote && <p className="text-xs text-gray-700 mt-1">{r.statusNote}</p>}
                      {r.extra.map((t) => (
                        <p key={t} className="text-xs text-gray-700 mt-1">{t}</p>
                      ))}
                    </td>
                    <td className={`whitespace-nowrap ${STATUS_CLASS[r.status] ?? ""}`}>{r.status}</td>
                    <td className="min-w-[8rem] text-xs">{r.fee}</td>
                    <td className="min-w-[7rem]">{r.aircon}</td>
                    <td className="min-w-[7rem]">{r.bath}</td>
                    <td className="min-w-[7rem]">{r.kitchen}</td>
                    <td className="text-xs whitespace-nowrap">
                      {jaDate(r.checkedAt)}
                      {r.sources.map((u, i) => (
                        <div key={u}>
                          <a href={u} target="_blank" rel="noopener noreferrer" className="underline text-primary">
                            {i === 0 ? `公式（${host(u)}）` : `公式${i + 1}`}
                          </a>
                        </div>
                      ))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {platform && (
            <p className="text-xs text-gray-600 mt-2">
              ミツモア・ユアマイスターの料金欄は各サイトが公表している相場（事業者ごとに異なります）、お掃除マスターは「〜」表記の最低料金で、定額の料金とは性質が異なります。
            </p>
          )}
          {a.outOfArea.length > 0 && (
            <p className="text-sm text-gray-700 mt-3">
              公式の対応エリアに{a.label}が含まれていない社（{checked}確認）: {a.outOfArea.map((o) => o.company).join("、")}
            </p>
          )}
        </div>
      </section>
      {a.stores && <StoreSummary label={a.label} kind={a.kind} s={a.stores} />}
    </>
  );
}

function StoreSummary({ label, kind, s }: { label: string; kind: string; s: Stores }) {
  const total = Number(s.stores_located);
  if (!total) return null;
  const brands = s.by_brand.split(";").map((x) => x.trim()).filter(Boolean).map((x) => {
    const i = x.lastIndexOf(" ");
    return `${x.slice(0, i)} ${x.slice(i + 1)}店`;
  });
  const outside = Number(s.kakumei_covering_from_outside || 0);
  const withHours = Number(s.honpo_with_hours || 0);
  const h24 = Number(s.honpo_24h_n || 0);
  const withHoliday = Number(s.honpo_with_holiday || 0);
  const notSunHol = Number(s.sun_hol_not_in_closed_days_n || 0);
  const dist = (s.closed_day_distribution || "").split(";").map((x) => x.trim()).filter(Boolean).map((x) => {
    const i = x.lastIndexOf(" ");
    const name = x.slice(0, i).replace("定休:", "定休日 ").replace("その他(要原文確認)", "その他の表記");
    return `${name} ${x.slice(i + 1)}店`;
  });
  const ratingN = Number(s.rating_n || 0);
  return (
    <section className="py-10" id="store-data">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-2xl font-bold mb-3">{label}の店舗データ（当サイト集計）</h2>
        <p className="text-sm text-gray-700 mb-3">
          当サイトに掲載している{label}{kind === "pref" ? "内" : ""}に所在する店舗（各ブランド公式の店舗一覧・店舗ページで所在を確認した店舗）を集計したものです。公式評価は2026年11月1日に取得した値、店舗の所在・営業時間・定休日は2026年8月15日以降に各公式店舗ページで確認した値で、掲載店舗数は2026年12月3日時点の当サイトの掲載に基づきます。営業時間・定休日・公式評価は、おそうじ本舗の公式店舗ページだけに掲載がある項目のため、おそうじ本舗の店舗のみを集計しています。
        </p>
        <ul className="space-y-2 text-sm">
          <li>掲載店舗数: {total}店（{brands.join("・")}）</li>
          {outside > 0 && (
            <li>{label}の外に所在し、公式店舗ページの対応エリアに{label}を記載しているおそうじ革命の店舗: {outside}店</li>
          )}
          {withHours > 0 && (
            <li>
              おそうじ本舗で営業時間を公式に掲載している店舗 {withHours}店のうち、開始が最も早い店舗は{s.earliest_open}、終了が最も遅い店舗は{s.latest_close}です
              {h24 > 0 ? `（24時間の記載がある${h24}店は除いて集計）` : ""}。
            </li>
          )}
          {withHoliday > 0 && (
            <li>
              おそうじ本舗で定休日を公式に掲載している店舗 {withHoliday}店のうち、定休日に日曜・祝日の記載が無い店舗は{notSunHol}店です（不定休・年中無休を含みます。日曜・祝日の営業を個別に確認したものではありません）。定休日の内訳: {dist.join("・")}
            </li>
          )}
          {ratingN > 0 && (
            <li>
              おそうじ本舗の公式評価（公式店舗ページのクチコミ評価）がある店舗 {ratingN}店の評価の中央値は{Number(s.rating_median).toFixed(2)}、クチコミ件数の合計は{Number(s.review_count_sum).toLocaleString("ja-JP")}件です（2026年11月1日取得）。
            </li>
          )}
          <li>
            電話番号を当サイトに掲載している店舗 {s.tel_published}店・営業時間を掲載している店舗 {s.hours_published}店（掲載{total}店中。ブランドにより公式店舗ページの掲載項目が異なります）
          </li>
        </ul>
        <p className="text-xs text-gray-600 mt-3">店舗ごとの詳細は、このページの店舗一覧（各店舗ページ）をご覧ください。</p>
      </div>
    </section>
  );
}

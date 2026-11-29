// 2026-11-29 20:00 kwexp（競合 osouji.support のエリア語）: 「ハウスクリーニング／エアコンクリーニング ＋市名」で、
// これまでページの無かった市（旭川・函館・茅ヶ崎・高崎・浜松）に新設する市ページの共通部品。
// 旧エリアテンプレ（gen-areas.py＝出典の無い相場・地理コメント）は使わず、公式で確認した事実だけで組む:
//   ①大手3社の公式料金の答え（OosoujiPriceAnswer / AirconPriceAnswer。値は 2026-11-29 に各公式で再確認＝全一致）
//   ②市内の掲載店を、各ブランド公式の「市（区）の店舗一覧」と照合した結果（確認日・出典つき）＝このページだけの事実
//   ③店舗データベース（AreaProvidersLead）④自分で掃除する範囲と業者に頼む目安のガイド・料金ページへの導線
import Link from "next/link";
import type { ReactNode } from "react";
import AreaProvidersLead from "./AreaProvidersLead";
import OosoujiPriceAnswer, { AirconPriceAnswer } from "./OosoujiPriceAnswer";

type StoreLink = { name: string; href: string };
export type OfficialListCheck = {
  brand: string;
  official: string; // 公式一覧の店数の表記（例: "9店"）
  listed: number; // 当サイトに掲載している市内の店数
  note: string; // 照合結果
  sources: StoreLink[]; // 公式の一覧ページ
};

export type CityAreaProps = {
  slug: string;
  city: string; // 例: 旭川市
  pref: string; // 例: 北海道
  prefHref: string; // 例: /areas/hokkaido/
  mode: "house" | "aircon";
  duskinArea: "S" | "A" | "B";
  duskinAreaLabel?: string;
  checked: string; // 例: 2026年11月29日
  stores: StoreLink[]; // 公式の店舗ページで掲載を確認した市内の店
  storesNote?: string;
  checks: OfficialListCheck[];
  intro: ReactNode;
  nearby: StoreLink[];
};

const GUIDES_HOUSE: StoreLink[] = [
  { name: "エアコンを自分で掃除する範囲と業者に頼む目安", href: "/guide-detail/aircon-self-cleaning/" },
  { name: "浴槽の掃除と業者に頼む目安", href: "/guide-detail/bathtub-cleaning/" },
  { name: "換気扇フィルターの掃除", href: "/guide-detail/range-hood-filter-cleaning/" },
  { name: "水回りの掃除", href: "/guide-detail/water-area-cleaning/" },
  { name: "定期ハウスクリーニングの料金と頻度", href: "/guide-detail/regular-house-cleaning/" },
];
const GUIDES_AIRCON: StoreLink[] = [
  { name: "エアコンを自分で掃除する範囲と業者に頼む目安", href: "/guide-detail/aircon-self-cleaning/" },
  { name: "エアコンの臭いの原因と対処", href: "/guide-detail/aircon-smell/" },
  { name: "お掃除機能付きエアコンの見分け方", href: "/guide-detail/auto-clean-aircon-check/" },
  { name: "エアコンクリーニングの流れ", href: "/guide-detail/aircon-cleaning-flow/" },
  { name: "悪質なエアコンクリーニングの手口と対策", href: "/guide-detail/aircon-cleaning-scams/" },
];

export default function CityAreaPage(p: CityAreaProps) {
  const guides = p.mode === "aircon" ? GUIDES_AIRCON : GUIDES_HOUSE;
  const heading = p.mode === "aircon" ? `${p.city}のエアコンクリーニング業者比較` : `${p.city}のハウスクリーニング業者比較`;
  return (
    <main>
      <section className="bg-gradient-to-r from-primary to-secondary text-primary-content py-14">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">{heading}</h1>
          <p className="text-sm opacity-90">大手3社の公式料金と、各ブランド公式サイトで所在を確認した{p.city}内の店舗を掲載しています</p>
        </div>
      </section>
      <div className="container mx-auto px-4 pt-6">
        <nav className="breadcrumbs" aria-label="パンくず">
          <ol>
            <li><Link href="/">ホーム</Link></li>
            <li><Link href="/areas/">地域から探す</Link></li>
            <li><Link href={p.prefHref}>{p.pref}</Link></li>
            <li>{p.city}</li>
          </ol>
        </nav>
      </div>
      <section className="container mx-auto px-4 max-w-5xl pt-4 pb-2">
        <div className="text-sm text-gray-700 space-y-2">{p.intro}</div>
      </section>
      {p.mode === "aircon" ? (
        <AirconPriceAnswer
          areaLabel={p.city}
          checked={p.checked}
          stores={p.stores}
        />
      ) : (
        <OosoujiPriceAnswer
          areaLabel={p.city}
          checked={p.checked}
          duskinArea={p.duskinArea}
          duskinAreaLabel={p.duskinAreaLabel}
          stores={p.stores}
          storesMore={{ name: "このページ下", href: "#stores" }}
          storesNote={p.storesNote}
        />
      )}
      {p.mode === "aircon" && p.storesNote && (
        <section className="container mx-auto px-4 max-w-5xl pt-3">
          <p className="text-sm text-gray-700">{p.storesNote}</p>
        </section>
      )}
      <section className="py-8 border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">{p.city}の掲載店と各ブランド公式の店舗一覧の照合（{p.checked}確認）</h2>
          <p className="text-sm text-gray-700 mb-3">
            当サイトの店舗データベースのうち{p.city}に所在する店を、各ブランド公式サイトの{p.city}の店舗一覧と1店ずつ照合した結果です。
            各店の公式店舗ページが表示されることも同じ日に確認しています。
          </p>
          <div className="overflow-x-auto">
            <table className="table table-sm text-sm bg-white">
              <thead>
                <tr>
                  <th>ブランド</th>
                  <th>公式の一覧</th>
                  <th>当サイトの掲載</th>
                  <th>照合結果</th>
                  <th>出典</th>
                </tr>
              </thead>
              <tbody>
                {p.checks.map((c) => (
                  <tr key={c.brand}>
                    <th>{c.brand}</th>
                    <td>{c.official}</td>
                    <td>{c.listed}店</td>
                    <td>{c.note}</td>
                    <td>
                      {c.sources.map((s, i) => (
                        <span key={s.href}>
                          {i > 0 && "・"}
                          <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline text-primary">{s.name}</a>
                        </span>
                      ))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            店舗の新規開業・閉店により、公式の一覧は随時変わります。ご依頼の前に、各店の公式店舗ページで対応エリア・営業時間をご確認ください。
          </p>
        </div>
      </section>
      <AreaProvidersLead slug={p.slug} />
      <section className="py-8">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">自分で掃除する範囲と、業者に頼む目安</h2>
          <p className="text-sm text-gray-700 mb-3">
            日常の手入れで落とせる範囲と、分解洗浄など業者に任せたほうがよい範囲は、メーカーの取扱説明書・公式のお手入れ情報をもとに各ガイドで説明しています。
            業者に頼む場合の料金は、上の大手3社の公式料金と<Link href="/price/" className="underline text-primary">ハウスクリーニングの料金相場</Link>をご覧ください。
          </p>
          <ul className="text-sm space-y-1">
            {guides.map((g) => (
              <li key={g.href}>・<Link href={g.href} className="underline text-primary">{g.name}</Link></li>
            ))}
          </ul>
        </div>
      </section>
      <section className="container mx-auto px-4 pb-8 max-w-5xl">
        <h2 className="text-lg font-bold text-gray-900 mb-2">{p.pref}のほかの地域</h2>
        <div className="flex flex-wrap gap-2">
          {p.nearby.map((n) => (
            <Link key={n.href} href={n.href} className="btn btn-outline btn-sm">{n.name}</Link>
          ))}
        </div>
      </section>
      <section className="container mx-auto px-4 pb-14 max-w-5xl">
        <div className="alert alert-info">
          <p className="text-sm">
            ご依頼の前には、2〜3社から相見積もりを取ることをおすすめします。選び方の基準は
            <Link href="/ranking/" className="underline text-primary">比較ランキング</Link>・
            <Link href="/guide/" className="underline text-primary">初めての方へ</Link>をご覧ください。
            掲載情報の訂正は、<Link href="/contact/" className="underline text-primary">お問い合わせ</Link>にて受け付けています。
          </p>
        </div>
      </section>
    </main>
  );
}

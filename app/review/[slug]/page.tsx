/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PARTNERS, SERVICE_LABELS, KEY_PRICES, KEY_PRICE_LABELS, comparePeers, type KeyPrices } from "../../data/partners";
import { withPageSocial } from "../../siteOpenGraph";

function toIso(jp: string): string {
  const m = jp.match(/(\d+)年(\d+)月(\d+)日/);
  return m ? `${m[1]}-${m[2].padStart(2, "0")}-${m[3].padStart(2, "0")}` : jp;
}

export function generateStaticParams() {
  return PARTNERS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = PARTNERS.find((x) => x.slug === slug);
  if (!p) return {};
  const ym = p.confirmedAt.replace(/(\d+年\d+月).*/, "$1");
  return withPageSocial({
    title: `${p.name}の口コミ・評判は？料金・対応エリア・保証を公式情報で検証【${ym}確認】`,
    description: p.metaDescription ?? `${p.name}（${p.company}）の料金体系・対応エリア・保証・支払方法・キャンセル条件を、公式サイトで確認して掲載しています。確認できなかった項目も明記しており、架空の口コミは掲載していません。`,
    alternates: { canonical: `https://cleaning-choices.com/review/${p.slug}/` },
  });
}

export default async function ReviewDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PARTNERS.find((x) => x.slug === slug);
  if (!p) notFound();

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: "https://cleaning-choices.com/" },
      { "@type": "ListItem", position: 2, name: "業者の公式情報検証", item: "https://cleaning-choices.com/review/" },
      { "@type": "ListItem", position: 3, name: p.name, item: `https://cleaning-choices.com/review/${p.slug}/` },
    ],
  };

  const modifiedIso = toIso(p.confirmedAt);
  const publishedIso = p.publishedAt ?? modifiedIso;
  const pageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `${p.name}の口コミ・評判は？料金・対応エリア・保証を公式情報で検証`,
    url: `https://cleaning-choices.com/review/${p.slug}/`,
    datePublished: publishedIso,
    dateModified: modifiedIso,
    about: { "@type": "Service", name: p.name },
  };

  const faqs = [
    {
      q: `${p.name}の口コミ・評判はどこで確認できますか？`,
      a: `当サイトでは架空の口コミを作成しないため、利用者の声そのものは掲載していません。口コミを読む際は、同じサービス（例：${SERVICE_LABELS[p.tags[0]]}）・同じ地域の投稿を探し、良い評価と悪い評価の両方を確認してください。料金・対応エリア・保証など公式サイトで確認できる事実は、このページに確認日を明記して掲載しています。`,
    },
    {
      q: `${p.name}の料金は追加料金がかかりますか？`,
      a: p.prices.length
        ? `公式サイトの料金表記は上の表のとおりです（確認日 ${p.confirmedAt}）。追加料金の条件（駐車場代・汚れの程度・お掃除機能付きの加算など）は公式サイトの注記をご確認のうえ、見積もりの際にご確認ください。`
        : `公式サイト上で料金表の明記を確認できませんでした。見積もりの際に、基本料金と追加料金の条件をご確認ください。`,
    },
    {
      q: `${p.name}はどの地域に対応していますか？`,
      a: `公式サイトの記載では「${p.area}」です${p.areaNote ? `（${p.areaNote}）` : ""}。エリア内でも一部地域は対象外となる場合があるため、お申し込みの前に、住所を伝えてご確認ください。`,
    },
    ...(p.officialFaqs ?? []),
  ];
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  const rows: { label: string; value: string | null; fallback: string }[] = [
    { label: "運営会社", value: p.company, fallback: "" },
    { label: "対応エリア", value: p.area + (p.areaNote ? `（${p.areaNote}）` : ""), fallback: "" },
    { label: "主なサービス", value: p.services.join(" / "), fallback: "" },
    { label: "保証・保険", value: p.guarantee, fallback: "公式サイト上で明確な記載を確認できませんでした" },
    { label: "支払方法", value: p.payment, fallback: "公式サイト上で明確な記載を確認できませんでした" },
    { label: "キャンセル", value: p.cancel, fallback: "公式サイト上で明確な記載を確認できませんでした" },
    { label: "スタッフ体制", value: p.staff, fallback: "公式サイト上で明確な記載を確認できませんでした" },
    { label: "申込みの流れ", value: p.flow, fallback: "公式サイト上で明確な記載を確認できませんでした" },
  ];

  // 同じメニューの公式料金比較（各社の確認日時点の公式表記）
  const selfPrices = KEY_PRICES[p.slug];
  const peers = selfPrices ? comparePeers(p.slug) : [];
  const priceCols = (Object.keys(KEY_PRICE_LABELS) as (keyof KeyPrices)[]).filter(
    (k) => selfPrices?.[k] && peers.some((x) => KEY_PRICES[x.slug]?.[k])
  );
  // 同じジャンルを扱う他の検証ページ（内部リンク）
  const related = PARTNERS.filter((x) => x.slug !== p.slug && x.tags.some((t) => p.tags.includes(t)));

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd) }} />

      <section className="py-12 md:py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="breadcrumbs text-xs text-gray-500 mb-4">
            <ul>
              <li><a href="/">ホーム</a></li>
              <li><a href="/review/">業者の公式情報検証</a></li>
              <li>{p.name}</li>
            </ul>
          </div>
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4">{p.name}の口コミ・評判は？料金・対応エリア・保証を公式情報で検証</h1>
          <p className="text-sm md:text-base text-gray-600 leading-relaxed max-w-3xl">
            このページの情報は、当サイトが{p.name}の公式サイトを直接確認して整理したものです（確認日: {p.confirmedAt}）。伝聞や口コミサイトからの引用は行っていません。口コミ・評判を参考にする前に、料金・対応エリア・保証など公式サイトで確認できる事実をご確認ください。公式サイトで確認できなかった項目は、その旨を記載しています。
          </p>
          <p className="mt-3 text-xs text-gray-500">
            {publishedIso !== modifiedIso && <>公開日 <time dateTime={publishedIso}>{publishedIso.replace(/-/g, "/")}</time>・</>}
            最終確認・更新日 <time dateTime={modifiedIso}>{modifiedIso.replace(/-/g, "/")}</time>
          </p>
          {p.quickAnswer && p.quickAnswer.length > 0 && (
            <div className="mt-6 rounded-xl border border-sky-200 bg-white p-4 md:p-5 max-w-3xl">
              <p className="text-sm font-bold text-gray-900 mb-3">{p.name}の要点（公式サイトの記載{p.quickAnswerCheckedAt ? `・料金は${p.quickAnswerCheckedAt}に再確認` : ""}）</p>
              <table className="w-full text-sm border-collapse">
                <tbody>
                  {p.quickAnswer.map((r) => (
                    <tr key={r.label}>
                      <th className="py-2 pr-3 border-t border-gray-100 text-left font-bold text-gray-700 align-top w-28 md:w-36">{r.label}</th>
                      <td className="py-2 border-t border-gray-100 text-gray-800 leading-relaxed">{r.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-2 text-xs text-gray-500">料金の詳細・条件は下の「公式サイトの料金」の表をご覧ください。</p>
            </div>
          )}
          {p.seeAlso && (
            <p className="mt-4 text-sm text-gray-700 leading-relaxed max-w-3xl">
              {p.seeAlso.note}
              {p.seeAlso.links.map((l, i) => (
                <span key={l.href}>
                  {i > 0 ? "／" : ""}
                  <a href={l.href} className="text-sky-600 hover:underline font-bold">{l.label}</a>
                </span>
              ))}
            </p>
          )}
          {p.areaNote && (
            <p className="mt-4 inline-block rounded-lg bg-amber-50 border border-amber-200 px-4 py-2 text-sm font-bold text-amber-800">対応エリアにご注意：{p.areaNote}</p>
          )}
        </div>
      </section>

      {/* 料金 */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">公式サイトの料金（確認日 {p.confirmedAt}）</h2>
          <p className="text-sm text-gray-600 mb-6">料金は公式サイトの表記をそのまま掲載しています。税込・税抜の表記も公式サイトのとおりです。</p>
          {p.prices.length ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm border-collapse">
                <thead>
                  <tr className="bg-gray-50 text-left">
                    <th className="p-3 border border-gray-200 font-bold text-gray-700">メニュー</th>
                    <th className="p-3 border border-gray-200 font-bold text-gray-700">公式料金</th>
                    <th className="p-3 border border-gray-200 font-bold text-gray-700">条件・注記</th>
                  </tr>
                </thead>
                <tbody>
                  {p.prices.map((pr) => (
                    <tr key={pr.menu}>
                      <td className="p-3 border border-gray-200 text-gray-900">{pr.menu}</td>
                      <td className="p-3 border border-gray-200 font-bold text-gray-900 whitespace-nowrap">{pr.price}</td>
                      <td className="p-3 border border-gray-200 text-gray-600">{pr.note ?? "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-sm text-gray-600">公式サイト上で料金表の明記を確認できませんでした。見積もり時にご確認ください。</p>
          )}
          <p className="text-xs text-gray-500 mt-3">相場との比較は<a href="/price/" className="text-sky-600 hover:underline">料金相場ページ</a>をご覧ください。料金は変更される場合があります。</p>
        </div>
      </section>

      {/* 基本情報 */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">公式サイトで確認できた基本情報</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-sm border-collapse bg-white">
              <tbody>
                {rows.map((r) => (
                  <tr key={r.label}>
                    <th className="p-3 border border-gray-200 bg-gray-50 text-left font-bold text-gray-700 w-40">{r.label}</th>
                    <td className="p-3 border border-gray-200 text-gray-800">{r.value ?? r.fallback}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-3">出典: {p.name}公式サイト（当サイト確認日 {p.confirmedAt}）{p.checkedPages && p.checkedPages.length > 0 && <>。確認したページ: {p.checkedPages.join("／")}</>}。内容は変更される場合がありますので、お申し込みの前に公式サイトにて最新情報をご確認ください。</p>
        </div>
      </section>

      {/* 口コミで気にされやすい点 × 公式の記載 */}
      {p.reviewPoints && p.reviewPoints.length > 0 && (
        <section className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">{p.name}の口コミで気にされやすい点を公式情報で確認</h2>
            <p className="text-sm text-gray-600 mb-6">口コミ・評判で話題になりやすい点について、{p.name}の公式サイトの記載を整理しています（確認日 {p.confirmedAt}）。利用者の口コミ本文は掲載していません。公式サイトに記載がない点は、その旨を記載しています。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border-collapse">
                <thead>
                  <tr className="bg-gray-50 text-left">
                    <th className="p-3 border border-gray-200 font-bold text-gray-700 w-40">気にされやすい点</th>
                    <th className="p-3 border border-gray-200 font-bold text-gray-700">公式サイトの記載</th>
                    <th className="p-3 border border-gray-200 font-bold text-gray-700 w-36">確認したページ</th>
                  </tr>
                </thead>
                <tbody>
                  {p.reviewPoints.map((r) => (
                    <tr key={r.topic}>
                      <th className="p-3 border border-gray-200 bg-gray-50 text-left font-bold text-gray-800 align-top">{r.topic}</th>
                      <td className="p-3 border border-gray-200 text-gray-800 leading-relaxed">{r.official}</td>
                      <td className="p-3 border border-gray-200 text-gray-600 text-xs align-top">{r.page}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* 追加の表（各社の公式値のみ） */}
      {(p.extraTables ?? []).map((t) => (
        <section key={t.heading} className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">{t.heading}</h2>
            <p className="text-sm text-gray-600 mb-6">{t.intro}</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border-collapse">
                <thead>
                  <tr className="bg-gray-50 text-left">
                    {t.head.map((h) => (
                      <th key={h} className="p-3 border border-gray-200 font-bold text-gray-700">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {t.rows.map((r) => (
                    <tr key={r[0]} className={r[0].startsWith(p.name.replace(/（.*$/, "")) ? "bg-sky-50" : undefined}>
                      {r.map((c, i) =>
                        i === 0 ? (
                          <th key={i} className="p-3 border border-gray-200 text-left font-bold text-gray-900 align-top">{c}</th>
                        ) : (
                          <td key={i} className="p-3 border border-gray-200 text-gray-800 leading-relaxed align-top">{c}</td>
                        )
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {t.note && <p className="text-xs text-gray-500 mt-3">{t.note}</p>}
            {t.links && t.links.length > 0 && (
              <p className="text-sm text-gray-700 mt-3">
                {t.links.filter((l) => l.href !== `/review/${p.slug}/`).map((l, i) => (
                  <span key={l.href}>
                    {i > 0 ? "／" : ""}
                    <a href={l.href} className="text-sky-600 hover:underline font-bold">{l.label}</a>
                  </span>
                ))}
              </p>
            )}
          </div>
        </section>
      ))}

      {/* 同じメニューの公式料金を他社と比べる */}
      {priceCols.length > 0 && (
        <section className="py-12 md:py-16 bg-gray-50">
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">{p.name}と同じメニューの公式料金を他社と比較する</h2>
            <p className="text-sm text-gray-600 mb-6">当サイトが各社の公式サイトで確認した料金のうち、{p.name}と共通するメニューのみを掲載しています（いずれも税込の公式表記・各社の確認日時点）。作業範囲・割引条件・対応エリアは各社で異なるため、詳しくは各社の検証ページの注記をご確認ください。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border-collapse bg-white">
                <thead>
                  <tr className="bg-gray-50 text-left">
                    <th className="p-3 border border-gray-200 font-bold text-gray-700">業者</th>
                    {priceCols.map((k) => (
                      <th key={k} className="p-3 border border-gray-200 font-bold text-gray-700">{KEY_PRICE_LABELS[k]}</th>
                    ))}
                    <th className="p-3 border border-gray-200 font-bold text-gray-700 whitespace-nowrap">確認日</th>
                  </tr>
                </thead>
                <tbody>
                  {[p, ...peers].map((x) => (
                    <tr key={x.slug} className={x.slug === p.slug ? "bg-sky-50" : undefined}>
                      <th className="p-3 border border-gray-200 text-left font-bold text-gray-900">
                        {x.slug === p.slug ? x.name : <a href={`/review/${x.slug}/`} className="text-sky-600 hover:underline">{x.name}</a>}
                      </th>
                      {priceCols.map((k) => (
                        <td key={k} className="p-3 border border-gray-200 text-gray-800">{KEY_PRICES[x.slug]?.[k] ?? "—"}</td>
                      ))}
                      <td className="p-3 border border-gray-200 text-gray-600 text-xs whitespace-nowrap">{x.confirmedAt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-gray-500 mt-3">比較相手は、{p.name}と得意ジャンル（公式メニュー）の重なりが多い当サイト掲載の業者から選んでいます。「—」は、公式サイトで料金を確認できなかった項目、またはメニューがない項目です。表の並びは優劣を示すものではありません。</p>
          </div>
        </section>
      )}

      {/* 特徴・確認できなかったこと */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4 max-w-5xl grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">公式サイトで確認できた特徴</h2>
            <ul className="space-y-3">
              {p.facts.map((f) => (
                <li key={f} className="flex gap-3 text-sm text-gray-700 leading-relaxed">
                  <span className="text-sky-600 shrink-0">■</span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
          {p.unconfirmed.length > 0 && (
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">公式サイトで確認できなかった項目</h2>
              <p className="text-sm text-gray-600 mb-3">確認日時点で、公式サイト上に記載が確認できなかった項目です。必要に応じて、お申し込みの前に業者へ直接お問い合わせください。</p>
              <ul className="space-y-2">
                {p.unconfirmed.map((u) => (
                  <li key={u} className="flex gap-3 text-sm text-gray-700">
                    <span className="text-gray-400 shrink-0">—</span>
                    {u}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* 口コミの読み方・向き */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">{p.name}の口コミ・評判を参考にする際の3つの観点</h2>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-lg border border-gray-200 bg-white p-5">
              <p className="font-bold text-gray-900 mb-2">1. 同じサービスの口コミを参考にする</p>
              <p className="text-sm text-gray-600 leading-relaxed">{p.name}の公式メニューは「{p.services.slice(0, 3).join("・")}」などです。ご依頼予定のサービスと同じサービスの口コミを参考にしてください。設備の種類や汚れの程度によって評価は異なります。</p>
            </div>
            <div className="rounded-lg border border-gray-200 bg-white p-5">
              <p className="font-bold text-gray-900 mb-2">2. 同じ地域・時期の口コミを参考にする</p>
              <p className="text-sm text-gray-600 leading-relaxed">対応エリアは「{p.area}」です。担当スタッフや{p.peakSeason ? `繁忙期（公式サイトの記載では${p.peakSeason}）` : "繁忙期"}の予約状況によって利用時の状況は異なるため、地域と時期が近い投稿を優先して参考にすることをおすすめします。</p>
            </div>
            <div className="rounded-lg border border-gray-200 bg-white p-5">
              <p className="font-bold text-gray-900 mb-2">3. 低い評価の理由を確認する</p>
              <p className="text-sm text-gray-600 leading-relaxed">追加料金・日程・仕上がりのいずれが原因かによって、ご自身に当てはまるかどうかが異なります。追加料金の条件は、上の料金表と公式サイトの注記でご確認いただけます。</p>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2 mt-6">
            <div className="rounded-xl border border-sky-200 bg-sky-50 p-5">
              <p className="text-xs font-bold text-sky-700 mb-2">公式情報から判断できる、利用に適したケース</p>
              <p className="text-sm text-gray-800 leading-relaxed">{p.fitFor}</p>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
              <p className="text-xs font-bold text-amber-700 mb-2">お申し込みの前に確認しておきたい点</p>
              <p className="text-sm text-gray-800 leading-relaxed">{p.checkBefore}</p>
            </div>
          </div>
          {p.affiliateUrl && (
            <div className="mt-8 rounded-xl border border-amber-200 bg-white p-5 text-center">
              <a
                href={p.affiliateUrl}
                rel="sponsored nofollow noopener"
                target="_blank"
                className="inline-block rounded-lg bg-amber-600 px-6 py-3 text-sm md:text-base font-bold text-white hover:bg-amber-700 transition"
              >
                {p.affiliateLabel ?? `${p.name}の公式サイトで最新料金を確認する`}
              </a>
              {p.affiliatePixel && <img width={1} height={1} src={p.affiliatePixel} alt="" style={{ border: "none" }} />}
              {p.extraAffiliates && p.extraAffiliates.length > 0 && (
                <div className="mt-4 space-y-2 text-sm">
                  <p className="text-xs font-bold text-gray-600">{p.extraAffiliatesHeading ?? "時間パックで申し込む場合"}</p>
                  {p.extraAffiliates.map((x) => (
                    <p key={x.href}>
                      {x.note && <span className="text-gray-600">{x.note}：</span>}
                      <a href={x.href} rel="sponsored nofollow noopener" target="_blank" className="text-amber-700 underline font-bold">{x.label}</a>
                      <img width={1} height={1} src={x.pixel} alt="" style={{ border: "none" }} />
                    </p>
                  ))}
                </div>
              )}
              {p.banner && (
                <div className="mt-4 flex justify-center">
                  <a href={p.banner.href} rel="sponsored nofollow noopener" target="_blank">
                    <img src={p.banner.img} width={p.banner.width} height={p.banner.height} alt={p.name} style={{ border: "none", maxWidth: "100%", height: "auto" }} />
                  </a>
                  {p.banner.pixel && <img width={1} height={1} src={p.banner.pixel} alt="" style={{ border: "none" }} />}
                </div>
              )}
              <p className="mt-2 text-[11px] text-gray-500">PR・{p.name}の公式サイトへ移動します。広告の有無は当サイトの掲載内容・評価に影響しません。</p>
            </div>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">よくある質問</h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <details key={f.q} className="rounded-lg border border-gray-200 bg-white p-4">
                <summary className="cursor-pointer font-bold text-gray-900 text-sm md:text-base">{f.q}</summary>
                <p className="mt-3 text-sm text-gray-600 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
          {related.length > 0 && (
            <div className="mt-10">
              <h2 className="text-lg md:text-xl font-bold text-gray-900 mb-3">同じジャンルを扱う業者の検証ページ</h2>
              <ul className="grid gap-2 sm:grid-cols-2">
                {related.map((x) => (
                  <li key={x.slug} className="text-sm">
                    <a href={`/review/${x.slug}/`} className="text-sky-600 hover:underline">{x.name}の口コミ・評判と公式情報</a>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="/review/" className="rounded-lg bg-sky-600 px-6 py-3 text-sm font-bold text-white hover:bg-sky-700 transition">他の業者の検証を見る</a>
            <a href="/ranking/" className="rounded-lg border border-sky-600 px-6 py-3 text-sm font-bold text-sky-600 hover:bg-sky-50 transition">大手3ブランドの比較</a>
            <a href="/areas/" className="rounded-lg border border-gray-300 px-6 py-3 text-sm font-bold text-gray-700 hover:bg-gray-50 transition">地域の店舗から探す</a>
          </div>
        </div>
      </section>
    </div>
  );
}

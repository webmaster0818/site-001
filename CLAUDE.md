# cleaning-choices.com（site-001）— ハウスクリーニング比較

Discord ch: `1481169542838489150` / push→CF自動ビルド（HTTPS push要トークン§16）
エリア量産: scripts/gen-areas.py＋area_data_group*.py

## 作業ログ

### 2026-07-01 トップのcanonical欠落を修正（MediaXAI全サイトcanonical点検依頼）
- 本番トップ(cleaning-choices.com/)にcanonicalタグが出力されていなかった（配下エリアページ等は正常）。cf-cache-status=DYNAMIC＝キャッシュでなく実配信で欠落。トップがlayoutのcanonical継承に依存していたのが原因
- app/page.tsx に `metadata.alternates.canonical="https://cleaning-choices.com/"` を明示追加→build→push(CF自動ビルド)→本番トップにcanonical反映を確認。title等の継承は維持
- ※別課題「/areas/xxx と /areas/xxx/ の末尾スラッシュ重複インデックス」はcanonicalタグとは別のリダイレクト正規化論点で未対応（戦略Phase0で対応予定）

### 2026-06-12 MediaXAI依頼: 最短・最大成長戦略（ASP以外）
GSC実数診断:
- 28日: クリック14・表示2,411・平均39.2位・CTR 0.58%。週500-700表示で横ばい
- 勝ち筋=区レベル（名古屋北4位/瑞穂8.3/東8、大阪市西区9位）。都市トップ弱い（横浜56.9/札幌47.3）

**発見①: URL重複** — /areas/hyogo と /areas/hyogo/ が別々にインデックス（18.8位と42位）＝評価分散。canonical/redirect統一が最優先のクイックウィン。
**発見②: サービス×エリア面が無い** — 「エアコンクリーニング {市}」系クエリが40-60位で受け皿なし。

戦略（Discord報告済み・承認待ち）:
- Phase 0 = スラッシュ統一＋勝ち筋区ページ強化＋Indexing API
- Phase 1 = サービス×主要都市ページ（3サービス×10都市）＋横浜・札幌の区展開
- Phase 2 = 掲載業者の料金集計の独自データ比較（pilates方式移植）
- KPI: 14→80クリック/28d（7月末）

### 2026-08-09 UI全面刷新+基盤修復（MediaXAI「A進めて。徹底的に直して」）✅
- ★根本原因発見: daisyUI未導入なのにdaisyUIクラスを1,175箇所使用=旧テンプレページがほぼ無スタイルだった→globals.cssに互換シム実装(card/btn/prose/collapse/table/badge/breadcrumbs等)で238地域ページが一斉正常化
- 指摘全消化: 偽受付時間バー削除・最終更新03.18削除・トップ日付8月化・インラインnavbar26撤去(+.navbar{display:none}保険)・インラインfooter260撤去→共通Footer.tsx新設(3列+運営者+PR表記)・パンくず統一スタイル・404詳細再建(company/3-6=おそうじ革命/東京ガス/カジタク/ベアーズ※サイト内既存データのみ・ranking/scene index新設)・地域404隣接リンク14修正・comparison sitemap除去
- デザイン: 深シアン(#0e7490)×紙白×Zen Maru Gothic見出し。Header刷新(CTA→/ranking/・初めての方へ→/guide/)。※Tailwind v4でlg:hiddenが未生成の罠→.only-mobileカスタムクラスで解決
- 絵文字712個/231ファイル一掃(✓★保持)は同日前半に実施済み。sitemap 292URL・GSC送信・本番全項目検証(スクショ付き報告id 1535939419775832156)
- 残: Phase B=13案件(未提携)の公式確認→ranking/サービス紹介掲載→提携後リンク差替。提案中=トップ「こんなお悩み」人物コメントの形式変更(架空の声に見えるリスク)
- 2026-08-10 二重ナビ再指摘→真因: agent除外dirのservices/company/ranking/scene配下に独自header14ブロック残存(特にservices=ナビ直リンク先で目立った)→全撤去。★教訓: 部分サンプル検証でなく**out/全HTMLのheader数機械監査**(≠1をゼロ確認)を標準化。本番11種別で確認・修正報告id 1536031139570122883

### 2026-08-15 D2完了: DB型サイト全面公開（D1+D2一括デプロイ）✅
- D1(c76e73a)=provider 3,526店舗ページ + D2を一括push
- D2内容: ①未作成24県ページ新設(app/areas/[pref]/動的ルート・既存静的dir優先仕様を利用) ②既存23県ページにPrefProviders組込(県別店舗一覧) ③/for-business/新設(掲載基準・訂正/削除依頼・新規掲載窓口) ④/areas/ハブに47県グリッド・HTMLサイトマップに47県+for-business・Footerにfor-business追加 ⑤provider側areaHrefのフォールバック撤去(47県全て実在のため常に県ページ直リンク)
- sitemap.xml=out/から決定的再生成で3,843URL(292→3,843)。PREF_PAGES(47県)をareaIndexData.tsに一元定義
- 機械監査: 全3,845頁でheader=1・絵文字0・内部切れリンク0。全providerが県ページへリンク確認済み
- ⚠️push後40分CF未反映(2回push・空コミット再トリガーも不発・本番は旧版292頁のまま実害なし)。ローカルビルド全パスのためCF側(ビルド失敗/無料枠500回/webhook不達)疑い→MediaXAIにダッシュボード確認依頼(id 1538022629191974986)。反映検知の常駐監視を設置済み→検知後に本番検証+GSC送信+完了報告
- 2026-08-17 CF失敗の真因判明: MediaXAIのビルドログスクショ=buildステップ3m52sでfailure(webhook不達ではない)。ローカル成功×CF失敗=SSG並列ワーカーのOOM推定→next.config.tsにexperimental.cpus:2を追加(3GB制限のローカル検証パス)して再push
- 2026-08-18 真因確定(ログ全文受領): 「Pages only supports up to 20,000 files」=ファイル数上限。Next16のセグメントキャッシュが__next.*.txt×8/頁を生成し34,993ファイル化。対策=next.config.tsにexitフックでビルド後__next.*.txt削除(26,892個・index.txtは残しクライアント遷移無傷)→8,101ファイルに削減。OOM説は誤り(cpus:2は維持)
- 2026-08-18 ★D1+D2全面公開成功(報告id 1538956179810549903): ファイル上限対策後のビルドでデプロイ成功。本番検証全パス(provider3,526/47県/for-business/sitemap3,843/schema)・GSC送信済み。次候補=D3独立系ゲート制/13案件ranking/週次インデックス観測

### 2026-08-18 company詳細の死にボタン削除（MediaXAI指摘）
- スクショの「お問い合わせ」「お気に入りに追加」=company/1-6サイドバー(旧テンプレ由来)。お問い合わせ=送信先なしの飾りモーダル/お気に入り=onClickなし→両方+モーダル削除・未使用import掃除・push済み(id 1539229218930425907)
- ★発見: company/1・2に架空口コミ(利用者A/B/C・日付付き)が旧テンプレのまま残存→削除承認待ち(providerの公式評価は出典付きで別物)
- 本番反映確認済み(company1-6全ページでボタン2種+モーダル消滅・200)・報告id 1539230191170101293。残=架空口コミ削除の承認待ち
- 「当然消して」承認→架空口コミ(利用者A-E)+★評価4.4-4.8+口コミ件数(580-1200件)を全削除(データ配列+表示セクション+ヘッダー星表示)。同根の架空数値として評価値も対象に含めた

### 2026-08-20 口コミ全出典化 第1弾（MediaXAI「口コミは全て出典付きのものに変えたい」）
- 棚卸し結果: 発言型の架空口コミ=トップ「こんなお悩み」6人(30代共働き主婦等+顔アイコン+「多くのお客様が利用」実績主張)のみ。areas228の「利用者の声」=一般アドバイス文(口コミ掲載ではない)。company架空口コミは8/19削除済み。provider3,526=出典付き公式評価で問題なし
- 対処: ①トップ=人物・発言・実績主張を全廃→悩み一般論6項目のリストに刷新 ②services一覧=出典なし★評価(4.4-4.8/580-1200件)8業者分+「口コミ数順」ソート+機能しない評価フィルタを削除(おすすめ順=データ順に) ③機械監査3,845頁でpersona/無出典rating残存ゼロ
- 本番反映確認(トップ架空人物0/services出典なし評価0)・報告id 1539789027325116506。次提案=公式評価データ枠(トップ+ranking)は「進めて」待ち

### 2026-08-23 「進めて」承認→公式評価データ枠実装(トップ+ranking)
- 結果: OfficialRatingStoresコンポーネント新設(公式レビュー100件以上を評価順に決定的選出・独自集計でない旨+確認日明記)→トップ6店+rankingハブ10店に配置。リンク切れ0/header1監査パス・本番反映確認・報告id 1540927313200291890

### 2026-08-27 ブランドハブ3ページ新設（「最新GSC見てネクスト実行」・id 1542378875621744742）
- 実測: ブランド指名が最大面(本舗系541i/ダスキン204i)だが「おそうじ本舗」単体の着地が個別store分散=ハブ不在
- 実行: /brand/{osoujihonpo,duskin,osoujikakumei}/ 新設(解説=company既存実在情報のみ・公式評価上位6・都道府県別全店舗索引)+全3,526 providerのブランドバッジ→ハブリンク化。監査(3,666リンク切れ0/header1)・sitemap3,846・本番3/3 200・GSC済
- 効果観測9/2週次

### 2026-08-31 P2P3完了（「p2p3進めて」・id 1543955254838693910）
- P2=上位20市区(GSC表示実績順・横浜103店〜名古屋北区4店)にCityProviders(住所市区名マッチの決定的抽出)をヒーロー直下組込。全20の店舗数を事前検証
- P3=year-end-package全面再構築(21行薄ページ→2026年版: 結論10-11月予約/箇所3種/料金業者選び/47県導線/FAQ4+schema・金額断定なし)
- sitemap lastmod21・本番検証(4市区+year-end title/FAQ)・GSC済。観測=P2 9月中旬/P3 10月。P1登録リクエストはコンソール待ち

### 2026-09-11 P1-P3+ranking再構築+おそうじ革命A8設置（一括実装日）
- P1: brandハブtitle「店舗一覧・対応エリア検索」化+Footer「ブランドから探す」列(全3,849頁監査)+TOP大手ブランド節(providers.json実数)
- P2: CTR実験=GSC表示上位50店(app/data/ctr_test_slugs.json)のみtitle/desc「近隣店舗と比較」。9/25判定→全展開or撤収
- P3: SeasonalCleaningNote(大掃除節)をGSC観測35市区ページに設置(挿入位置2パターン: CityProviders後/最終section後)
- ranking配下5ページ=404再建スタブ(23行)だったのを全再構築(aircon/bathroom=BrandCompareTable+相場+FAQ schema/cheap=相場+コツ/quick=手順型/review=公式レビューTOP10実数)
- おそうじ革命A8: KakumeiAffiliateCTA.tsx(提供コード改変不可・pixel必須)。設置=革命ハブ(banner付)/kakumei全452店/BrandCompareTable内。他ブランドリーク0を全数監査

### 2026-09-15 felmat提携8案件の掲載準備（MediaXAI「以下対応してほしい」・id 1549342804243652649）
- 新設: app/data/partners.ts(8社・公式一次確認・affiliateUrl null=CTA非描画)・components/PartnerCards.tsx(ジャンル別紹介枠)・/review/(ハブ)・/review/[slug]/(8ページ: 料金表/基本情報/特徴/確認できなかったこと/口コミの読み方/FAQ schema)
- 既存配線: ranking5(aircon/bathroom=tag別・cheap/quick/review=全社)・scene/moving-aircon・new-house(moving)・services/[category] ServicePageClient末尾(category→tag)・TOP(大手ブランド節直後・8社)・Footer・HTMLサイトマップ(PARTNERS動的)
- 照合: 8社の運営会社名・料金・特記をホストcurl+grep 24件中23件OK(migxlキャンセル料はFAQでなく特商法ページで確認済)。★判明: オン=47都道府県(felmat情報の43都府県は誤り)/清風=家庭用2台目割引なし(felmat情報と不一致)/ミガクる=基本2プラン/おそうじLabo=公式エリアは兵庫7市町(felmat情報の尼崎・伊丹より広い)/110番=運営会社の非公開化報道(9/9)のため上場表記は未確認扱い
- sitemap 3,846→3,855(regen_sitemap_clean.py・lastmod12件)。out 8,125ファイル(<20,000)
- 同日 計測リンク受領→設置(3189992): partners.tsにaffiliateUrl/Label/Pixel/banner。PartnerCardsと/review/[slug]でpixel(1x1 fmimp)必須・rel="sponsored nofollow noopener"・文言は提供コードのまま。監査スクリプト=scriptタグ除去後のfmcl/fmimpコード集合一致で確認(RSC payload重複で生カウントは不一致になる罠)

### 2026-09-22 D1: /price/ メタ欠落修正+canonical欠落34頁一括修正（「①進めて」）
- /price/にmetadata(title/desc/canonical)追加+h2→h1。監査でcanonical欠落34頁(export const metadataにalternates無し)を発見→自己参照canonicalを一括注入。62dcfbe。監査コマンド=out/全index.htmlのcanonical==自URL検査(404/_not-found除外)
- 次=A1(一覧154頁の店舗DB前面化)→A2(市区×サービス20頁)→B1B2→C1C2→A3D3

### 2026-09-22 A1: 地域一覧262頁を店舗DB前面型に統一（「②進めて」）
- app/components/AreaProvidersLead.tsx(slug→areaMap.json→providers.json住所マッチ)。ヒーロー直下(最初の<h1>後の</section>直後)に挿入。CityProviders/PrefProviders削除
- scripts/gen-area-map.py: areaIndexData.ts(AREA_INDEX/PREF_PAGES)をnodeで評価→areaMap.json(kind pref/city/ward・match・areaTerms・parent/children・count)。app/areas/実在dirと突合し不一致は異常終了。AREA_INDEX変更時は再実行
- 東京23区=label区名のみ/住所照合は「東京都中野区」。対応エリア(charge_region)は公式表記がlabelと一致(東京=区名/政令市=市+区)
- 監査: out/areas全頁でid="stores"・h1→stores順・店舗数==areaMap.count・内部リンク切れ0。0c732b7

### 2026-10-05 公開前チェック(site-precheck.py)不合格5項目を修正 → 全項目OK
- 構造化データ0(16種別277頁): layoutのJSON-LDがnext/script(クライアント注入)でHTMLに出ていなかった→WebSite/Organizationを素の<script>で静的出力(実在しないSearchAction・空telは削除)。地域ページはAreaProvidersLeadでBreadcrumbList出力([pref]動的ルートは既存があるのでbreadcrumbLd={false})
- og:image無し5頁(about/contact/privacy/terms/sitemap)にimages追加。★public/og-image.pngが存在せず本番404だった→scripts/make-og.pyで生成(数字なし)
- title重複13組: 同名区58頁のtitleを「市名+区名」(東京は東京都+区名)に。同名同住所のダスキン新宮2店は公式店舗ページ番号で区別
- h1×0の12頁: TOP/ranking/scene/services[category]/company[id]のヒーローh2→h1
- 被リンク≤1: provider198=「県内の他の店舗」を先頭6店固定→住所順の前後3店に変更 / guideハブ→guide-detail7 / rankingハブ→comparison5 / company=同カテゴリ業者リンク
- 未対応(要判断): layoutのFAQPage/ItemList/BreadcrumbList(ホームのみ)は全ページにクライアント注入されたまま。areaMapのprefSlugが市ページと同名の12県(長野・岐阜・熊本・広島・鹿児島・岡山・宮崎・富山・和歌山・福井・大分・高知)は県ページが実在せず、店舗ページの「県の業者一覧」リンクが市ページに着地する

### 2026-10-07 title/TOPの「最新」表記を外す + 同名区titleの市名漏れ10頁
- 実測(out/): title「【2026年6月最新】」40頁(名古屋16区+大阪24区)・TOP「2026年8月 最新版」1頁・layout継承のog:title「【2026年最新】」3,615頁・description「【2026年最新】」3頁 → 全て0。内容を今日確認していないため年月を進めず「最新」の語を削除（area titleは接頭辞のみ削除、他は維持）。TOPバッジは「厳選業者を徹底比較」
- 10/05の同名区58頁対応の漏れ: 大阪市中央区・名古屋市中区/南区/東区/緑区・大阪市旭区/鶴見区・横浜市旭区/鶴見区・東京都港区 のtitleに市名付与(title/og/twitterの3箇所)。sitemap lastmod 44
- 残: ranking4頁の「【2026年9月】」は日付表記(「最新」でない)のため据え置き。精査なし
- 公開前チェック 全項目OK（title重複は404系のみ）

### 2026-10-07 エリア238頁のカジタク行を公式に合わせて修正（P1・公開中の数字が事実と不一致）
- hours「10:00-19:00（年末年始除く）」→「10:00-17:00（年末年始除く）」（公式特商法）、description「仕上がり満足度97%を誇る高品質サービス」→「イオングループ運営。お客さま満足度95%（2025年 カジタク調べ）。」。カジタクのブロック内のみ置換（同じ時間文字列を持つ他社行238は未変更）
- ★発見: 238頁中、description/hoursを画面に出すテンプレは135頁（hoursは134頁）。残り103頁（県ページ=niigata/chiba等）は name/kitchen/bathroom/toilet のみ描画でhours/descriptionは非表示（ソースは修正済み）
- sitemap lastmod 238。公開前チェック 全項目OK

### 2026-10-09 Organization構造化データの1頁2個を解消（P2）+ 新潟市南区の「（0店舗）」見出し修正（P4）
- 実測(out/ 3,869 HTML=sitemap 3,866+404.html+404/+_not-found/): `"@type":"Organization"` 文字列は合計7,397個。1個=341頁・2個=3,528頁（provider 3,525＋brand 3）。10/8の「3,869個>3,866頁」はファイル数ベースの数え方で、3超過分は404系3ファイル（重複ではない）。本当の重複は上記3,528頁
- 原因: layoutが全頁にサイト運営者Organizationを出力＋ provider頁が LocalBusiness.parentOrganization に `{"@type":"Organization"}` をネスト、brand頁がブランドをトップレベルOrganizationで出力
- 修正: provider= `parentOrganization(Organization)`→`brand:{"@type":"Brand"}` / brand頁= `Organization`→`Brand`（url追加）。after: 3,869頁すべて Organization 1個（合計3,869）、Brand 3,528。precheck集計 {WebSite 3866, Organization 3866, LocalBusiness 3525, Brand 3}
- /areas/niigata-minami/: 本番h2「新潟市南区のハウスクリーニング店舗一覧（0店舗）」の直下に近隣対応店舗10件が並んでおり見出しと中身が不一致 → AreaProvidersLead で「域内0かつ近隣>0」のときのみ h2 を「{地域}に対応するハウスクリーニング店舗（近隣N店舗）」に。「域内に所在する店舗は公式で確認できていません」の文は維持。該当は238頁中この1頁のみ。削除・noindexなし
- sitemap lastmod 3,529（provider 3,525＋brand 3＋niigata-minami）。公開前チェック 全項目OK

### 2026-10-09 提携8社 /review/ の「口コミ・評判」対策（12:00成長ルーチンC・GSC 28日 全て圏外）
- 対象: migxl・on・kireiyu・seifu・nac-duskin・four-l・osouji-labo・housecleaning110（おそうじ革命は同日新設のため対象外、カジタクはリンクコード待ち）
- 競合（各社 口コミ/評判 上位）は「良い/悪い口コミの傾向」「作業時間」「立会い」「予約の取りやすさ・繁忙期」「破損時」「キャンセル」「おすすめする人/しない人」「他社比較」を持ち、うちは料金表＋汎用の読み方3視点のみだった。口コミ本文はサイトルール上書かない→「口コミで気にされやすい点を公式情報で確認」表（論点×公式原文要約×確認ページ）で代替
- テンプレ追加（partners.ts の任意フィールド）: publishedAt / peakSeason / reviewPoints / officialFaqs / checkedPages。WebPage JSON-LD（datePublished・dateModified）・公開日/最終確認日表示・FAQPage に公式FAQを追加。汎用文の「エアコンの機種」「繁忙期（5〜8月）」は各社公式の繁忙期に置換（記載なしは月を書かない）
- 公式生HTML再確認（2026-10-09）で直した差分: ミガクる エリア「47都道府県」→公式は関東・関西・東海の10都府県中心（47の語は公式に無い）・居住中の扱いは公式内で揺れ / おそうじLabo キャンセル前日→前々日・水回り2点29,800→28,800円・「大阪府全域」→公式一覧は26市町 / キレイユ 200店舗→230店舗超 / 清風 業務用室外機8,800円・市区町村一覧・支払表記がFAQと特商法で不一致 / ナックダスキン サービス別エリア（エアコンは1都3県）・支店34 / フォーエル 実績年数（10年以上/20年以上）と追加料金注記が公式内で不一致→併記 / 110番 公式サイト=hoycambiomibombilla.com、運営会社の公開買付け（2026-09-10〜10-27・上場廃止予定、9/9適時開示）・キャンセルは規約上加盟店へ直接・キャンセル料記載なし
- 公式で確認できず残したもの: ナックの浴室/キッチン料金（画像のみ）・キャンセル規定・休日料金額、各社の再施工保証、保険会社名/上限
- ⚠️調査時に felmat 計測リンク(fmcl)へアクセスあり: 清風 4回（GET、14:10頃）・フォーエル 1回（HEAD）・110番 2回（HEAD）。以後は公式ドメイン直接のみ。**計測リンクは調査で開かない**
- 変化したHTML 21頁（review 9・ranking 5・services 3・scene 2・TOP・/review/）→ sitemap lastmod 21。precheck ✅ 全項目OK（3,867頁）。計測コード集合は旧outと一致
- source db81c7a → 本番反映 約4分 → 8頁 200・title【2026年10月確認】・dateModified 2026-10-09 確認 → Indexing API 20/20

### 2026-10-10 近隣エリアの自己掲載13頁を解消（P4）+ ranking4頁titleの【2026年9月】削除（P4）+ おそうじ革命説明文の公式表記版（wipのみ）
- 近隣エリア: /areas/niigata-minami/ の「新潟市南区」ボタンは実体が /areas/niigata-chuo/ へのリンク（ラベルだけ自区名）。全238頁の監査で同現象13頁（熊本4・新潟7・相模原2、すべて「○○市中央区」リンクが自区名表記）。原因= scripts/gen-areas.py が近隣リンク挿入後に `replace("中央区", ward)` を走らせていた → プレースホルダで文字列置換後に差し込むよう修正。13頁はラベルを実リンク先名（○○市中央区）に。本番 before 13/13 → after 0（out/ 238頁でも0）
- 範囲外で発見（未修正）: 札幌10区・仙台5区の近隣リストで「北海道」「宮城県」ラベルが /areas/sapporo/・/areas/sendai/（市ページ）へリンク＝ラベルとリンク先の不一致15頁（県ページは未作成）
- ranking aircon/bathroom/cheap/review の title「【2026年9月】」: 9月に内容を確認した事実が無い（公式評価=2026-08-15確認、提携8社=9/15・10/9確認、大手3社比較は8月以前の情報）→ 年月を進めず削除。本文の「{verifiedAt}確認」等の確認日表記は維持。本番 2/頁×4=8 → 0。sitemap lastmod 17
- おそうじ革命（wip/osoujikakumei-facts・ローカルのみ・本番未反映）: エリア238ファイルの「約420店舗を全国展開。50日間の研修」→「全国でフランチャイズ展開。2ヶ月間の初期研修（イールシステム）」。公式生HTML＋ヘッドレス描画（top・/company/・/company/why-chosen・/franchise/・/locations/・/support/faq/）に総店舗数の記載なし。研修は消費者向けページ=「2ヶ月間」、/franchise/（加盟募集）には「50日間研修」「約2か月間の研修」の両表記。画面に出るのは135頁（他103頁は description 非描画）
- 範囲外で発見（未修正）: company/3・services/aircon にも「約420店舗」「50日間研修」、エリア233頁に「研修期間50日以上が一つの基準」、エリア238頁のおそうじ革命 hours「9:00-20:00（年中無休）」は公式（年末年始を除き営業）と不一致

### 2026-10-10（続き）おそうじ革命の営業時間「年中無休」を公式表記に（coordinator承認・本番）
- 公式生HTML（/support/faq/）=「年末年始を除き、土日祝日も営業しております」。ブランド共通の営業時間帯は公式に記載なし（top・/company/・/support/・/contact/・/price/）。店舗ページは店ごとに違う（例 aichi_chita=8時～20時・大晦日/元日も相談可、adachi_nishiarai/adachiku_toneri=記載なし）→「9:00-20:00」は確認できないため外した
- 全エリア238ファイルに おそうじ革命 エントリが2つずつある（重複: ①17,930円〜/9:00-20:00 ②17,050円〜・18,150円〜/8:00-20:00）。両方の hours（476個）を「店舗により異なる（年末年始を除き土日祝も営業）」に。旧生成スクリプト15本（create-*.py等）も同様。gen-areas.py はテンプレ chiba-chuo/page.tsx 経由で反映済み
- 本番実測（out/areas 274頁を全件curl・おそうじ革命カード内だけ数える）: 年中無休 268（134頁）→ 0。他社カードの年中無休 670 → 670（不変）。sitemap lastmod 238。966664b / CF deploy fa72ffcf
- wip/osoujikakumei-facts は隣接行のため衝突 → 966664b の上に同一内容で載せ直し（dde0ad3、旧a094c4f）
- 範囲外（未修正）: 重複エントリ②の料金 17,050円〜/18,150円〜 は公式（キッチン・浴室 17,930円）と不一致、説明「プロの技術力と低価格を両立…」も出典なし。1ページに同じブランドが2枚出ている

### 2026-10-11 県名ラベル→市ページの不一致を解消（札幌10区・仙台5区・京都市）
- 監査スクリプト（out/ 全HTML、<a>表示テキスト=都道府県名 かつ 行き先≠PREF_PAGES の県ページ ＋ BreadcrumbList の同条件）: before 21件/16頁（北海道→sapporo 10・宮城県→sendai 10・京都府→kyoto-city(自己) 1）→ after 0。BreadcrumbList は元から0（AreaProvidersLead が prefSlug で正しく出していた）
- /areas/hokkaido/・/areas/miyagi/ は D2 の [pref] 動的ルートで既存（本番200）→新設不要。札幌区=パンくず HOME>北海道>札幌市>区・ボタン→hokkaido。仙台区=HOME>宮城県>仙台市>区・ボタン→miyagi。札幌市・京都市ページのパンくずも県ページへ
- 再発防止: area_data_groupA.py の仙台・広島 parent_name（市slugに県名ラベル）を市名に。sitemap lastmod 17。a40f949

### 2026-10-12 朝ルーチン: /review/ 9本 URL検査 + エリア238頁 おそうじ本舗・東京ガスの行を公式に
- URL検査(GSC API): 登録済み3（migxl・nac-duskin・seifu）/ 検出-未登録5（on・kireiyu・four-l・osouji-labo・housecleaning110）/ 未認識1（osoujikakumei）、/review/ ハブも検出-未登録。全て200・index,follow・自己canonical・sitemap掲載・/review/ ハブとTOP（osoujikakumei以外）からリンクあり → Indexing API 7/7（未登録6＋ハブ）。osoujikakumei はTOPからのリンクなし（エリアページの2エントリからは有り）
- 公式生HTML(2026-10-12): おそうじ本舗 /house-cleaning/kitchen/kitchen/=18,700円・/water/bathroom/=18,700円・/water/toilet/=9,900円（一致）。営業時間はブランド共通の記載なし、店舗ページで店ごとに違う（例 shop/detail/17347=8:30～18:00 不定休、20198=8:30～19:00 不定休。providers.json 1,876店中「8:00～21:00」は33店・「年中無休」は75店）。「47都道府県に対応」「早朝・夜間などの要望にも柔軟」は公式/about・/shop/にあり、「最大手」は無し
- 東京ガス kaji.tokyo-gas.co.jp: キッチン19,800・浴室(ウロコ取りなし)17,600・トイレ13,200円。開始時間帯 8:30～9:30/12～13/15～16/17～18（FAQ側は14～15も含む＝公式内で不一致）、土日祝可・12/29～1/4除く、支払いはクレジットカードのみ。対応エリア=東京・神奈川・埼玉・千葉の指定市区町村＋群馬・茨城の一部
- 修正: 238頁＋旧生成スクリプト17本（batch-update.py・create-*.py・kyoto-header.txt・update-17pages.py・update-companies.js）のこの2社のブロック内だけ置換。out/areas 新しい文言 134頁（各頁2箇所）、古い文言 0。sitemap lastmod 238。precheck 全項目OK。71199c9
- 作業は worktree（~/projects/site-001-wt1012）で実施。メインのチェックアウトに 10/11 から未コミットの providers.json・provider/[slug]/page.tsx（おそうじ革命 survey_rating 等）が残っているため手を付けていない
- 範囲外（未修正）: ①東京ガスが対応エリア外の約150頁（大阪・名古屋・札幌など）にも掲載されている → 判断待ち ②app/company/[id]/CompanyPageClient.tsx に東京ガスの旧説明文「独自の清掃技術をマスター」 ③エリアページの「ハウスクリーニングのミライ」「ホームクリーンサービス」は公式サイトを確認できていない

### 2026-10-13 P2: 会社ページの東京ガスを公式に + 会社ページ明白誤り3社 + ミライ/ホームクリーン調査 + /review/ URL検査
- 東京ガス（kaji.tokyo-gas.co.jp 生HTML 10/13再確認=10/12と同じ）: company/4・services/kitchen の「大手ガス会社が運営…独自の清掃技術をマスター…高品質」「東京・神奈川・千葉・埼玉」→ 公式の対応エリア（1都3県指定市区町村＋群馬3市・茨城7市町）・クレジットカードのみ・土日祝可(12/29〜1/4除く)。浴室19,800→17,600（鏡のウロコ取りなし。ありは22,000）・トイレ13,200追加
- 明白な誤りのみ修正: 革命 company/3「年中無休」→年末年始除く（公式FAQ）/ カジタク company/5 10:00〜19:00→10:00〜17:00（/guide/law）/ ベアーズ company/6・services/kitchen キッチン17,600→18,920（17,600は換気扇）・時間→受付9:00〜18:00（年中無休）
- 未修正（数えただけ）: 本舗=「業界最大手」公式に無し・時間9:00〜20:00は共通記載なし・損害保険/全員有資格者は未確認 / ダスキン=1963・約1,600拠点・料金3種・時間は servicemaster トップ生HTMLで確認できず / 革命=約420店舗・50日間研修・業界最安クラス・追加料金なし（wip/osoujikakumei-facts と同件・判断待ち）/ カジタク=浴室16,500は公式に無し（公式トップは19,580円〜「キャンペーン中」）/ ベアーズ=対応エリア6都府県は未確認（公式に都道府県別ページ多数）
- 「ハウスクリーニングのミライ」(mirai-clean.jp)・「ホームクリーンサービス」(homeclean-service.com): 両ドメインとも DNS NXDOMAIN・whois 未登録。Web検索でも事業者見つからず。全238頁に掲載（1頁1枚ずつ）、うち134頁は「公式サイト」ボタンで未登録ドメインへリンク → 判断待ち（第三者がドメイン取得すると誘導先になる）
- URL検査: on・kireiyu・housecleaning110=検出-未登録 / four-l・osouji-labo=登録済み（10/12クロール）/ osoujikakumei・/review/ハブ=未認識
- 作業は worktree ~/projects/site-001-wt1013（node_modules はシンボリックリンクだと Turbopack の next/font が失敗→ cp -c で複製）。メインの未コミット providers.json 等は未着手
- （同日 coordinator 指示）ミライ/ホームクリーンの「公式サイト」リンクのみ削除＝bbbb734: 238頁＋旧スクリプト16本の website 行を削除し、表示は `{company.website && (...)}` で条件描画（再生成でも戻らない）。本番 out/areas 274頁を全件curl: 両ドメインへの参照 0、掲載は各238頁のまま。sitemap lastmod 134。掲載自体を外すかは coordinator が翌日に既定案として宣言予定

### 2026-10-13 カジタク（felmat D7184U）リンクコード受領→設置（MediaXAI「適材適所で設置して」）
- partners.ts に kajitaku 追加（公式生HTML 10/13: /・/house-cleaning/・/about・/zipcode/area・/guide/law・/guide/terms-service）。テキスト E1140960＋600×500バナー 5114084E を /review/kajitaku/ と PartnerCards（TOP・ranking5・services aircon/bathroom/kitchen）に
- company/5 にテキスト N114090G（partnerSlug で描画）・浴室 16,500→19,580・area「全国対応」→43都道府県の対象市区町村。scene/year-end-package に大掃除セット紹介＋640×100 P114083X。1456×180 G114081O は未使用
- 公式内の不一致: キャンセル（規約=前々日正午以降50% / 特商法=前日正午以降50%）・支払い（特商法=カードのみ / about=AEON Pay・WAON POINT も）→併記。対応エリア一覧は43都道府県（山形・福井・長崎・大分なし）
- review の banner img に maxWidth:100%。sitemap +1（3,868）lastmod 14。precheck 全項目OK。7d24c26 → 本番 6頁でコード確認 → Indexing API 4/4
- 未修正: company/5 の「浴室で防カビコーティング」は公式で未確認

### 2026-10-13 アールクリーニング（A8 4X26）設置（MediaXAI）
- 公式 www.r-cleaning.com 生HTML（トップ・各サービス・対応エリア・ご依頼の流れ・安心のための取り組み・FAQ・運営会社）で partners.ts に r-cleaning 追加。運営=株式会社 Fire Works（杉並区）。テキスト 5YRHE＋300×250 601S1（A8はバナーにも別pixel → banner.pixel フィールド新設・review で描画）
- 未使用: バナー 609HT、テキスト「作業実績20万件突破」5YJRM（公式は現在50万件表記）
- 49acb47 は CF ビルド失敗（GitHub check-runs で判明・ログは CF ダッシュボードのみ）→ 空コミット e1743e4 で再ビルド成功。**反映しない時は api.github.com/repos/webmaster0818/site-001/commits/<sha>/check-runs で成否を見る**
- 本番4頁でコード・pixel確認、Indexing API 2/2

### 2026-10-14 朝ルーチン: ミライ/ホームクリーン 掲載ごと外す版（wip・未公開）+ /review/ URL検査
- `wip/remove-unverified-providers-1014`（6ebc27a、ローカルのみ・未push）: エリア238頁から2社を削除（15→13件）、本文「業者15社」→13社 134頁、旧スクリプト/テンプレ16本も削除。out: 2社名0頁・「15社」0頁・業者0件のエリア0頁、ranking/company/review/provider は元々掲載なし。sitemap lastmod 238。precheck 全項目OK（3,869頁）。10/15 に main へ merge→push 予定
- 既存課題（未対応）: 238頁の companies に「おそうじ革命」が2エントリ（key 重複）→ 13件のうち実質12社
- メインのチェックアウトにあった 10/11 の未コミット変更（providers.json・provider/[slug]/page.tsx＝公式口コミ評価 officialRating/survey_rating/hours_list/service_area/access・同市区町村店舗）は `git stash` に名前付きで退避（stash@{0} "wip-2026-10-11 provider口コミ評価…1014退避"）
- URL検査: on・housecleaning110=検出-未登録 / kireiyu・osoujikakumei・/review/ハブ=未認識（kireiyu は 10/13 検出-未登録→未認識）

### 2026-10-14 12:00成長ルーチン: /review/ 比較表＋相互リンク、カジタク/アールクリーニング公式再確認、「検出・未登録」調査
- 確認: /review/kajitaku/・/review/r-cleaning/ 本番200・sitemap掲載・TOP/review/ranking5/services3/sitemap(HTML)からリンク済み（カジタクは company/5・year-end-package も）。canonical自己・index,follow・robots.txt問題なし
- 競合（みん評・駅探PICKS・セレクトラ・オリコン(カジタクは家事代行部門)）: 口コミ出典（みん評/くらしのマーケット＋日付）・他社料金比較表（ダスキン/本舗）・おすすめ/非おすすめ・申込み手順・更新日。アールクリーニング記事は「20万件」「9,500円」など旧数字のまま
- 追加: ①全検証ページに「同じメニューの公式料金を他社と比べる」表（partners.ts の KEY_PRICES＝既存 prices からの抜粋のみ・比較相手は comparePeers=タグ重なり→料金項目数→自分の次から巡回）②「同じジャンルを扱う業者の検証ページ」相互リンク ③/review/ ハブ description にカジタク・アールクリーニング
- カジタク公式再確認(10/14): 最短日数が公式内で不一致（特商法=お申込日から5日後以降 / HC TOP FAQ「最短でもお伺いは3日後以降」/ カジタクとは？「申込から最短３日」）→併記に修正。お客さまの声（/user-voice/・サービス別構成）・宅配/家事代行の口コミ混在の注意・「早く終わったら他の所も掃除」を追加。対応エリア43都道府県（山形・福井・長崎・大分なし）再確認。confirmedAt 10/14
- アールクリーニング公式再確認(10/14): 感謝価格（10/20まで表示）・キャンセル前日15:00・2週間保証・1億円保険・Fire Works 一致。メニューに空室クリーニング・不用品回収・害虫害獣駆除を追加。お客様の声ページは無し。confirmedAt 10/14
- URL検査(10/14): review = 登録済み5（migxl・seifu・nac-duskin・four-l・osouji-labo）/ 検出-未登録4（/review/ハブ・housecleaning110・osoujikakumei・kireiyu）/ 未認識3（kajitaku・r-cleaning・on※10/13は検出-未登録）。サイト全体サンプル18: 登録済み11（provider 6/6・brand・guide-detail・ranking/review-ranking・scene・services/kitchen・TOP）/ クロール済み未登録3（areas/kyoto-fushimi・areas/saitama-kita・/ranking/）/ 404 1（areas/yokosuka 最終クロール4/23・現在200）/ soft404 1（company/4 最終クロール4/24・現在200）
- 見立て: 技術要因なし（canonical/noindex/robots/sitemap/200 すべて正常、/review/ ハブは全3,869頁のフッターからリンクされているのに未クロール、osoujikakumei は252頁からリンクでも未登録）。テンプレ重複率（8文字shingle）は登録済みと未登録で差が小さい（登録35〜39% / 未登録36〜46%）。→ 原因はページ単体より「サイト全体のクロール頻度の低さ」（4月の404/soft404が半年再クロールされていない、多くの最終クロールが8〜9月）＋ 3,869URL中3,525がprovider・238がテンプレ型エリア頁で、新規URLのクロール優先度が上がらないこと、と判断
- 修正後: 本文 約4,000〜5,000字→約4,700〜6,000字（osoujikakumei は 2,973→3,788字）。shingle 共有率は比較表・相互リンクで +4〜10pt（表の行が他頁と共通のため）
- 810f880 → CF success → 本番 12頁 200・比較表11頁（migxl は比較可能な料金なしで非表示）・相互リンク12頁・kajitaku/r-cleaning dateModified 2026-10-14。sitemap lastmod review 12件。precheck ✅ 全項目OK。計測コード集合は本番旧版と12頁とも一致
- Indexing API 2/14（kajitaku・r-cleaning のみ。3件目で429 → 停止。on 以下と company/4・areas/yokosuka は未送信）。sitemap 再送信 204
- ⚠️ ビルド前の out/ は wip/remove-unverified-providers-1014 のビルド物だった（ミライ/ホームクリーン行なし＝本番と不一致）。今回 main から再ビルドしたので out/ は main 相当に戻っている
- 提案（未実施・要判断）: ①Footer に提携11社の検証ページ直リンク（全頁の HTML が変わるので lastmod 一斉更新を伴う）②エリア238頁のテンプレ業者表（同じ業者・同じ文言が全頁に並ぶ）を店舗DB主体に縮小 or 薄いエリア頁の統合 ③provider 3,525頁の sitemap 分割（provider 用 sitemap を別ファイルにし、review/brand/ranking 等の主要頁の sitemap を小さくして GSC で個別にカバレッジ観測）④company/4・areas/yokosuka 等の古い 404/soft404 の再クロール依頼（GSC コンソールの「インデックス登録をリクエスト」）

### 2026-10-15 朝ルーチン: ミライ/ホームクリーン 掲載ごと外す（本番反映）+ おそうじ革命2重の原因調査
- `wip/remove-unverified-providers-1014` を main に merge（2ef4bcf・CLAUDE.md のみ競合→両方残し）。out/ と .next を消して main から再ビルド → out: 2社名0頁・「15社」0頁・「13社」134頁・3,869頁。precheck 全項目OK
- push 09:19 → 本番反映 09:23。本番: tokyo/osaka/yokohama/kobe-nagata/kyoto-shimogyo/kitakyushu-kokuraminami 200・2社名0・「15社」0（「13社」は区ページ側の本文）、エリア22頁サンプルで2社名/15社 0。sitemap 3,869
- Indexing API 4/4（tokyo・osaka・yokohama・kobe-nagata）
- おそうじ革命2重（未修正・判断待ち）: 228頁の companies 配列の1番目と12番目（エディオンハウスクリーンの次）。12番目は元「クリーンプロフェッショナルズ」（架空・cleanpro.co.jp。3/24 add-5-companies.py＝e9f8881、3/25 251cc21 で追加）を 4/10 cb091b9「全ページの架空情報を実在情報に修正」で名前とURLだけ「おそうじ革命」に一括置換したもの。説明文「プロの技術力と低価格を両立…」・窓クリーニングはクリーンプロフェッショナルズの文面のまま（料金・受付時間はその後の修正で革命の値に揃っている）。残り10頁（hiroshima/kawasaki/kyoto-city/niigata/sendai 等の書式違い）も同様に2エントリ

### 2026-10-16 朝ルーチン: 「名前だけ差し替え」行の全件照合（reports/2026-10-16-name-swap-audit.md）
- 履歴上の名前だけ置換は cb091b9 のクリーンプロフェッショナルズ→おそうじ革命のみ（判断待ち・未変更）。架空社名・架空ドメインは app/out とも0（旧生成スクリプトにのみ残存）。新たに おそうじ大使（URL先は太子町の地域店「おそうじ太使」）を発見→外す版 `wip/remove-osoujitaishi-1016`（1852577・ローカル）
- 917613f: ダスキン/アズマ/くらしのセゾン/エディオン/お掃除マスター/ベアーズの料金・受付時間・URLを公式値に（238頁＋旧スクリプト・lastmod 238）。本番238頁 全件新値・旧値0。未修正: サニクリーン料金（公式非掲載）、ベアーズ約64頁・アズマ約58頁が公式の対応エリア外

### 2026-10-16 デザイン全面刷新の依頼（MediaXAI「世界一洗練されたデザインに」・参考 kagi-trouble-navi.com）
- 依頼: 絵文字なし／Nano Banana Pro で高解像度の大きいモノトーン線画アイコン／業者の画像を取得して紹介枠にバランス良く／選択ボタンの色・デザイン統一／背景とのコントラストを考えた枠／TOPにエリア導線／スクロールで出てくるアニメーション／エリアで探す=kagi形式（東京都を最上部の別枠に23区・関東に東京都を入れない・全部折りたたみ・スマホで押しやすく）／23区の記事が無ければ作る／メインアイコン複数案／FV（信頼できそうな笑顔の女性作業者・うそのない数字・2ボタン）複数案
- 提案済み（id 1560536344336535572・1560536373302399009）: FV 3案＋ロゴ5案（scripts/gen-design-proposals.py・gemini-3-pro-image-preview 2K・出力 design-proposals/ は gitignore）。FV の数字=掲載3,525店舗・47都道府県・274エリア・エアコン8,800円〜（おそうじLabo 初回限定）。「〇分以内到着」「業界最多水準」は根拠が無いので不使用。ボタン文言は「お悩みから探す」（指示は「トラブル」→要確認）
- 23区は全23区のページが既にある（app/data/areaMap.json の tokyo-*）→ 新規作成は不要
- 次: FV・ロゴの選択待ち → 残りの改修
- 選択（06:17）: FV=案2・ロゴ=C を色付け → C-1（06:19）
- **第1弾 本番（6c9e459・15:35 反映）**: TopHero（FV案2・数字は providers.json/areaMap.json から計算）・TroubleGrid（9項目・紺の線画アイコン public/images/top/icon-*.webp）・AreaAccordion（東京都別枠＝23区＋多摩、関東に東京都を入れない、全部 <details> で閉じた状態、274エリア全リンク）・Reveal（IntersectionObserver・reduced-motion と JS 無しでは常に表示）。ロゴ C-1 → public/images/logo-mark.png・app/icon.png・favicon.ico・apple-touch-icon。CSS は globals.css の「TOP 刷新」ブロック（.cn-*）
- ⚠️ ヘッドレス Chrome の --window-size=390 は実際には約500pxで描画して切り取る（横はみ出しに見える）。スマホ確認は CDP の Emulation.setDeviceMetricsOverride（scratchpad の mshot.mjs）で scrollWidth==innerWidth を確かめる
- ⚠️ セクション見出しに <header> を使うと「header=1」監査に引っかかる → div
- 次: ①業者紹介枠に各社の公式画像 ②TOP残り・全体のボタン/枠/アイコン統一（WHY CHOOSE US の ✓★ も） ③OG 画像を新ロゴで
- **第2弾 本番（4d69b46）** MediaXAI 06:40「FVと数字の帯を両端まで／ファビコン／業者名が出る所は公式サイトのキャプチャを kagi と同じように」:
  FV・数字帯を全幅に。PartnerCards（全ページ共通）を kagi の「掲載している業者」形式＝公式トップのキャプチャ（public/images/partners/<slug>.webp 1280×800・撮影元と日付 app/data/partner-captures.json）＋「出典：〇〇 公式サイト（日付時点）」。TOP の大手3ブランド枠も同形式。特長（Reasons.tsx）＝事実の文言＋線画アイコン（旧「厳選された優良業者のみ」「口コミ比較」は削除）。.btn-cta/.btn-primary/.btn-outline をサイト全体で紺に上書き（globals.css 末尾）。TOP の二重フッター（page.tsx 内の旧 footer）を削除。ファビコンは /favicon-20261016.png（キャッシュ対策でファイル名を変更）
  計測リンク・pixel の集合は本番と22頁で一致。⚠️ キャプチャにはキャンペーン表示が写る（r-cleaning 10/20まで 等）・110番は「東証上場企業運営」表示（10/27 TOB 後に撮り直し）→ 撮り直し周期を MediaXAI に確認中
- 残: OG 画像を新ロゴで / サイト全体（エリア・review・ranking 等）の見出し・枠の統一 / 旧テンプレの水色リンク色
- **第3弾 全ページのテイスト統一（73eaac2）** MediaXAI 06:55「他のページもすべてテイストをそろえて」: globals.css 末尾の「サイト全体のテイスト統一」ブロックで旧テンプレの共通クラスを上書き（上部の帯 bg-gradient-to-r.from-primary / bg-blue-600 / from-green-600 / hero-section → 霧色＋紺文字・写真と波は非表示、bg-gradient-to-br の色付きアイコン枠 → 紺、text-sky/blue/green → 青緑、カードは細い枠・影なし）。✓1,145個を削除（229ファイル・見出しは削除、行頭は「・」）。会社/サービス別の業者画像を公式キャプチャ＋出典に（東京ガス kaji.tokyo-gas.co.jp・ベアーズ happy-bears.com を追加撮影、ベアーズは LINE ポップアップを閉じて撮影）
  ⚠️ **Tailwind v4 の .collapse は visibility:collapse**。daisyUI の collapse を使っていた旧FAQが234ページで全部見えていなかった → `.collapse{visibility:visible}`＋ラジオ式は答えを常に開く。daisyUI の steps（/guide/）も未スタイル → 非表示
- **OG 画像（7ab303f）**: scripts/make-og.py をロゴ C-1＋作業者の写真に。URL は og-image.png?v=20261016（477箇所）
- 定例: 毎月1日に scripts/capture-partners/run.sh で業者キャプチャ撮り直し（sites.md に登録・次回 11/1）
- **c0c4baa（MediaXAI 07:14 指摘2点）**: ①エリア238頁の「おすすめ業者詳細」の色付きアイコン → `app/components/CompanyShot.tsx`（エリアの companies.name → キャプチャ slug・出典つき）。サニクリーン・お掃除マスター・アズマ・くらしのセゾン・エディオンを追加撮影（計20社が partner-captures.json に）。おそうじ大使はキャプチャなし（外す判断待ち）。36県の [pref] 動的ページは業者枠が無いので対象外 ②/services/{aircon,bathroom,kitchen} の一覧が COMPANIES（大手6社×1サービス）だけ＝2件 → 提携業者（partnersByTag）を統合して10件。革命・カジタクは提携側のみ（/company/3・5 へは「会社情報」リンク）。料金はそのサービスのメニューだけ（無ければ「検証ページで確認」）。下の PartnerCards は二重になるので外した。お気に入りの死にボタン・未確認の特徴（業界最安クラス・50日間の研修）を削除
- **ce63dd9（MediaXAI 07:28・07:30）**: ①/services/ の対応エリア絞り込みが東京・神奈川・埼玉・千葉の4択だけ → 47都道府県（servesPref：県名・地方名 関東/首都圏/1都3県/関西/近畿/東海/九州/東北・「全国」で該当）②エリアの「おすすめ業者比較」表（217頁）の w-12 丸アイコン → `<CompanyShot compact />` の公式サムネイル＋表下に出典。⚠️ tokyo-minato は表の map 変数が `c`（company ではない）→ 置換後に tsc で確認すること
- **43926fe＋99be1f7（MediaXAI「外して」）**: エリア238頁から重複2つ目の「おそうじ革命」（元架空業者クリーンプロフェッショナルズの行）と「おそうじ大使」を削除（13→11件・「業者13社」→「11社」134頁）。43926fe は CF ビルド失敗 → 空コミット 99be1f7 で成功。⚠️ 旧一回限りスクリプト16本（create-*.py 等）には2社が残る＝再実行禁止（gen-areas.py は chiba-chuo テンプレ経由なので反映済み）。wip/remove-osoujitaishi-1016 は不要になった
- **c67862b（MediaXAI「ほかにも旧テンプレ残っていないかチェック」）**: 全3,869頁を機械監査（色付きアイコン・旧色/グラデ・イラスト・絵文字/★・お気に入り・header/footer≠1）。残っていた /areas/ ハブ → AreaAccordion、/ranking/ /scene/ /guide/ → cn-trouble-card / cn-reason（アイコン10点追加 public/images/top/）、ranking/scene の二重フッターと scene 詳細4頁の「© 2024」フッターを削除。監査結果すべて0
- **d565332（MediaXAI 09:11「areas配下のキャプチャやり切れてない（〇〇の店舗一覧）」）**: 店舗カードにブランド公式サイトのサムネイル（CompanyShot.tsx の StoreBrandShot・providers.json の brand コード honpo/duskin/kakumei → キャプチャ）。AreaProvidersLead・OfficialRatingStores・ranking/review-ranking・brand/[brand]（PartnerShot＋評価上位カード）・provider/[slug]（大きいキャプチャ＋近隣店舗カード）。監査＝out/ の /provider/ への card リンク 26,722 枚すべてに cn-store-thumb（漏れ0）。⚠️ 前回は「業者紹介」だけ見て店舗一覧を見落とした＝**「キャプチャを入れて」は、業者・店舗・ブランド名が出る全部品を out/ で数えてから完了報告する**

### 2026-10-16 おそうじ本舗の公式レビュー評価を取り直し（MediaXAI「（〜2026-08-15時点）この「時点」を月単位で最新化できない？」）
- `scripts/refresh-official-ratings.py`: honpo 全1,876店の店舗ページ .c-review__value と「N件」を読み直す。評価欄が件数だけ（スコア非表示＝公式 /policy/guideline/ の条件未満）の店は評価を消す。取得失敗は前回値と前回日付のまま。結果: 更新634・変化なし56・新規70・スコア非表示化192・取得失敗31 → 評価あり 886→764店
- 評価の「時点」は新フィールド `rating_checked_at`（verified_at は住所等の確認日のまま）。provider/[slug]・OfficialRatingStores・ranking/review-ranking は rating_checked_at ?? verified_at を表示
- 定例: 毎月1日に capture-partners と同時に実行（workspace/sites.md 登録済み・次回 11/1）

### 2026-10-16 サイト全体の文言をビジネス文書基準に（writing-standards §8・MediaXAI）
- e4d0bc6（+ 続きのコミット）: 共通部品（layout メタ・TopHero・Reasons・TroubleGrid・AreaAccordion・PartnerCards・OfficialRatingStores・AreaProvidersLead・SeasonalCleaningNote・BrandCompareTable・serviceDetailData）、provider テンプレ（3,525頁のメタ説明・チェックポイント）、review/ranking/services/guide/faq/price/scene/comparison/guide-detail/company/brand/areas ハブ・[pref] を「です・ます」「〜をおすすめします」「ご確認ください」型に。partners.ts は fitFor/checkBefore と地の文のみ（「」内の公式引用・affiliateLabel は不変）
- エリア238頁: テンプレ文言（全域対応！・徹底比較・本記事・賢く安く・⏰・失敗しない・〜しましょう等）を正規表現で一括置換、地域見出し364種（「〇〇、△△対策重要」型）を宣言形の文に手作業マップで置換、本文の「非常に」「お得」「しっかり」「もらえます」等も置換。二重語「中央区は中央区は」60頁を解消。同じ置換を scripts/area_data_group*.py と gen-areas.py にも反映（再生成で戻らない）。旧一回限りスクリプト（create-*.py 等）は未変更＝再実行禁止のまま
- 監査: out/ 全3,872 HTML で copy-audit の NG 語＋追加語（ましょう・徹底比較・失敗しない・確認日つき・⏰・お得・非常に 等）0件。計測コード集合 477頁が本番と一致。precheck 全項目OK。sitemap lastmod 3,865件（privacy/terms/contact/for-business 以外）
- 残る「！」「しっかり」「徹底」は ASP 提供のリンク文言と公式サイトの引用のみ（改変不可）
- 未修正（事実・要判断）: 「研修期間50日以上が一つの基準」「大手は必ず加入しています」「評価3.5以上が目安」（エリア228頁）、company/3 の features「業界最安クラス」「50日間の研修」「約420店舗」、本舗「業界最大手」「約1,900店舗」、/faq/ の相場（エアコン10,000〜15,000円）が TOP・/price/（8,000〜15,000円）と不一致、繁忙期の記述がページにより「3-4月・9-10月」と「5〜8月」で不一致、comparison 5頁・guide-detail 7頁・scene/airbnb・office は本文の無いスタブ

### 2026-10-17 形容詞＋です止め（「〜多いです」「〜高いです」等）の解消（writing-standards §8 追補）
- d238ff6: エリア228頁（chiba-chuo テンプレ＝gen-areas.py の雛形を含む）・トップ・/faq/ の自前文 266箇所を手作業マップで書き換え（例「セット割引が適用される業者が多いです」×227 →「セット割引を適用する業者が多くなっています」、「需要が高いです」→「需要が高い傾向があります」、「在宅が望ましいです」→「在宅での対応をおすすめします」、saitama の FAQ 質問文も）。意味・数値は不変。area_data_group*.py・gen-areas.py 本体には該当文なし
- 監査: main から再ビルドした out/ 全 HTML（本文・meta・JSON-LD・RSC ペイロード）で `(い|しい)です[。、）]` 0件（前 266・引用0）。計測コード集合 477頁が修正前ビルドと一致（本番とも抽出一致）。precheck 全項目OK。copy-audit --n 40 NG 0
- 未変更: 旧一回限りスクリプト（create-*.py・*-logic.txt・kyoto-header.txt）と app/areas/*/page.tsx.bak（ビルド対象外・再実行禁止のまま）に旧文言が残る

### 2026-10-17 期限切れ情報の最適化（MediaXAI「期限切れは、最適化して」）
- providers.json honpo-21289（おそうじ本舗 八戸ニュータウン店）の定休日「不定休(7月30日から8月5日まで臨時休業)」→「不定休」。臨時休業の期間が経過済みのため括弧書きを削除（公式店舗ページ https://www.osoujihonpo.com/shop/detail/21289/ は 10/17 時点でも同じ括弧書きが残っているが、期間は経過済み。定休日「不定休」は公式どおり）。反映先: /provider/honpo-21289/ と /areas/aomori/
- 継続確認（変更なし）: おそうじLabo「抗菌・防カビコートはキャンペーンで0円（終了時期未定）」= 公式 https://osojilabo.com/ で 10/17 も「抗菌・防カビコート無料プレゼント中！※終了時期未定」（通常+2,200円→0円）。アールクリーニング「感謝価格は10月20日までの表示」= 未来日のため対象外。ハウスクリーニング110番の公開買付期間（〜10/27）も未来日
- 計測コード集合 99件 修正前後一致。precheck 全項目OK
- （10/17 2回目・全数）main から再ビルドした out/ 3,872 HTML を「◯月◯日まで／月末まで／今月／20XX年◯月／キャンペーン／期間限定／早割／臨時休業／今年」等で全数検索 → 経過済みの期限は 0（af2f86ae 反映済み・本番 /provider/honpo-21289/・/areas/aomori/ とも括弧書き 0）。title・og・h1・description・headline の月表記は【2026年10月確認】11・【2026年版】3 のみ（当月）＝変更なし
- 日付のない「実施中」記載を公式で再確認（10/17・変更なし）: MIGXL 床ワックス等「【キャンペーン中】無料」= https://migxl.com/menu/all.html／フォーエル キャンペーン 1台目11,000円・2台目以降9,000円 = https://www.4l-japan.com/ac.html、早割 11/24申込・11/30施工まで = /campaign.html／カジタク スタンダード 14,300→11,880円・2台以上11,550円・お掃除機能付き 25,080→18,980円 = https://www.kajitaku.com/house-cleaning/airconditioner/（期限表記なし）／おそうじLabo 初回限定 総額1,000円OFF = https://osojilabo.com/。アールクリーニング 10/20・110番 TOB 10/27 は未来日（110番「東証上場企業運営」は 10/27 後に確認）
- 重複2つ目の「おそうじ革命」行（元クリーンプロフェッショナルズ）は 43926fe（10/16）で本番から削除済み＝238頁すべて革命1エントリ・説明文「プロの技術力と低価格を両立」0・大使0。wip/remove-osoujitaishi-1016（1852577）とも不要（作業不要）

### 2026-10-18 サニクリーンの料金・受付時間・メニューを公式表記に（朝ルーチン P2・本番）
- 公式（2026-10-18 生HTML）: https://www.sanikleen.co.jp/housecleaning/ ・/service/kitchen.html・/service/bathroom.html・/service/restroom.html はキッチン・浴室・トイレの料金表示なし＝「無料お見積もりサービス」で料金を案内。受付は全ページ「受付10:00〜16:00（土・日・祝日を除く）」（03-3276-7271）。メニュー＝エアコン・キッチン・浴室・トイレ・換気扇/レンジフード・フロア・まるごと（窓は無し）。エアコン税抜10,000円〜・換気扇税抜18,000円〜は「東京都内参考価格」（エリア表には列なし）
- 修正: 238頁＋旧生成スクリプト17本（batch-update.py・create-*.py 13本・update-companies.js・kyoto-header.txt・update-17pages.py）のサニクリーンのブロック内だけ: kitchen 17,600/bathroom 18,700/toilet 8,800円〜 →「見積もり制」、hours「9:00-18:00（年中無休）」→「電話受付 10:00〜16:00（土・日・祝日を除く）」、services の「窓クリーニング」→公式メニュー名。sitemap lastmod 238（2026-10-18）
- out/（表示HTML・サニクリーンの表行とカード内）: 旧料金 455/455/455箇所(238頁)→0、年中無休 134→0、頁全体の年中無休 376→242（他社分は不変）。precheck 全項目OK。計測リンク（app 内）48→48
- 未修正: description「全国対応の大手清掃会社です」の「大手」は公式に表現なし（47都道府県対応・50年以上の実績は公式にあり）
- 10/18 タスク「12番目のおそうじ革命を消す wip」は 43926fe（10/16）で本番反映済みのため作業なし（main: 238頁すべて革命1エントリ・大使0・「13社」0・「11社」134頁。本番 4頁サンプルでも同じ）

### 2026-10-19 朝ルーチン P1: 12番目「おそうじ革命」（元架空業者クリーンプロフェッショナルズ）の削除＝旧生成スクリプト側の後始末
- エリア238頁・gen-areas.py（chiba-chuo テンプレ経由）・scripts/area_data_group*.py は 43926fe（10/16）で反映済み＝main: 238頁すべて革命1エントリ、companies 実件数 11 と「業者11社」134頁が一致、架空社名・説明文「プロの技術力と低価格を両立」0
- 残っていた旧一回限りスクリプト16本（add-5-companies.py・create-*.py 13本・update-17pages.py・kyoto-header.txt）は原名「クリーンプロフェッショナルズ」/cleanpro.co.jp のままだった → ブロックを削除し、本文「業者13社」→「業者12社」（実件数12・おそうじ大使はまだ残る＝10/20 に wip/remove-osoujitaishi-1016 で外す）。py_compile OK。旧スクリプトは引き続き再実行禁止
- out/ 再ビルド: precheck 全項目OK（3,869頁）、計測リンク 1447→1447（ユニーク 54→54）、架空社名・大使 0
- wip/remove-osoujitaishi-1016 は最新 main に rebase（ページ側の大使削除は 43926fe で反映済みのため、旧スクリプトからの大使削除と「業者12社」→「11社」だけが残る）。未push

### 2026-10-19 12:00 成長ルーチン: 店舗ページ（provider 3,525頁）テンプレの強化（GSC 11〜20位の店舗クエリ）
- 対象クエリ（9/19〜10/16）: おそうじ本舗 名護 11.4位／ダスキン西都賀 レビュー 11.8（/areas/chiba/ に着地・店舗頁 duskin-1341847 は既存）／おそうじ本舗 敦賀 11.4／白河 10.5／菰野 10.9／ダスキン北伊丹支店 12.7
- 公式店舗ページ（10/19 生HTML）との差: ①title が「店舗名（県＋市区町村）」（例 おそうじ本舗　名護大北店（沖縄県名護市）、ダスキン西都賀サービスマスター｜千葉県千葉市若葉区…）→ うちは県名止まり ②公式は電話番号・クチコミ件数・標準料金を掲載 → うちは本舗の電話なし・評価点の無い店の件数非表示・料金なし ③ダスキンは店舗別レビューの掲載なし
- テンプレ（app/provider/[slug]/page.tsx）: title を「店舗名（県＋市区町村）の店舗情報・料金・対応エリア」（市区町村は住所から。政令市は区まで・郡部は郡＋町村・名前に市町村郡を含む自治体は先に照合）。h1 直下に「◯◯市を拠点とする…の店舗です」＋Googleマップ（住所検索）リンク。本舗/ダスキンにブランド公式の標準料金表（10/19 公式サービスページで確認・通常価格・出典リンク・注記）。本舗の評価点なしクチコミ件数を表示、ダスキンは「公式店舗ページに店舗別レビューの掲載なし」を明記
- refresh-official-ratings.py: 評価が整数（「5」）の店を読めていなかった（小数点必須の正規表現）→ 修正し 10/16 の取得キャッシュから再計算（--cache-date・通信なし）: 評価あり 764→941店（+177）。評価点なし店は件数のみ保持（10/16 時点の値に更新）
- 個別（10/19 公式店舗ページで確認）: 本舗4店に電話番号（名護大北 0120-06-2041・敦賀 0120-560-682・白河 0120-49-2007・菰野 0120-905-927）・クチコミ件数（名護 4・敦賀 8・白河 5.00/17件・菰野 4.94/16件）、6店の verified_at=2026-10-19（住所・営業時間・定休日・電話は公式と一致）。住所の県名二重 2件（kakumei-meguro_gakugeidai・kakumei-sakado_tsurugashima）を修正
- 未対応（件数のみ）: 本舗 1,872店は電話番号が未収録（公式店舗ページにはあり）。kakumei-saitama_hanno は slug=飯能だが住所が坂戸市。provider の og:title/og:url は layout 既定のまま（全3,525頁）
- out: 3,869頁・precheck 全項目OK・計測リンク 2256→2256・sitemap lastmod provider 3,525（URL数 3,869 不変）

### 2026-10-20 朝ルーチン: 店舗ページ 3,525頁の og:title・og:url を title・canonical と同じ値に
- 原因: provider/[slug] の generateMetadata に openGraph が無く、layout 既定（og:title=サイト名・og:url=TOP）を継承していた。Next.js は openGraph をオブジェクトごと置き換える（浅いマージ）ため、既定値を `app/siteOpenGraph.ts`（SITE_OPEN_GRAPH）に切り出し、layout と provider で共用（provider は `{...SITE_OPEN_GRAPH, title, url: canonical}`）
- 本番全3,525頁（sitemap の provider URL を全件 curl）: og:title=title 0→3,525・og:url=canonical 0→3,525、既定値 3,525→0。out/ の provider 以外 347頁の og/twitter メタは変化なし。計測リンク 3,395→3,395。precheck 全項目OK。a76c43d6（CF success）
- sitemap lastmod は変更せず（表示内容は不変・provider は 10/19 のまま）。Indexing API 送信なし
- 未修正（件数のみ）: og:description・twitter:title は provider 3,525頁とも layout 既定のまま。provider 以外で og:url=TOP の頁が 101（[pref] 動的ルートの県ページなど）
- kakumei-saitama_hanno（10/20 公式 https://www.osoujikakumei.jp/saitama_hanno/ 生HTML）: 公式の店名は「埼玉わかば店」、住所 〒350-0237 坂戸市浅羽野２−４−２１、電話 0120-849-242、対応エリア11市（埼玉7・東京4、公式も坂戸市は掲載なし）＝ providers.json と全項目一致。店舗紹介に「元々、おそうじ革命埼玉飯能店として４年ほど」＝旧店名の名残で、公式URLも saitama_hanno のまま。slug は公式URLのパスに合わせたものなので変更不要（変えるなら301・判断事項）。インボイス番号は公式に「インボイス登録済み」のみで番号の記載なし→ verified_at は据え置き

### 2026-10-20（続き）P3: provider の og:description・twitter と、provider 以外101頁の og:url（coordinator 指示）
- siteOpenGraph.ts に SITE_TWITTER を追加（layout も共用）。provider は `openGraph:{...SITE_OPEN_GRAPH,title,description,url}`・`twitter:{...SITE_TWITTER,title,description}`
- provider 以外で openGraph を持たない 49 ファイル（guide・ranking 6・faq・for-business・brand/[brand]・guide-detail 7・price・services-detail 10・review・review/[slug]・comparison 5・scene 6・company/[id]・areas/[pref]・areas/{hiroshima,kanagawa,kyoto,niigata,sendai,shizuoka}）に `openGraph:{...SITE_OPEN_GRAPH,url:<canonical と同じ式>}` を追加。out/ で変わったのはこの101頁の og:url のみ
- 本番 sitemap 全3,869URL（7f05f2d2・CF success）: provider og:description=description 0→3,525・twitter:title=title 0→3,525・twitter:description=description 0→3,525。provider 以外 343頁（TOP除く）の og:url=canonical 242→343・og:url=TOP 101→0。計測リンク 3,395→3,395。precheck 全項目OK。lastmod 変更なし・Indexing 送信なし
- 未修正（件数のみ）: 上記101頁は og:title・twitter はサイト既定のまま（og:title 既定 101）
- ⚠️ check-runs を未認証で20秒ごとに叩くと GitHub API の rate limit（60回/時）に当たる → 認証付き（adminトークン・値は出さない）で60秒間隔に

### 2026-10-21 朝ルーチン: provider 以外101頁（県ページ等）の og:title・og:description・twitter:title/description を各頁の値に
- `app/siteOpenGraph.ts` に `withPageSocial(metadata)` を追加（title・description・alternates.canonical を og:title/og:description/og:url と twitter:title/twitter:description に写す。画像・siteName はサイト既定）。10/20 に `openGraph:{...SITE_OPEN_GRAPH,url}` を入れた49ファイルを `withPageSocial({...})` で包む形に置換（og:url は canonical から自動）
- out/: 変わったのはこの101頁の og:title・og:description・twitter:title・twitter:description の4項目のみ（og:url 等は不変）。計測リンク 1738→1738（ユニーク 48→48）。precheck 全項目OK
- 本番 sitemap 全3,869URL（99d0f17b・09:33 反映）: og:title=サイト既定の頁（TOP除く）101→0、og:title≠title 101→0、og:description≠description 101→0、twitter:title≠title 106→5、twitter:description≠description 107→6。変化したのは101URLの4項目のみ・og:url≠canonical 0→0。計測リンク 1738→1738（ユニーク48→48・URL別集合も全一致）
- 未修正（件数のみ）: 独自 openGraph を持つ頁で twitter が title/description と不一致 5頁（about・contact・privacy・terms＝og は正しいが twitter:title/description がサイト既定、areas/tokyo＝twitter:title が「…おすすめ比較 | クリーンナビ」で title の「| 料金・口コミ」なし・twitter:description 不一致）

### 2026-10-22 朝ルーチン P3: about・contact・privacy・terms・areas/tokyo の twitter:title/description を各頁の値に
- about/contact/privacy/terms は独自 openGraph（中身はサイト既定＋各頁の title/description/url と同じ）を削除して `withPageSocial({...})` で包んだ（og は出力不変）。areas/tokyo は og:image:alt が独自（東京都の…）なので withPageSocial を使わず twitter の title/description だけ title・description と同じ文字列に
- out/ 3,872 HTML の head（title・description・canonical・og:*・twitter:*）を前回ビルドと全件比較: 変わったのはこの5頁の twitter:title・twitter:description のみ。計測リンク 3,394→3,394（ユニーク100→100）。precheck 全項目OK。841bbf59 → 本番 09:27 反映、5頁とも twitter:title=title・twitter:description=description（before 0/5 → 5/5）、旧値 5→0、og は不変
- sites.md P3「TOP『優良業者のみ掲載』」: cleaning-choices の TOP には無い（Reasons.tsx の「厳選された優良業者のみ」は 4d69b466＝10/16 に削除済み、layout の FAQPage JSON-LD の「基準を満たした優良業者のみを掲載」も a58ec6c9 で削除済み）。本番 TOP・out/ 全 HTML とも「優良」0件。「優良業者のみ掲載」の指摘は growth/findings_jiro2_20261016.md の zouen-navi.com（companies.json）の項目＝取り違えと思われる

### 2026-10-23 朝ルーチン: エリア238頁のダスキン受付時間を公式表記に
- 照合（2026-10-23 公式生HTML）: ダスキン servicemaster のキッチン20,680・浴室22,000・トイレ10,340円（water/sm000080・090・100）＝一致。カジタク キッチン/浴室/トイレ&洗面所 19,580円〜（/house-cleaning/）・電話10:00～17:00 年末年始除く（/guide/law）＝一致。おそうじ革命 キッチン/浴室17,930・トイレ8,250円（/price/）＝一致
- 不一致1件: ダスキン hours「9:00-18:00（店舗により異なる）」は公式に記載なし。https://www.duskin.jp/inquiry/ の電話窓口（商品・サービス）=「0120-100100 フリーダイヤル/8時～20時・年中無休」（9時～18時は DDuet 会員サイト窓口・平日）→「電話受付 8:00〜20:00（年中無休）」に。238頁＋旧生成スクリプト17本のこの文字列のみ置換（ダスキンのブロックにしか無いことを確認）。sitemap lastmod 238
- out/: 新文言 134頁（各2箇所＝268）・旧文言 0。計測リンク 3,395（app 内 56→56）。precheck 全項目OK。92e51054
- 未修正（判断待ちのまま）: company/2 のダスキン workingHours「9:00〜17:00」・1963/約1,600拠点（会社ページ17件の判断待ちに含む）

### 2026-10-24 朝ルーチン P2: 会社ページ等6頁のダスキン サービスマスターを公式会社概要と照合
- 照合（2026-10-24 公式生HTML）: duskin.co.jp/company/profile/＝株式会社ダスキン 設立 1963年2月4日、/company/history/＝1971年1月 サービスマスター事業開始、/company/business/cleancare/＝サービスマスター 1,222拠点（2026年3月末現在・国内）。servicemaster 浴室 22,000（sm000090）・キッチン 20,680（sm000080）・トイレ 10,340（sm000100）。duskin.jp/inquiry/ 電話 8時～20時・年中無休。公式のセット料金は「2メニュー以上で5%/10%OFF（DDuet クーポン）」で、固定額のセットは無い
- 修正（company/2・brand/duskin・services/bathroom・ranking 3頁＝BrandCompareTable）: 「1963年創業の老舗クリーニングブランド」「創業60年以上の実績」→「株式会社ダスキン（1963年設立）が1971年から展開」「1971年からサービスマスター事業を展開」、約1,600拠点→1,222拠点（2026年3月末現在）、浴室 19,800→22,000、company/2 の「浴室+洗面所セット 28,600・浴室+トイレセット 29,700」（公式に無い）→キッチン 20,680・トイレ 10,340（行数3のまま）、workingHours 9:00〜17:00→電話受付 8:00〜20:00（年中無休）。sitemap lastmod 6
- out/: 見える文字が変わったのはこの6頁のみ。旧値（1,600拠点 12・1963年創業 11・創業60年 11・9:00〜17:00 1）→0。計測リンク 3,394→3,394。precheck 全項目OK。75cd4651
- 未修正（件数のみ・判断待ちのまま）: ダスキン「損害保険加入済み」「プロの研修制度」は今日の公式ページで未確認。本舗「業界最大手」・約1,900店舗、革命 約420店舗等は会社ページ17件の残り

### 2026-10-25 朝ルーチン P2: 会社ページ等のダスキン「損害保険」「研修制度」とおそうじ本舗の店舗数を公式と照合
- 照合（2026-10-25 公式生HTML）: duskin.jp/faq/detail.aspx?id=634（清掃サービス全般）＝「万一の場合に備えて損害賠償責任保険に加入」。duskin.jp/servicemaster/ POINT2＝「教育されたスタッフがお伺いします」「スタッフへの教育を徹底」（「研修制度」の語は無し）。duskin.jp/manzoku/servicemaster/＝「満足の保証」（品質が充分でなかった場合はやり直し・サービス実施日を含む3日以内・土日祝除く）。本舗: osoujihonpo-fc.com（公式FC）＝「全国に1,765店舗（2023年9月現在）」「店舗数業界No.1 ※2026年4月期…市場調査（日本マーケティングリサーチ機構）」。osoujihonpo.com のトップ・/about/・/shop/ と hitowa 会社概要に店舗数の記載なし
- 修正: ダスキン「損害保険加入済み」→「損害賠償責任保険に加入」（company/2 features・guarantee、brand/duskin、BrandCompareTable＝ranking 3頁）、「プロの研修制度」→「教育されたスタッフが訪問」、company/2 説明文「専門的な技術と設備を備え、トラブル時のサポート体制を整えています」（公式で未確認）→満足の保証＋損害賠償責任保険。本舗 約1,900店舗→1,765店舗（2023年9月現在）（company/1・brand/osoujihonpo・services/aircon）、「業界最大手」→公式記載の「店舗数業界No.1」（2026年4月期・日本マーケティングリサーチ機構の調査）（company/1・brand/osoujihonpo・BrandCompareTable）。エリアページのダスキン/本舗ブロックには該当記述なし（エリアの「損害保険に加入している業者を選ぶ」は一般論で対象外）
- out/: 見える文字が変わったのは8頁のみ（company/1・2、brand/duskin・osoujihonpo、ranking 3、services/aircon）。ダスキンの損害保険加入済み 11→0（全体 22→11＝残りは本舗）・プロの研修制度 1→0・約1,900店舗 12→0・業界最大手 11→0。計測リンク 1158→1158。sitemap lastmod 8。precheck 全項目OK。c77d387f
- 未修正（件数のみ）: 本舗「損害保険加入済み」11（5頁）は今日は未照合。company/1 本舗説明の「スタッフは全員、独自の研修プログラムを修了した有資格者」（公式トップは「皆厳しい研修を受けています」・有資格者は未確認）。本舗 1,765 は2023年9月時点の公式値（当サイト集計 1,872 とは別物）
- ⚠️ c77d387f は CF Pages で約25分 in_progress の後 Build failed（ローカルビルド・precheck は成功・ログは CF ダッシュボードのみ）→ CLAUDE.md コミットの push で再ビルド

### 2026-10-26 朝ルーチン P2: おそうじ本舗「損害保険加入済み」「全員が研修を修了した有資格者」・おそうじ革命「約420店舗」を公式と照合
- 照合（2026-10-26 公式生HTML）: 本舗 osoujihonpo.com/house-cleaning/faq/service/＝「万一に備えて責任保険に加入しております…補償期間は作業後30日間です」（「損害保険」の語は無し）。トップ・/about/＝「おそうじ本舗のスタッフは、皆厳しい研修を受けています」、faq/working_staff/＝「サービス、技術、接客など一定以上のクオリティーに達した『おそうじ本舗』ライセンス保持者が担当」（「全員」「有資格者」は無し）。革命: osoujikakumei.jp のトップ・/company/・/franchise/・/faq/・/locations/（JS描画）・news/archives/196（10月25店舗開店）、運営会社 kireione.co.jp/company のいずれにも総店舗数の記載なし。トップ＝「全国の各エリアに対応しています（一部を除く）」「万一の事故にも損害保険加入」、/faq/＝「損害賠償保険に加入」、/franchise/＝「50日間研修」（＝既存の「50日間の研修」は公式表記どおり）
- 修正: 本舗 損害保険加入済み→「責任保険に加入（補償期間は作業後30日間）」（company/1 features・guarantee、brand/osoujihonpo、BrandCompareTable＝ranking 3頁）、company/1 説明「全員、独自の研修プログラムを修了した有資格者」→皆厳しい研修＋ライセンス保持者が担当（公式文言を引用）。革命 area「全国対応（約420店舗）」→「全国対応（一部地域を除く）」、説明「全国約420店舗を展開」→「全国の各エリアに対応（一部地域を除く）」、特徴「全国約420店舗展開」→「損害賠償保険に加入」。エリア238頁（表示は135頁）の革命ブロック「約420店舗を全国展開しています。」→「全国の各エリアに対応しています（一部地域を除く）。」＋旧生成スクリプト16本の同文
- out/: 見える文字が変わったのは141頁（エリア135＋company/1・3、brand/osoujihonpo、ranking 3）。約420店舗 273→0・損害保険加入済み 11→0・有資格者の文 1→0。計測リンク 3,395→3,395。sitemap lastmod 141。precheck 全項目OK。aa05becf
- 未修正（件数のみ）: 革命「業界最安クラス」（company/3）・「技術力と価格のバランス」（エリア）は今日は未照合。本舗の店舗数 1,765 vs 1,872 は判断待ちのまま

### 2026-10-26 16:00 遅れ挽回ルーチン: 本舗ハブ・provider テンプレ・エリア要点（1デプロイ）
- 落ちたページ（provider 9本・areas/yokohama）の URL検査: 全て「送信済み・登録済み」・Google canonical=自己。provider の最終クロールは 9/1〜9/15（10/19 テンプレ改善は未クロール）、duskin-3632557 のみ 10/22
- 原因: 順位はほぼ不変で表示回数が激減（honpo-21057 42→2・honpo-17391 36→1）。「おそうじ本舗」「おそうじ本舗 店舗一覧」の表示が店舗ページ（5〜9位・クリックあり）から /brand/osoujihonpo/（「おそうじ本舗」23.6位）に移った＝ハブが受け皿になったが順位が低い。duskin-3632557 は「ダスキン服部南 レビュー」の検索自体が今期0（需要減）。yokohama は 50位台で表示半減（原因不明）
- 修正: ①app/data/brandPrices.ts に標準料金を共通化（全行 10/26 公式で再確認・ダスキン キッチン 20,680 追加・確認日 10/19→10/26。ダスキンの店舗別レビューなしの確認日は 10/19 のまま） ②brand/osoujihonpo・duskin: title「店舗一覧（全国N店舗）・料金・対応エリア」・h1「店舗一覧・料金・特徴」、冒頭に要点（店舗数・都道府県数・公式店舗検索）＋標準料金表、都道府県ジャンプ（#pref-xx）、FAQ4問＋FAQPage（出典・確認日つき）。おそうじ革命ハブは対象外（不変） ③provider: 所在の市区エリアページへのリンク＋パンくず4階層（1,655頁）。title は不変（10/19 変更から7日以内） ④AreaProvidersLead（274頁）: 冒頭に「要点」＝区内店舗数・近隣対応店舗数・本舗/ダスキンの箇所別標準料金
- out: 3,869頁・precheck 全項目OK・計測リンク 1738→1738（ユニーク48）。sitemap lastmod 3,565（provider 3,289・areas 274・brand 2）
- 判断待ち: おそうじ革命の provider 452頁・ハブは掲載中（10/16「外して」は重複2つ目の革命行と大使のみ）。kakumei-tokorozawa_seibuenmae 等は未変更

### 2026-10-27 朝ルーチン: ハウスクリーニング110番 TOB 後確認＋おそうじ革命「業界最安クラス」「技術力と価格のバランス」照合
- 110番（公式 hoycambiomibombilla.com 生HTML：トップ・/price/・/flow/・/faq/・/company/）: 運営企業＝シェアリングテクノロジー株式会社（名古屋・代表 片山善隆）・24時間365日受付・請負賠償保険・お見積り後の追加料金なし・料金（15,200/19,600/17,400/16,300/9,700/14,100/43,800/25,100/48,200/62,600/26,400/48,400/61,600円〜）・出張費注記・作業前支払いの注記・「東証上場企業運営」「東証上場」画像 alt とも変化なし＝当サイト修正なし。公開買付期間は本日 10/27 まで、結果は未公表（10/27 朝時点。sharing-tech.co.jp の IR ニュースは JS 描画で生HTMLから読めず、ウェブ検索でも結果・延長の開示は見当たらず）→ 10/28 以降に結果開示と公式表示を再確認
- おそうじ革命（公式 osoujikakumei.jp 生HTML：トップ・/price/・/faq/・/support/faq/・/company/・/franchise/）: 「業界最安クラス」の語は無し（公式＝「エアコンクリーニングは相場より安い」FAQ・「適正価格」「全国一律価格」/price/・「コスパ6年連続第1位（2020〜2025年 オリコン顧客満足度調査 ハウスクリーニング コストパフォーマンス）」トップ）。「技術力と価格のバランス」も無し（トップ＝「業界最長クラスの徹底した初期研修『イールシステム』で常に高い技術力と接客を維持」）
- 修正: company/3（CompanyPageClient.tsx）features「業界最安クラス」→「全国一律価格」（1頁）。precheck 全項目OK
- 判断待ち: 「技術力と価格のバランス」＝エリア 238ファイル（表示 135頁）＋company/3 説明文＝見える頁 136（100頁以上のため未修正）

### 2026-10-27 16:00 遅れ挽回ルーチン（2回目）: 所沢西武園前店・革命3店の要点、中央区10頁の書き分け、新潟アズマ・中野キッチン・大阪ランキングの冒頭の答え（1デプロイ）
- 店舗ページの個別追記 `app/data/providerExtras.ts`（テンプレ全体は不変・4店のみ）: kakumei-tokorozawa_seibuenmae に title/description 差し替え（「エアコンクリーニング・ハウスクリーニングの料金・予約方法」。provider title 前回変更 10/19＝7日ルール外）＋要点（所在地・公式の対応エリア70市区町村・予約の流れ・支払い・早朝/夜間・公式総合評価4.7/7件）＋全国一律の料金表（公式 /price/ と店舗ページ 10/27 生HTML）。aichi_owari_asahi（評価5.0/6件）・chiba_kisarazu・chitose_eniwa は要点＋料金表＋「ブランド全体はおそうじ革命の店舗一覧へ」（「おそうじ革命」での店舗ページ分散＝主ページはハブ）。title は3店とも不変
- 所沢の語は「＞所沢市 …人気/おすすめ/アクセス」形式が多く、順位計測ツール等の機械的なクエリの可能性（クリック0の一因）
- 中央区10頁に `ChuoWardSwitcher`（このページはどの中央区か＋別の中央区9件へのリンク）。osaka-chuo/tokyo-chuo の description・ヒーロー文に地名（心斎橋・難波／銀座・日本橋）、tokyo-chuo の h1 を「東京都中央区」に。title は不変
- niigata: 「アズマのホームクリーニングの店舗（新潟県）」枠（公式対応エリア＝新潟県は佐渡市・粟島浦村以外対応／FC一覧12店に新潟なし／電話 0120-120-083 平日9-17時・2026-10-27 公式）
- tokyo-nakano: title に「キッチン・浴室・エアコンの料金」、冒頭にキッチン料金の安い順表（頁内 companies から生成）。osaka: 冒頭に「ランキングの見方」＋3ブランド箇所別料金表＋/ranking/ 導線
- ⚠️ 判明（未修正・判断待ち）: アズマ公式の「対応できないエリア」は大阪・京都・兵庫・奈良・富山・石川・島根・沖縄が全域。当サイトはこの府県のエリア59頁（大阪30・京都13・兵庫13・富山・石川・沖縄各1）にアズマを掲載中（高知1頁は公式の対応/非対応どちらの一覧にも無し）
- out: 3,869頁・precheck 全項目OK・計測リンク 1,479→1,479（ユニーク81）・sitemap lastmod 17

### 2026-10-28 朝ルーチン: ハウスクリーニング110番 TOB 結果の確認＋おそうじ革命「業界最安クラス」の残り照合（サイト本文の修正なし）
- 110番 公式（hoycambiomibombilla.com トップ・/company/ 生HTML 10/28 09:10頃）: 「東証上場企業運営」「東証上場」表示は残ったまま（変化なし）
- TOB 結果: TDnet 一覧（10/27 全件・10/28 09:05 時点まで）に 3989 の開示なし。ウェブ検索でも結果（成立・不成立）の報道なし。決済開始日は 11/4 予定（9/9 開示）。sharing-tech.co.jp /ir/ /ir/news/ は生HTMLに該当なし（JS 描画）
- 当サイト partners.ts の記述（「買付期間 9/10〜10/27・上場廃止となる予定であることを前提」「公式サイトには『東証上場企業運営』の表示が残っている」）は現時点で公式と一致＝修正なし。→ 10/28 15時以降の結果開示・公式表示の変化を次回確認（成立なら「上場廃止となる予定」は維持、表示が消えたら括弧書きを更新）
- 革命「業界最安クラス」: ソース全体・out 全 3,872 HTML とも 0件（10/27 の company/3 修正で全消化）。out の「最安」はアールクリーニングの ASP 広告文言（PR 表記つき）のみ。本番 /company/3/ も 0件・「全国一律価格」1件を確認
- company/3 の残り表記も公式照合（osoujikakumei.jp 生HTML 10/28）: 「50日間の研修」= /franchise/「おそうじ革命だけの充実の50日間研修」「業界最長の約2か月間の研修」・/about/「2ヶ月間の初期研修（イールシステム）」／「追加料金なし」= トップ「追加料金、絶対ゼロ宣言！」・/faq/「記載の料金以外に…追加料金がかかることはございません」→ いずれも一致、修正なし。「技術力と価格のバランス」は判断待ちのため未変更

### 2026-10-28 16:00 遅れ挽回ルーチン（3回目）: 店舗名検索4店の要点・北区10頁の書き分け・本舗ハブFAQ2問（1デプロイ）
- クロール確認: 10/26〜27 に直した brand/osoujihonpo（最終クロール 9/23）・duskin（10/11）・kakumei-tokorozawa（9/16）・tokyo-nakano（9/4）・niigata/osaka（10/20）等はすべて修正前のクロール。sitemap lastmod は 10/26・10/27 に更新済み、ハブは TOP から1クリック・tokorozawa は革命ハブ/所沢/埼玉から1クリック＝クロール側の不備なし（Google 待ち）
- providerExtras に4店（公式店舗ページ 10/28 生HTML）: kakumei-chiba_yotsukaido（「お掃除革命」表記・78市区町村・評価5.0/2件・料金表）／honpo-20047（電話・営業時間・評価4.99/167件・対応サービス）／honpo-21429（公式クチコミ0件の明記・電話・定休日・対応サービス）／duskin-1351440（title/description をエアコンクリーニングに・対応エリア川崎区/幸区・営業時間・作業時間。provider title 前回 10/19）
- KitaWardSwitcher（北区10頁）: どの北区かの明示＋各北区のブランド別店舗数と相互リンク（「おそうじ本舗 北区」8.8位が神戸市北区に着地）
- brand/osoujihonpo FAQ: 電話番号（本部 0120-24-1000）・口コミ評判（公式評価の件数集計を providers.json から算出）。title は 10/26 変更のため不変
- out: 3,869頁・precheck 全項目OK・計測リンク 1,479→1,479（ユニーク81）・sitemap lastmod 15

### 2026-10-29 朝ルーチン: ハウスクリーニング110番 TOB 結果の確認（サイト本文の修正なし）＋/review/ URL 検査
- TOB 結果: TDnet 2026-10-28 16:00「MP-2606株式会社による当社株券等に対する公開買付けの結果並びに親会社、主要株主である筆頭株主及び主要株主の異動に関するお知らせ」（https://www.release.tdnet.info/inbs/140120261027556600.pdf）。応募 21,614,921株 ≧ 下限 16,030,200株で**成立**。決済開始 2026-11-04 付で MP-2606株式会社（東京都港区虎ノ門・代表 金子哲也・大株主 MBK Partners JC V, L.P. 86.93%）が親会社（議決権 85.74%）、AVI は主要株主でなくなる見込み。全株取得に至らなかったため、株主を公開買付者のみとする手続を経て上場廃止となる予定（時期は未定・決定次第公表）。開示時点の表記は「東証グロース」
- 公式 hoycambiomibombilla.com（トップ・/company/ 生HTML 10/29）: 「東証上場企業運営」「東証上場」表示は残ったまま
- 当サイト partners.ts（/review/housecleaning110/ 本番も同文）の「（東証・証券コード3989）…9月9日の適時開示で…上場廃止となる予定であることを前提…（公式サイトには『東証上場企業運営』の表示が残っている）」は 10/29 時点でも事実と矛盾しない（まだ上場中・親会社異動は決済後）＝修正なし
- 11/4 以降の作業（決済確認後）: 文言案「運営会社シェアリングテクノロジー株式会社（東証グロース・証券コード3989）への公開買付け（買付期間 2026年9月10日〜10月27日）は成立し（2026年10月28日適時開示）、2026年11月4日の決済によりMP-2606株式会社が親会社となった。今後、株主を公開買付者のみとする手続を経て上場廃止となる予定（公式サイトの表示は確認日時点）」。上場廃止日が公表されたら再更新
- /review/ URL 検査（10/29）: 登録5（four-l・osouji-labo 10/12／migxl・seifu 9/17／nac-duskin 9/15）・未登録6（kajitaku・kireiyu・on・osoujikakumei＝検出・未登録／housecleaning110・r-cleaning＝未認識）・ハブ /review/ ＝検出・未登録。Indexing 送信はしていない

### 2026-10-29 16:00 遅れ挽回ルーチン（4回目）: 相模原中央店・名護大北店の要点、中川区のエアコン料金即答、川崎区ダスキンの役割分け（1デプロイ）
- クロール確認: 10/26〜28 に直した16頁（本舗/ダスキンハブ・革命5店・中央区2・niigata・tokyo-nakano・osaka・duskin-1351440・honpo-20047/21429）は全て修正前のクロールのまま（kobe-kita のみ 10/28 クロール）。sitemap lastmod 更新済み・ハブは TOP から1クリック＝Google 待ち
- providerExtras: kakumei-sagamihara_chuo（3.9位・表示38でクリック0＝CTR。title/description に料金・予約、要点＝49市区町村・予約・支払い・キャンセル/最低料金・評価5.0/1件。provider title 前回 10/19）／honpo-19964（「おそうじ本舗 名護」11.3位。description・要点＝電話・営業時間・公式アイコン・名護市のもう1店。title 不変）。いずれも公式店舗ページ 10/29 生HTML
- nagoya-nakagawa: title/h1 にエアコンクリーニング・区内8店舗、冒頭に区内3ブランドのエアコン標準料金表（公式 10/29）
- kawasaki-kawasaki: 「川崎市川崎区 ダスキン エアコンクリーニング」カニバリ → 店舗ページ duskin-1351440 を主にし、区ページは全店比較と明記してリンク
- 落ち: honpo-21057/17391/19627＝表示 42→2・36→1・21→2（ハブへ移動・10/26 対策済み）


### 2026-10-30 朝ルーチン: 提携業者で最終照合が最も古い「ハウスクリーニングのオン」を公式と全項目照合＋110番 TDnet 確認
- 選定: partners.ts の confirmedAt は 9社が 2026年10月9日。うち 110番（10/27〜29 TOB 確認）・革命（10/26〜28）・MIGXL/フォーエル/おそうじLabo（10/17 キャンペーン再確認）は以後に一部照合済み。on・kireiyu・seifu・nac-duskin は 10/9 以降の照合なし → partners.ts の並び順で先頭の on を対象にした
- 公式 https://al-on.com/ 生HTML（2026-10-30）: トップ・/sv/price.html・/sv/faq.html・/sv/flow.html・/sv/area.html・/sv/payment/・/company/profile.html・/company/sctl.html・/hc/cup/aircon/・kitchen・rf・bathroom・lavatory・toilet・kireiyu・/hc/pack/w-p.html・sanitary_p・/hc/move/move.html
- 一致（修正なし）: 料金全行（壁掛け13,200・お掃除機能付き18,700・天井埋込26,400・室外機5,500／キッチン ミニ10,500・I字16,500・L字19,800・アイランド22,000・U字25,300／レンジフード16,500・プロペラ13,800／バス2帖17,600・以降1帖3,100・エプロン高圧4,400・風呂釜セット19,800／洗面・トイレ各10,200・以降1帖2,200／5点パック60,500・洗面ボウル1箇所+2,100（w-p）・サニタリー25,300〜／空室 1R/1K 27,500・29,700 ほか1LDK〜3LDK）、受付 9:00〜18:00 土日祝休・サービスは年中無休（年末年始除く）、47都道府県、損害保険・過失破損は損害賠償保険、支払4種・PayPay 上限は利用者設定・振込手数料客負担、キャンセル 前営業日12時・以降100%・月曜は金曜12時、2営業日以内に折り返し、会社概要（株式会社アロン・設立2012年9月・創業2011年9月・創業15周年）、繁忙期 12月・3〜6月、作業時間目安、駐車場実費、防カビ抗菌コート 2,200円/台 単独不可・室外機 床置きのみ単品不可、会員割引の記載、新居・退去先セット割（金額記載なし＝unconfirmed のまま）
- 追加: areaNote「対応エリア内でも訪問できない地域あり（公式サービスエリアページ）」（公式トップ/area「※対応エリア内でもご訪問できない地域がございます」。MIGXL と同じ扱い）。confirmedAt 10/9→10/30
- 110番: TDnet（3989）は 10/28 16:00 の TOB 結果以降、10/29・10/30（朝時点）の新規開示なし。10/20 16:00「臨時株主総会招集のための基準日設定のお知らせ」あり（スクイーズアウト手続の一環と見られる・本文未読）。文言更新は 11/4 以降のまま・本文変更なし
- out: 3,869頁・変化した HTML 16頁（TOP・ranking5・review9・scene2＝オンのカード/比較表の注記と確認日）・precheck 全項目OK・計測リンク 578→578（ユニーク23・href 集計）・sitemap lastmod 16（2026-10-30）

### 2026-10-30 16:00 遅れ挽回ルーチン（5回目）: 「おそうじ本舗」カニバリ＝ハブと店舗ページの役割分け（1デプロイ）
- GSC（9/30〜10/27・query＝「おそうじ本舗」page×date／device）: honpo-20084（町田駅前店）は 10/18 から毎日 3〜7表示・7位前後、ほかに志木本町 19567（26表示・5.2位）・笛吹 19173（20・6.8）・甲斐 18502（18・7.2）・宝塚仁川 19180（17・8.1）・京田辺松井山手 19299（12・6.2）など約50店が各地で 5〜9位。ハブ /brand/osoujihonpo/ は 55表示・22.6位。＝ブランド名検索に対し検索者の地域の店舗ページが出し分けられている（町田駅前店が特別なのではない）。主ページはハブのまま、店舗ページは「1店の連絡先」に役割を限定
- providerExtras に6店（公式店舗ページ 10/30 生HTML）: 要点＝活動拠点・電話（志木本町は電話欄が本部 0120-24-1000）・営業時間/定休・公式クチコミ件数/評価・対応サービス（公式アイコン）・同じ市内のおそうじ本舗の店数／description を電話・営業時間・標準料金に／hubNote（HONPO_HUB_NOTE）＝「『おそうじ本舗』とだけ検索した方へ」ハブへの導線。title は全店不変
- /brand/osoujihonpo/ description に店舗数・標準料金・本部電話（title は 10/26 変更のため不変）
- out: 3,869頁・本文が変わった HTML 7頁のみ・precheck 全項目OK・計測リンク 676→676（ASPドメイン href 集計）・sitemap lastmod 7（2026-10-30）
- クロール確認: tokyo-nakano 10/29 クロール（10/27 修正後）／areas/kawasaki-kawasaki は「Crawled - currently not indexed」（10/21）／ほかは修正前のクロールのまま

### 2026-10-31 朝ルーチン: 提携業者の照合の残り（キレイユ・清風・ナックダスキン）を公式と全項目照合（10/30 オンと同じ方式）
- キレイユ https://kireiyu.com/ 生HTML（2026-10-31）: トップ・menu/kireiyu・bathcleaning・keeper・mirrorcoat・setmenu・area/・guide/・guide/faq・guide/review・corporate/・corporate/tokutei・about・cp/u-next・contact → 料金全行（風呂釜 22,000／セット 19,800・バス 17,600＋1帖3,100・エプロン高圧 4,400・KeePer 浴槽16,500／浴室19,800／セット27,500・30,800・鏡 8,800/㎡）、47都道府県・230店舗超、支払（現金・PayPay／特商法は振込・カードも）、キャンセル前日12時・100%、2営業日以内、会社概要（アロン・2012年9月・MTG正規代理店）、口コミ84件、出張費・駐車場・作業時間 = 一致
  - 修正: ①総合受付「9:00〜18:00」→「（土日祝休）」を追記（トップ・お問い合わせ） ②頻度FAQ: 風呂釜洗浄ページ＝1〜2年に1回、よくある質問ページ＝「頻度に決まりはありません」と公式内で不一致 → 併記 ③services に「洗濯槽クリーニング（セットメニューページに記載・料金は問い合わせ）」を追加。U-NEXT コラボ（1,000円割引）は期間不明のため載せない
- 清風 https://seifu-ac.jp/ 生HTML（2026-10-31・サイトはリニューアル済み）: トップ・menu/・aircon-wall・housing-cassette・office・pricelist・guide/・faq・firsttime・sv/What・sv/area/・sv/flow・campaign/・company/・company/sctl・contact → 料金全行・駐車場2,000円上限・対応市区町村（全件同一）・支払（FAQ=現金/PayPay/カード、特商法=現金/振込/カード＝不一致のまま）・8年補償・2016年開始・3万台・6〜7月・20時目安・在宅必須・キャンセル100% = 全一致、修正なし（confirmedAt のみ）
- ナックダスキン https://nac-duskin.com/ 生HTML（2026-10-31）: トップ・branch_list・duskin-acclean・bath・kitchen・toilet・homecleaning・merrymaidcleaning・merrymaidservice・/law/・credit、nacoo.com/corporate/about/・/ir/stock/info/ → 料金（エアコン15,400〜/18,150/26,400/29,150・トイレ10,340〜/最低11,000/コート3,850・ハウスワイド75,900〜/100,100〜/106,700〜・おそうじ定額 20,900〜）、支店34（内訳一致）、東証プライム 9788・1971年5月20日設立、休日料金・駐車場・9年・28年・電話24時間/平日9-18 = 全一致、修正なし
  - メモ: エアコンページの「サービス提供地域は？（東京・千葉・神奈川・埼玉・茨城・福岡・愛知・札幌）」FAQ は HTML コメントアウト（非表示）。表示は h1「関東の」・meta「東京、千葉、神奈川、埼玉」= 当サイトの記載どおり。ハウスワイドの表示画像 alt は7地域・meta は4都県（表示側＝当サイトの記載を維持）。特商法のサービス提供エリアは「北海道、茨城、埼玉、千葉、東京、神奈川、大阪、兵庫、福岡」（愛知なし・支店一覧には名古屋＝春日井市あり）。浴室・キッチン料金は今も画像のみ、キャンセル規定は記載なし
- confirmedAt 3社 10/9→10/31。out: 文言が変わった HTML 4頁（review/・kireiyu・seifu・nac-duskin）・計測リンク 676→676・precheck 全項目OK・sitemap lastmod 4（2026-10-31）
- 11/1 月次の事前確認（実行せず）: scripts/capture-partners/run.sh・cap.mjs・cap-click.mjs・scripts/refresh-official-ratings.py あり、Chrome・node v25・PIL あり。partner-captures.json は20社（run.sh コメントの「全13社」は古い）・撮影元は全て公式ドメイン。本舗はポップアップのため cap-click.mjs で撮る（run.sh の webp 変換は run.sh 内だけ＝cap-click 後は変換を別途）。自動実行（cron/launchd）の登録はなし＝ルーチンで手動実行

### 2026-11-01 月次：業者枠キャプチャ撮り直し（20社）
- `bash scripts/capture-partners/run.sh`（20社）→ 本舗は cap-click.mjs で撮って webp 変換。全20枚を目視：ベアーズだけ LINE 友だち募集のポップアップが写った（固定位置・出たり出なかったりする）→ 撮り直し（クリック座標方式はポップアップ未表示のときにリンクを踏んで別ページになった＝不可。/tmp で fixed 要素を消す版を作って撮影、今回はポップアップ無しで撮れた）。おそうじラボは 10/16 と同じ構図（左がロゴの帯）で正常
- 写っている先方のキャンペーン表示：カジタク「11月30日まで」・東京ガス「注文期間 10/12〜11/8」・アールクリーニング「11月10日まで」・110番「東証上場企業運営」（公式トップの表示のまま）
- partner-captures.json の captured_at 20社とも 2026-11-01。precheck 全項目OK
- ⚠️ キャプチャの「（2026年10月16日時点）」が220ファイル（TOP・CompanyShot・services・company・エリア216頁）に手書きされていて、撮り直し後も古い日付が出る状態だった → `app/data/capture-date.ts`（partner-captures.json の captured_at の最新から「YYYY年M月D日」）に置き換え。以後は run.sh で撮り直せば表記も追従する。out/ で旧日付 0・新日付 3,816頁。計測リンク TOP 58=本番 58
- 月次：`refresh-official-ratings.py`（本舗1,876店）＝ 更新0・変化なし934・取得失敗45（前回値・前回日付のまま）→ 評価あり 941店（10/19 と同数）。評価・件数は 10/16 から変化なし（心斎橋 4.81/15件 等を目視照合）、rating_checked_at を 2026-11-01 に。⚠️ 1回目はバックグラウンド実行の時間上限（60分）で 1,700店付近で止まった → 同日のキャッシュ（/tmp/honpo-ratings-YYYY-MM-DD）を使って再実行で完了。所要は合計約85分（1.2秒間隔＋失敗時の再試行）。次回は最初から長い timeout で回す

### 2026-11-02 朝ルーチン: /review/ 未登録7URLの URL 検査再確認＋Indexing API 通知（サイト修正なし）＋110番 IR 確認
- URL 検査（11/2・sc-domain）: 登録5は変化なし（four-l・osouji-labo 10/12／migxl・seifu 9/17／nac-duskin 9/15 クロール・Google canonical=自己）。未登録: /review/・kajitaku・kireiyu・on・osoujikakumei・housecleaning110＝「検出 - インデックス未登録」（クロール記録なし・sitemap 経由で検出。housecleaning110 は 10/29 の「未認識」→「検出」に前進）、r-cleaning のみ「URL が Google に認識されていません」のまま
- 本番 HTML（?cb=）: 7URL とも 200・canonical 自己・robots index,follow・X-Robots-Tag なし・robots.txt 許可・sitemap.xml 掲載（lastmod 10/30〜31）。被リンク（out/ の href 頁数）: ハブ 3,872頁（全頁ナビ）・kajitaku 23・kireiyu 17・on 24・osoujikakumei 263・110番 24・r-cleaning 21＝登録済み（four-l 24・migxl 14・seifu 17）と同水準、TOP から全12本に直リンク → サイト側の問題なし＝クロール予算待ち
- Indexing API URL_UPDATED 7本送信（全 200）
- 110番: TDnet（3989）10/29・10/30・11/2 朝の新規開示なし。公式 IR（xj-storage AS03964）の最新は 10/28 16:24 臨時報告書。決済開始日 11/4 は 10/28 TOB 結果開示に記載済み、上場廃止日は未公表。10/20 基準日設定＝基準日 11/4・臨時株主総会 2027年1月上旬予定（議決権 85.74%＜90% のため株式併合ルート）→ 上場廃止は総会後。文言更新は 11/4 決済確認後（10/29 の文言案）

### 2026-11-02 12:00 成長ルーチン: おそうじ革命 所沢西武園前店の冒頭強化（1デプロイ）
- GSC（10/3〜10/30）: 所沢西武園前店系 6クエリ計 386表示・7.8〜8.6位・クリック0、全て /provider/kakumei-tokorozawa_seibuenmae/ に着地。表示の 238 は 10/3〜10/5 の3日間に集中（以後は毎日 5〜9）・デスクトップ 318/386・「＞所沢市 …おすすめ/人気/アクセス」形式＝順位計測ツール等の機械的なクエリの可能性が高い（10/27 の見立てと同じ）。URL 検査: 登録済み・最終クロール 9/16＝10/27 の修正もまだ Google に読まれていない
- title は 10/27 変更（d7cdedae）のため不変。公式店舗ページ生HTML（11/2）を再確認: 料金・住所・電話・対応エリア70市区町村・総合評価 4.7（7件）とも 10/27 と一致
- providerExtras（この1店のみ）: 冒頭1行目に「エアコンクリーニングの料金」即答、料金表に機種別（ビルトイン 14,300・家庭用天井埋め込み 20,900・家庭用床置き 14,300）とオプション（室外機 3,300・防カビ抗菌コート 2,750）、店舗責任者・開業（公式の店舗紹介「2025年6月より正式に店舗を開業」）、決済ブランド全量、掃除以外の相談（模様替え・家具移動・片付け）。description に確認日。テンプレの料金注記は「オプション」行があるときだけ文言を切り替え（他頁は不変）
- providers.json の verified_at（2026-08-15）は更新しない: 変えるとエリア27頁の確認日表記が連動して変わるため（今回は1店のみ確認）
- 競合: WebSearch（US 結果のみ・日本の検索結果は取れず）で出たのはミツモア・みん評・くらしのマーケット（ブランド全体・他店舗）で、この店の専用ページは見当たらず
- 「おそうじ本舗 店舗一覧」は /brand/osoujihonpo/ に着地（73表示・7.8位・1クリック）、「おそうじ本舗」は店舗ページへの地域出し分け（10/30 の見立てどおり）。ハブは要点・標準料金・都道府県ジャンプ・FAQ・公式店舗検索とも揃っており、追加なし
- out: 3,872 HTML 中、表示が変わったのはこの1頁のみ・precheck 全項目OK・計測リンク 676→676・sitemap lastmod 1（2026-11-02）。845f9cf4

### 2026-11-03 朝ルーチン: trust-audit C7（薄い16頁）のうち7頁に提携業者の公式データ表を追加・C5/C3 確認
- C7 16頁はいずれも h1＋1行＋ボタンだけの殻（本文38〜99字）。`app/components/PartnerFactTable.tsx` を新設し、partners.ts の公式確認データ（各社 confirmedAt つき）から主題の項目だけを業者横断で表にした（新しい調査値なし・「確認できません」行は除外）: warranty-comparison（guarantee 11社）・time-comparison（作業時間 7社）・cleaning-timing（peakSeason 6社）・before-checklist（キャンセル10・立会い4・駐車場7）・trouble-cases（仕上がり6・追加料金12）・bathroom-mold（カビの公式記載4社）・moving-aircon（moving 対応6社のエアコン料金）。title 不変・description を中身に合わせて変更・sitemap lastmod 7（2026-11-03）
- 材料が無い9頁（coupon-info・major-3-comparison（ベアーズのデータなし）・area-price-comparison・kitchen-oil・aircon-frequency・diy-vs-pro・office・airbnb・new-house）は触らず noindex/統合の A/B を判断待ち
- C5 /review/: 本文に出典つき口コミなし＝指摘どおり → title 案 A/B を判断待ち（変更なし）。C3 /review/kireiyu/「当サイトが効果を検証したものではありません」＝否定の断り書き＝誤検知

### 2026-11-04 朝ルーチン: 110番 TOB の決済確認（決済を一次情報で確認できず・partners.ts 修正なし）＋/review/kireiyu/ C3 の原文確認
- 確認時点 11/4 09:20頃。TDnet 11/4 一覧（9件・最新 09:00）に 3989 なし／10/29・10/30・11/2 も 3989 なし（最新は 10/28 16:00 の TOB 結果）。公式 IR（xj-storage AS03964）の最新は 10/28 16:24 臨時報告書。EDINET API はキーなしで未確認（401）。JPX 上場廃止銘柄一覧・監理銘柄ページに該当の掲載なし（監理指定は 9/9 の JPX 発表で確認）
- 10/28 開示の決済関連の記載は「決済が行われた場合には…11月4日付で親会社に該当」「異動が生じる見込み」＝予定であり完了の確認ではない。よって 10/29 の文言案は未適用（/review/housecleaning110/ は従来文・MP-2606 0件）
- 上場廃止日: 未公表。10/20 開示＝基準日 11/4・臨時株主総会 2027年1月上旬予定。10/28 開示＝具体的手続・時期は決定次第公表。公式サイト（トップ・/company/）の「東証上場」表示は 11/4 も残る
- /review/kireiyu/ C3「当サイトが効果を検証し」＝ partners.ts checkBefore の否定の断り書き（「当サイトが効果を検証したものではありません」）＝誤検知・修正なし。C7 9頁は判断待ちのまま不変

### 2026-11-04 12:00 成長ルーチン: 「おそうじ本舗」店舗ページ3店に料金の冒頭回答＋本舗の公式料金の値上げをサイト全体で訂正（1デプロイ）
- 発見: 公式の生HTML（2026-11-04）で本舗の料金が当サイト（10/26 確認値）と不一致。壁掛けエアコン 13,200→14,300円（2台以上 12,100）・お掃除機能付き 23,100→24,200円（同 22,000）・レンジフード/キッチン/浴室 18,700→19,800円。トイレ 9,900円・天井埋込 27,500円は一致。いつ変わったかは未確認（Wayback は 429）。ダスキン6ページは全行一致
- 訂正: brandPrices.ts（provider 本舗1,876頁・ハブ・エリア比較表の元）／エリア238頁と旧スクリプト17本の本舗ブロック kitchen・bathroom（アズマの浴室 18,700・東京ガスのトイレ 13,200 は別会社なので不変）／osaka・nagoya-nakagawa の表／ハブ FAQ・description／本舗8店の description／company/1 と services/aircon（12,100→14,300・20,900→24,200）。title は不変
- 確認日: BRAND_PRICES に brand ごとの checkedAt を追加。本舗 11/4、ダスキン店舗ページの表示は 10/26 のまま（無関係の1,197頁を動かさないため）。エリア比較表は両社とも確認したので 11/4
- providerExtras に3店（公式店舗ページ 11/4 生HTML）: honpo-21214 福井学園・21232 三島徳倉・21113 杉並和田。要点の1行目に料金＋電話・営業時間・クチコミ・対応サービス・同市区内の店舗数・ハブ導線。title 不変
- 競合: WebSearch は US 結果のみ。3店の専用ページはトクバイ（営業時間と駅距離）に近隣店が出る程度、ブランド全体はセレクトラ・my-best。駐車場代の負担は公式で確認できず書いていない
- out: 表示が変わった HTML 2,153頁（provider 1,876・areas 274・ハブ・company/1・services/aircon）・ダスキン/革命の provider は0頁。計測リンク 1,158→1,158（ASPドメイン href 集計）・sitemap lastmod 2,153（2026-11-04）
- 効果判定の注意: 本舗 provider 全店の料金表が同日に変わったため、10/28〜10/31 に変更した本舗店舗・ハブの判定窓に今回の訂正が混ざる

### 2026-11-04 16:00 遅れ挽回ルーチン: おそうじ革命ハブに公式料金と両表記・本舗6店の要点・八戸白銀店の公式404を明記（1デプロイ）
- /brand/osoujikakumei/: 料金の答えが無かった → 冒頭に公式 /price/ の全国一律料金表（11/4 生HTML）、title・h1 に「おそうじ革命（お掃除革命）」、FAQ 6問（料金・追加料金/駐車場・キャンセル・土日祝・保険・店舗の探し方）。title 前回変更なし（10/26 の変更は本舗/ダスキンのみ）。料金は BRAND_PRICES に入れず KAKUMEI_HUB_PRICES（入れると provider 452頁の title が変わる）
- providerExtras に6店（公式店舗ページ 11/4 生HTML）: honpo-12357 焼津小川・17888 甲府大里・19041 羽曳野古市・21289 八戸ニュータウン・16750 熊谷末広・21394 喜多見。title 不変。甲府大里は無料通話の記載なしで電話を通常番号のまま
- /areas/toyama-ken/: 店舗数と料金は冒頭にあり。ハブ導線1行だけ追加（slug 限定）
- honpo-21196 八戸白銀店: 公式店舗ページ 404・公式の八戸市一覧（河原木・城下・ニュータウンの3店）にも無し → 確認結果を冒頭に明記。閉店か移転かは未確認、削除は判断待ち
- カニバリ「ダスキンハウスワイドクリーニング川崎」: duskin-1351084 は多摩区のスマイル店で公式にハウスワイドの記載なし＝該当なし、導線は足さず
- 落ちたページ: honpo-21057 は表示 41→2（10/26 のハブ移動・10/29 の見立てどおり）。duskin 5店・21196 は順位ほぼ不変のまま表示が少数に減っただけで原因不明＝不変更。duskin-1800396 は slug と公式番号が違う（公式は 1800368・source_url は正しい）。duskin-1410268（3.7→3.9位・表示 60→42）・areas/hyogo（40.1→21.7位・表示 133→87）も原因不明
- out: 3,869頁・本番とのテキスト比較 233頁サンプルで変化は対象9頁のみ・precheck 全項目OK・計測リンク 676→676・sitemap lastmod 9（2026-11-04）

### 2026-11-05 朝ルーチン: さいたま市10区の路線記述を公式資料で訂正（点検 C3）＋110番 TOB 決済の確認（開示なし・partners.ts 修正なし）
- 点検 C3（浦和区・桜区）: 「体験・実績の疑い」は誤検知だが、路線の記述自体が誤り。同じ文が10区全部にあり、10区とも修正
- 誤り: 「JR、私鉄（東武・西武）などが通って」＝西武は市内に駅なし（西武公式の駅一覧に大宮・浦和・岩槻の名なし、市の各区資料にも記載なし）。東武は公式駅情報206駅の所在地を全件確認し、市内は7駅のみ（大宮・北大宮・大宮公園＝大宮区／大和田・七里＝見沼区／岩槻・東岩槻＝岩槻区）。岩槻区に「JR」も誤り。2文目「大宮駅、浦和駅、さいたま新都心駅など主要駅があり」も全区共通の流用で区ごとに不正確
- 根拠: さいたま市総合振興計画 基本計画（2006）第5部 各区の将来像（p044962）・東武駅情報 /railway/guide/station/info/・JR東日本 西大宮駅（StationCd=1723、計画策定後の2009年開業）。東武野田線は現名称の東武アーバンパークラインで表記
- 修正: 10頁の h3・1文目・2文目を区別の事実に。「交通の便が良好」は根拠がなく、緑区は市の資料がバスの役割が大きいと記すため削除。「業者の選択肢が豊富」以降は不変。title・description も不変。sitemap lastmod 10（2026-11-05）
- 未修正: 旧生成スクリプト create-saitama-wards.py / saitama-wards-data.py には旧文が残る（再実行しない）
- 同型の未確認（報告のみ）: 京都市11区「私鉄（JR・京阪・阪急）」＝JRは私鉄でない／千葉市6区「千葉駅、海浜幕張駅など主要駅があり」／北九州市7区「小倉駅、黒崎駅など主要駅があり」
- 110番: 確認時点 11/5 09:25頃。TDnet 11/4 全369件・11/5 6件（最新 08:30）に 3989 なし。公式 IR（xj-storage AS03964）の最新は 10/28 16:24 臨時報告書。sharing-tech.co.jp /ir/news/ /company/ に親会社の記載なし。JPX 上場廃止一覧に掲載なし。EDINET API はキーなしで未確認（401）。ウェブ検索でも決済完了の一次情報なし。公式サイトの「東証上場」表示は残る。文言案は未適用

### 2026-11-05 12:00 成長ルーチン: 本舗4店の冒頭に料金の答えと要点（1デプロイ）
- providerExtras に4店（公式店舗ページ 11/5 生HTML）: honpo-21022 千代田麹町・18011 木場・21388 安城和泉・21390 山口光。title 不変。料金は 11/5 に公式5ページで再確認し brandPrices と全行一致（標準料金表の確認日 11/4 は全店共通なので動かさない）
- 千代田麹町は同名の「おそうじ革命 千代田麹町店」と別ブランドである旨を明記。安城和泉は公式コメントの 2026年6月オープンと活動範囲。木場の携帯番号は公式に載るが転載しない
- honpo-21223 松阪上ノ庄店: 公式店舗ページ 404（11/5）・公式の松阪市一覧は松阪中央店のみ → 掲載は消さず本文も変えず報告のみ
- 競合: WebSearch は US 結果のみ。専用ページは見当たらず、トクバイの駅別一覧（営業時間・駅距離）に千代田麹町が出る程度。駅距離は公式に無いので足していない
- providers.json の verified_at は更新せず（連動を避ける）。out: 3,869頁・表示が変わったのは4頁のみ・precheck 全項目OK・計測リンク 676→676・sitemap lastmod 4（2026-11-05）

### 2026-11-05 16:00 遅れ挽回ルーチン: 本舗3店の要点・広島県にハブ導線・豊島区にソファの公式料金（1デプロイ）
- providerExtras に3店（公式店舗ページ 11/5 生HTML）: honpo-16953 大町・15533 我孫子駅前・20034 長崎戸町。title 不変。本舗の標準料金は公式ページで 11/5 に再確認し brandPrices と一致。我孫子は無料通話の記載なしで通常番号。携帯番号は転載せず
- /areas/hiroshima-ken/: 店舗数と料金は冒頭にあり。ハブ導線1行だけ追加（slug 限定・toyama-ken と同じ型）
- /areas/tokyo-toshima/: ソファの料金の答えが無かった → 要点の直後に区内に店舗がある3ブランドの公式値（本舗 5,500円／式・通常2人掛け、ダスキン Sエリア 布1人掛け 5,142円〜ほか、革命は訪問見積りで金額の記載なし）。title に「ソファ・エアコンの料金」、description も変更。h1 は主語「ハウスクリーニング」のまま
- 変更なし: osaka-konohana・naniwa・ikuno・nishinari（要点に店舗数と公式料金表があり、title・h1 に区名あり）、/brand/duskin/（冒頭に店舗数・都道府県ジャンプ・公式の店舗検索・標準料金あり）
- 触らず: /areas/nagoya-kita/ は 10/28（dda5994a）に KitaWardSwitcher を追加＝本文据え置き。growth-changes に記録がなく git log で判明
- honpo-16607 郡山横塚店: 公式店舗ページ 404（11/5）・公式の福島県一覧にも無い → 掲載は消さず本文も変えず報告のみ。honpo-19627 は公式 200
- 競合: WebSearch は「ソファクリーニング 豊島区」でユアマイスター・ゼヒトモ・くらしのマーケットが上位（料金の目安つき）。ダスキン・本舗の公式値はそれらに無いので足した
- out: 3,869頁・表示が変わったのは5頁のみ・precheck 全項目OK・計測リンク 676→676・sitemap lastmod 5（2026-11-05）

### 2026-11-06 朝ルーチン: 千葉市6区・北九州市7区の路線記述を公式資料で訂正＋110番 TOB 開示の確認（開示なし・partners.ts 修正なし）
- 誤り: 北九州市7区に同じ文「JR鹿児島本線、北九州モノレールなどが通っており…小倉駅、黒崎駅など主要駅があり、福岡市へも…」。若松区は鹿児島本線もモノレールもなく筑豊本線、モノレールは小倉北区・小倉南区のみ（公式13駅の所在地で確認）、小倉南区は日豊本線・日田彦山線。千葉市6区に同じ文「JR総武線、京成線、千葉都市モノレールなど…千葉駅、海浜幕張駅など主要駅があり、東京都心へも…」。美浜区は JR京葉線、緑区は JR外房線と京成千原線など
- 根拠（11/6 確認）: 北九州市 区政概要 令和8年版（files/000947111.pdf）・北九州市地域公共交通計画（files/000975769.pdf）・若松区/八幡東区の区役所アクセス・北九州モノレール公式 各駅ページ・JR九州 バリアフリー一覧（鹿児島本線・日豊本線の駅）／千葉市新基本計画 区基本計画（shinkihonkeikaku_123-136〜195-208.pdf・2012年）・花見川区 区のあらまし・市の区役所ページ（shisetsu/shiyakusho/0082・0081）
- 修正: 13頁の h3・1文目・2文目を区別の事実に。「交通の便が良好」「福岡市へも/東京都心へもアクセスしやすい」は根拠がなく削除。「業者の選択肢が豊富」以降は不変。title・description も不変。sitemap lastmod 13（2026-11-06）
- 美浜区は基本計画（2012）の「3駅」は書かない（2023年開業の幕張豊砂駅はJR東日本公式が403で未確認のため「など」）。駅と区の対応は公式資料で確認できた駅だけ記載
- 未修正: 京都市11区「私鉄（JR・京阪・阪急）」。旧生成スクリプト create-kitakyushu-wards.py 等には旧文が残る（再実行しない）
- 110番: 確認時点 11/6 09:18頃。TDnet 11/5 全536件・11/6 38件（最新 09:00）に 3989 なし。公式 IR（xj-storage AS03964）の最新は 10/28 16:24 臨時報告書。sharing-tech.co.jp /ir/news/ /company/ に親会社の記載なし。JPX 上場廃止一覧に掲載なし。EDINET は未確認。公式トップの「東証上場企業運営」表示は残る。文言案は未適用
- out: 3,869頁・表示が変わったのは13頁のみ・precheck 全項目OK・計測リンク 1,158→1,158（href 集計）。C7 9頁・/review/ の title は不変

### 2026-11-06 12:00 成長ルーチン: 本舗2店の冒頭に料金の答えと要点・市原青葉台店の営業時間を訂正・ダスキンハブの公式店舗検索リンクを実際の店舗一覧に（1デプロイ）
- /brand/duskin/: 「公式の店舗検索」のリンク先がサービスのトップ（/servicemaster/）で店舗検索ではなかった → 公式の「サービスマスター 全国店舗一覧」（/store/select.html?...&ccg=sm・11/6 生HTML。都道府県→市区郡）に変更。店舗の探し方の FAQ がダスキンにだけ無かったので先頭に追加。title・description は不変。11/5 の報告は「公式の店舗検索あり」だったが、リンク先までは見ていなかった
- providerExtras に2店（公式店舗ページ 11/6 生HTML）: honpo-18846 所沢新町・21119 市原青葉台。title 不変。本舗の標準料金は公式5ページで 11/6 に再確認し brandPrices と一致。携帯番号は転載せず
- 訂正: 市原青葉台店の営業時間 8:00〜17:00 → 公式 8:00〜20:00（providers.json。表示は provider・/areas/ichihara/・/areas/chiba/）。providers.json の hours は 8/15 取得のままなので他店にも同様のずれがありうる（全店の照合はしていない）
- 変更なし: osaka-konohana・naniwa・ikuno・nishinari（要点に店舗数と公式料金表、title・h1 に区名あり。11/5 と同じ）
- 競合: WebSearch は「所沢新町店」でトクバイ（営業時間・駅距離）、「市原青葉台店 口コミ」で店舗別の口コミは見つからず（みん評はブランド全体）、「ダスキン 店舗一覧」はトクバイのみ。駅距離は公式に無いので足していない
- out: 3,869頁・表示が変わったのは5頁のみ・precheck 全項目OK・計測リンク 676→676・sitemap lastmod 5（2026-11-06）

### 2026-11-06 16:00 遅れ挽回ルーチン: 本舗4店・ダスキン2店・革命1店の冒頭に公式の料金の答えと要点（1デプロイ）
- providerExtras に7店（公式店舗ページ 11/6 生HTML）: honpo-21093 宇都宮泉が丘・19522 神戸中山手・20022 練馬大泉町・21130 金沢駅西（title 不変）。本舗の標準料金は公式5ページで 11/6 に再確認し brandPrices と一致。携帯番号は転載せず
- duskin-1351084 スマイル店（川崎市多摩区）: 冒頭に浴室 22,000円・キッチン 20,680円（公式 sm000090・sm000080 を 11/6 確認）。title に「浴室・キッチンクリーニングの料金」。公式の対応エリアに川崎区・幸区が無いことを明記
- duskin-8005169 鶴見中央支店: 冒頭にエアコン 15,400円／26,400円・2台セット（公式 sm000010 を 11/6 確認）。title に「エアコンクリーニングの料金」。両店とも title の前回変更は 10/19 で 7日ルール外
- kakumei-aichi_inazawakitajimacho 名古屋御器所店: 公式の要点と料金表（/price/ と店舗ページで 11/6 確認）・/brand/osoujikakumei/ への導線。旧称 稲沢国府宮店からの改称（公式 2025-12-27）を明記。slug は旧称由来のまま。title 不変
- 変更なし: /areas/osaka-yodogawa/・/areas/chiba-hanamigawa/（要点に店舗数と公式料金表、title・h1 に区名あり。どちらも 10/28 以降に内容変更あり＝本文据え置き）。花見川区は店舗のある革命が早見表に無い（本舗＋ダスキンの共通部品。238頁影響なので変えず）
- 落ちたページ: duskin-1654004 は 7.4→7.0位・表示 17→11、duskin-8000753 は 9.9→9.5位・表示 14→2、areas/yokohama は 57.0→52.9位・表示 178→99。いずれも登録済み。順位は悪化しておらず 2→0 は偶然の範囲か原因不明＝不変更
- 掲載あり・変更なし: 「おそうじ本舗 京都紫野店」honpo-19044／「岩出店」honpo-21098／「ダスキン北野サービスマスター」duskin-1103499 は掲載済み（クエリはエリアページに着地）。追加なし
- 競合: WebSearch は US 結果のみ。「ダスキン 浴室クリーニング 川崎」は川崎全般の相場記事・くらしのマーケット・みん評で、この店の料金や対応エリアは見当たらず。「おそうじ本舗 金沢」はトクバイの店舗一覧のみで店舗別の口コミは見つからず
- out: 3,869頁・表示が変わったのは7頁のみ・precheck 全項目OK・計測リンク 676→676・sitemap lastmod 7（2026-11-06）

### 2026-11-07 朝ルーチン: 京都市11区の路線記述を公式資料で訂正＋110番 TOB 開示の確認（開示なし・partners.ts 修正なし）
- 誤り: 11区に同じ文「地下鉄、京都市バス、私鉄（JR・京阪・阪急）などが通っており、交通の便が良好です。京都駅へもアクセスしやすく…」。JRは私鉄でなく、区別の路線とも合わない
- 修正: 11頁の h3・1文目を、区内の駅が確認できた路線と駅名に。「交通の便が良好」「京都駅へもアクセスしやすく」は根拠がなく削除。「多くの…業者が対応」以降は不変。title・description も不変。sitemap lastmod 11（2026-11-07）
- 根拠（11/7 確認・駅の所在地）: 京阪 /traffic/station/*/info.html・JRおでかけネット eki.jr-odekake.net/top?id=*（現住所）・叡山電車 /guide/station/*.html／地下鉄・阪急・近鉄・嵐電と一部の JR/京阪はらくらくおでかけネット（ecomo-rakuraku.jp・事業者公式でなく公益財団法人のデータ）の所在地。阪急・近鉄・京福の公式駅ページには所在地の記載が見つからなかった
- 憶測と違った駅: 地下鉄 北山駅＝北区、近鉄 上鳥羽口駅＝伏見区、JR 保津峡駅＝亀岡市、京阪 鳥羽街道駅＝東山区、地下鉄/JR 六地蔵駅＝宇治市（京阪 六地蔵は伏見区）
- 書かなかったもの: 地下鉄の松ヶ崎・丸太町・四条・五条・京都・十条・山科の各駅は所在地を確認できず不記載（下京区は地下鉄を書いていない・現地に無いという意味ではない）。「区内を通らない路線」は断定していない。山科区 200/496 行の「JR・地下鉄・京阪電車が通り、交通の便が良好です」は不変。旧生成スクリプト create-kyoto-wards*.py には旧文が残る（再実行しない）
- 110番: 確認時点 11/7 09:20頃。TDnet 11/6 全767件（検出は 10/28 の 39890 で動作確認）・11/7 0件（土曜）に 3989 なし。sharing-tech.co.jp /ir/news/ /company/ に親会社の記載なし。JPX 上場廃止一覧に掲載なし、監理銘柄は 9/9 指定のまま。公式 IR（xj-storage）は 403 で今日は未確認・EDINET も未確認。公式トップの「東証上場企業運営」表示は残る。文言案は未適用
- 点検 11/7: C7 9頁（判断待ち・不変）。C5 /review/（title 不変・本文に出典つき口コミなしは同じ）。C3 /review/kireiyu/ 否定の断り書き＝誤検知
- out: 3,869頁・表示が変わったのは11頁のみ・precheck 全項目OK・計測リンク 1,158→1,158（href 集計）

### 2026-11-07 12:00 成長ルーチン: 本舗2店・革命2店の冒頭に料金の答え、北区に本舗3店の早見表、新潟の要点にアズマの答え、尾張旭店の対応エリアを訂正（1デプロイ）
- /provider/honpo-21429/（「鹿児島宇宿店 レビュー」19@8.3）: 先頭で公式クチコミ0件（11/7）と答え、料金・見積もりの流れ・公式クチコミ欄への案内・市内で評価点のある2店（荒田 4.94/16件・伊敷 4.31/10件＝11/7 公式）。title に「レビュー・公式クチコミ件数」（前回 10/19）
- /provider/honpo-20047/（17@8.6）: 料金の答え・公式クチコミ欄（4.99/167件）・見沼区の3店・ハブ導線・description。title 不変
- /provider/kakumei-chiba_kisarazu/・aichi_owari_asahi/（「おそうじ革命」単語・ハブが主）: 料金の答えを先頭に、電話・営業時間（公式店舗ページに記載なしと明記）・対応・description。title 不変
- 訂正: 尾張旭店の対応エリアが公式で 39→34 に変わっていた（一宮・津島・豊田・江南・豊明・愛西が外れ、あま市が追加）＋対応から「電子マネー対応」が消え「早朝作業対応」が追加 → providers.json を公式に。/areas/aichi/ の「ほか33地域」→「ほか28地域」が連動（当該市のエリア頁は無く、他に変化なし）。千葉木更津店の34市区町村は一致
- /areas/nagoya-kita/（「おそうじ本舗 北区」8@9.9）: 要点の直後に区内の本舗3店の表（電話・営業時間・公式クチコミ・公式の区別店舗一覧 11/7）、description を変更。title 不変。AreaProvidersLead の slug 限定（他頁に影響なし）
- /areas/niigata/（「アズマのホームクリーニング 店舗」11@6.0c3）: 答えの節が52店の一覧の後ろだった → 要点に1行（FC 12店に新潟なし・佐渡市/粟島浦村を除き対応・電話）。節の確認日 11/7。検索に出る azuma-cleaning.com/area/niigata/429/（新潟市の代表者名つき）は今日 404 で公式に存在を確認できないので不記載
- 本舗の標準料金は公式5ページで 11/7 に再確認し brandPrices と一致
- 競合: WebSearch で店舗別の専用ページは見当たらず（鹿児島宇宿はみん評等ブランド全体、革命はセレクトラ等ブランド全体、北区は公式の店舗ページと比較記事）。アズマは学校生協の取次・FC 比較記事が出る（第三者なので不記載）
- 判断待ち（不変）: honpo-21223・21196・16607、C7 9頁、110番文言、/review/ title、革命「技術力と価格のバランス」、本舗の店舗数、京都市 東京ガス、花見川区の共通部品、アズマのエリア外59頁
- out: 3,869頁・表示が変わったのは7頁のみ・precheck 全項目OK・計測リンク 676→676（href 集計）・sitemap lastmod 7（2026-11-07）

### 2026-11-08 朝ルーチン: 点検 C7 の材料が無い9頁を noindex,follow・sitemap から除外（11/7 宣言の既定案）＋110番 TOB 開示の確認（開示なし・partners.ts 修正なし）
- 対象: /comparison/coupon-info/・major-3-comparison/・area-price-comparison/、/guide-detail/kitchen-oil/・aircon-frequency/・diy-vs-pro/、/scene/office/・airbnb/・new-house/。各 page.tsx の metadata に `robots: { index: false, follow: true }` を追加、public/sitemap.xml から9行削除（3,869→3,860）。title・本文・内部リンク（ハブ・HTMLサイトマップ等）は不変。commit bb569593・本番 09:22 反映確認（9頁とも `noindex, follow`・title 不変・本番 sitemap 3,860 で9頁 0件・トップは index, follow のまま）
- 戻すとき: 9ファイルの robots 行を消し、sitemap に9行を戻す（lastmod は元 2026-10-16 等）
- 110番: 確認時点 11/8 09:20頃。TDnet 11/6 全767件・11/7・11/8 は「開示された情報はありません」（週末）で 3989 なし。sharing-tech.co.jp トップ/ir/news/ /company/ に親会社・MP-2606・上場廃止の記載なし（「東証上場」表示は残る）。JPX 上場廃止一覧に掲載なし、監理銘柄は 9/9 指定のまま。xj-storage・EDINET は未確認。文言案は未適用
- out: 3,869頁（HTML 3,872）・precheck 全項目OK（noindex 9）・計測リンク 676→676（href 集計）

### 2026-11-08 12:00 成長ルーチン: 革命 千葉四街道店の冒頭に料金の答え（1デプロイ）
- 候補選定: /tmp/g1108 の表示8以上・4〜20位のページは、四街道店以外すべて 10/30 以降に個別の内容変更あり（本舗 19299・19173・19180・19567・18502 は 10/30 5f531f7a で要点追加＝changes.jsonl には 11/4 の一括料金訂正しか無く git log で判明）→ 今日触れるのは四街道店の1頁のみ（最低4頁は未達）
- /provider/kakumei-chiba_yotsukaido/（「おそうじ革命」8@6.2・前回 10/28）: 11/7 kisarazu と同じ型。料金の答え（全国一律・見積もり無料）を先頭に、営業時間（公式記載なし）、公式の声の投稿日（9/26・10/26）、四街道市のほかの店舗（千葉佐倉店＝四街道市もねの里・5.0/9件）、description。title 不変。対応エリア78・評価5.0/2件・料金7行は公式（11/8 生HTML の店舗ページと /price/）と一致
- 競合: WebSearch は US 結果のみ。店舗別の専用ページは見当たらず、みん評・くらしのマーケット等はブランド全体
- out: 3,869頁・表示が変わったのは1頁のみ・precheck 全項目OK・計測リンク 676→676（href 集計）・sitemap lastmod 1（2026-11-08）

### 2026-11-08 16:00 遅れ挽回ルーチン: ダスキン 白石東支店の冒頭に公式の料金・要点・口コミ掲載の有無（1デプロイ）
- 候補選定: gap-2026-11-08 の伸ばせる語・落ちたページは、すべて 10/29 以降に個別の内容変更あり（10日ルール）か、判断待ち（honpo-21223・アズマのエリア外）か、答えあり（osaka-higashinari 3@18.7＝要点に公式料金表あり→変更なし）
- /provider/duskin-8002256/（「ダスキン 白石 東 支店 レビュー」3@5.7 が /areas/sapporo/ に着地＝店舗ページに答えが無い）: providerExtras に追加。title・description 個別化（title は初変更）。冒頭に公式の料金（sm000010 で 11/8 確認 15,400／26,400円・2台セット 25,300／47,300円）・作業時間・対応エリア（札幌市10区）・電話・営業時間（公式「2026年9月1日時点」）・アクセス・公式Q&A・口コミ欄（公式店舗ページに口コミ掲載なし＋ブランド全体のアンケート値を出典つき）・白石区の掲載店数（ダスキン3・本舗2・革命3）
- out: 3,869頁・precheck 全項目OK・計測リンク 676→676（href 集計）・sitemap lastmod 1（2026-11-08）

### 2026-11-09 朝ルーチン: 110番 TOB の決済確認（既定案 B＝決済を明示する開示まで現状維持・partners.ts 修正なし）＋C7 9頁の本番確認＋本舗の営業時間 40店照合（サイト修正なし）
- 110番: 確認時点 11/9 09:20頃。TDnet 11/6 全767件・11/7/11/8（週末0件）・11/9 6件に 3989 なし（検出方法は 10/28 の 39890 で動作確認）。sharing-tech.co.jp /ir/news/ /company/ に親会社・MP-2606・上場廃止の記載なし。JPX 上場廃止一覧に掲載なし。公式トップ「東証上場企業運営」は残る
- 新たに見つけた一次情報: EDINET の MP-2606 提出書類2本（提出日 2026-11-04 12:02）。大量保有報告書 S100ZAV9（報告義務発生日 10/27・取得 21,614,921株＝88.48%・単価1,550円・市場外）と変更報告書 S100ZAVM（報告義務発生日 10/28・担保契約の締結＝みずほ等5行と 10/28 付）。記載は「本公開買付けは 2026年10月27日をもって成立しており、決済の開始日は 2026年11月4日です」「臨時株主総会は 2027年1月上旬から中旬を予定（株式併合・単元株廃止）」。PDF は disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/<docID>.pdf で取得可（API キー不要）。決済が完了した・親会社が異動したとの明示はないため、B の条件（決済を明示する開示）は満たさないと判断し文言案は未適用。88.48% は発行済株式等総数 24,429,800株に対する株券等保有割合で、10/28 開示の議決権割合 85.74% とは分母が違う
- C7 9頁: 本番（?cb=）で9頁とも 200・`noindex, follow`、本番 sitemap 3,860件に9頁 0件、トップは index, follow のまま
- 本舗の営業時間（verified_at 2026-08-15・hours あり 1,701店）から無作為40店を公式店舗ページで照合: 営業時間 40/40 一致・定休日も一致（11/6 の2店照合で1店ずれ＝市原青葉台は訂正済み）。合計 42店中ずれ1。照合店: 19309・15047・20072・20934・14991・20819・20506・21504・12858・20654・21153・21039・21081・15080・17098・21011・19940・21414・17541・18956・14636・21160・17741・15773・18502・20494・21099・19133・16019・20759・17203・19872・18608・14511・18461・19953・18414・20879・17944・18830
- 点検 11/9: C5 /review/（判断待ち・title 不変。本文は「口コミは作成しません／掲載していません」の方針文のみで出典つき口コミなし＝前日と同じ）。C3 /review/kireiyu/「当サイトが効果を検証したものではありません」＝否定の断り書きで誤検知（11/4・11/7 と同じ）

### 2026-11-09 12:00 成長ルーチン: おそうじ本舗6店の冒頭に料金・作業時間・対応エリアの有無・公式Q&A・クチコミ（1デプロイ）
- 対象（「おそうじ本舗」単語で 5.4〜7.9位・c0）: /provider/honpo-20084 町田駅前（88@7.3）・19299 京田辺松井山手・19173 笛吹・19180 宝塚仁川・19567 志木本町・18502 甲斐。前回の個別変更は 10/30（5f531f7a）＝10日経過、11/4 は料金の一括訂正のみ。title 不変（titleOverride なし）
- 11/8 duskin-8002256 と同じ型: 料金（HONPO_PRICE_LEAD・公式5ページで 11/9 再確認し一致）・作業時間（公式サービス時間: 壁掛け約2h・お掃除機能付き3〜4h・キッチン/レンジフード約2.5h・浴室約2h・トイレ約1.5h）・対応エリア（公式店舗ページは活動拠点のみで一覧なしと明記）・公式Q&A（/house-cleaning/faq/: 見積無料・追加料金は交通費/駐車料金の場合のみ・3日以内キャンセル料・作業後払い）・エアコン注意（9年以上）・クチコミ（公式件数・評価＋#shop-review リンク、ブランド全体のアンケート数値は公式に見当たらないと明記・/house-cleaning/voice/ を出典に）。新定数 HONPO_WORK_TIME 等はこの6店のみ使用
- 店舗情報（電話・営業時間・定休日・クチコミ件数/評価・対応アイコン）は 11/9 生HTMLで 10/30 値と全店一致。クチコミ本文は u-komi ウィジェット（JS）で生HTMLに無い
- 競合: WebSearch は US 結果。町田駅前店の専用ページは無く、selectra・みん評・ekitan 等はブランド全体。トクバイに駅距離（公式に無いので不記載）
- out: 3,869頁・表示が変わったのは6頁のみ・precheck 全項目OK・計測リンク 1,158→1,158（href 集計）・sitemap lastmod 6（2026-11-09）。fb12b365

### 2026-11-10 朝ルーチン: 美浜区の駅に幕張豊砂駅を追記（公式で所在地を確認）＋110番 TOB 開示の確認（開示なし・partners.ts 修正なし）＋点検 C5/C3
- 幕張豊砂: JR東日本 estation は 403。千葉市の記者発表資料（2022-12-16・幕張新都心拡大地区新駅設置協議会と JR東日本千葉支社の連名、https://www.city.chiba.jp/toshi/toshi/kotsu/documents/20221216makuharitoyosunakaigyou.pdf）に「設置位置 京葉線新習志野・海浜幕張間（千葉県千葉市美浜区浜田2丁目45番4）」「開業日 令和5年3月18日」。市の新駅設置協議会ページ（/toshi/toshi/kotsu/makuharishin-eki.html）も「開業しました（令和5年3月18日）」。→ /areas/chiba-mihama/ の駅の文を「稲毛海岸駅、検見川浜駅、海浜幕張駅のほか、2023年3月18日に開業した幕張豊砂駅（美浜区浜田2丁目）などがあります」に。根拠の無い「それぞれの地域の交通拠点」は削除。h3・title・description・他の文は不変。sitemap lastmod 1（2026-11-10）。他ページに美浜区の駅一覧なし
- 110番: 確認時点 11/10 09:30頃。TDnet 11/9 全592件・11/10 12件に 3989 なし（検出は 10/28 で動作確認）。sharing-tech.co.jp トップ/ir/news/ /company/ に MP-2606・親会社・上場廃止の記載なし（「東証上場」は残る）。JPX 上場廃止一覧に掲載なし。EDINET API はキーなし 401。株探の5%報告一覧（二次）で 11/4 以降の第三者提出を把握: AVI 変更報告書（11/4 15:34・義務発生 10/27・28.98%→0.00%）・東海東京証券（11/6）・野村證券（11/9）・GS インターナショナル（11/9 15:00・義務発生 10/30・7.26%→0.11%）。いずれも応募による減少で、決済完了・親会社異動を発行体が開示したものではない。決算発表予定日 11/13（株探）＝短信で親会社の記載を確認できる見込み。文言案は未適用
- 点検 11/10: C5 /review/（判断待ち・title 不変・本文は方針文のみ＝前日と同じ）。C3 /review/kireiyu/「当サイトが効果を検証したものではありません」＝否定の断り書きで誤検知（11/4・11/7・11/9 と同じ）
- out: 3,869頁・precheck 全項目OK・計測リンク 1,158→1,158（href 集計）

### 2026-11-10 12:00 成長ルーチン: 革命 文京区飯田橋店・ダスキン 三川支店の冒頭に公式の料金の答えと要点（1デプロイ）
- /provider/kakumei-hyogo_ashiyachuo/（「おそうじ革命」16@6.2・「おそうじ革命 文京区飯田橋店」9@8.2）: このページ自体が飯田橋店の掲載ページ（公式URLが芦屋由来）なので別店舗への導線は不要。11/8 yotsukaido と同じ型で料金の答え（全国一律・追加費用なし・最低出張 7,700円）を先頭に、「このページが飯田橋店」の行を2行目に、電話の受付時間 8:00〜20:00（店舗お知らせ blog/archives/26910 2026/03/17 更新）、本部サイト経由の予約は別スタッフになる旨の店舗の案内、エアコン年式（10年以上保証外・20年以上不可・高さ2.5m）、口コミ（公式に総合評価・お客様の声の掲載確認できず）。description 変更・title 不変（前回 10/31）。料金7行は公式 /price/・店舗ページ（11/10 生HTML）と一致
- /provider/duskin-8000820/（「ダスキン エアコン クリーニング 大分」9@11.3）: 11/8 duskin-8002256 と同じ型。料金（sm000010 11/10: 15,400／2台 25,300／3台目 12,650、お掃除機能付き 26,400／47,300／23,650、混在 36,300）を先頭に、オプション（抗菌コート 2,750・室外機 6,600）、公式Q&A、口コミ掲載なし＋ブランド全体アンケート、公式の大分市店舗一覧＝この店とエターナの2店。sm000010 は「製造後9年以上」の文言が無く「長期間経過」なので年数は書いていない。description 変更・title 不変（前回 10/31）。店舗情報（電話・営業時間・アクセス・対応エリア）は 10/31 値と一致
- 競合: WebSearch は US 結果。飯田橋店の専用ページは見当たらず（くらしのマーケット等は別店舗）。「ダスキン エアコン 大分」は my-best の大分ランキング・selectra/みん評（ブランド全体・抗菌コート 2,310円の古い値）で、三川支店の料金・2台セットは無い
- 余力の候補: /tmp/g1110 の残りはすべて 11/1 以降に個別変更あり、または判断待ち（honpo-21223）→ 2頁のみ
- out: 3,869頁・表示が変わったのは2頁のみ（PROVIDER_EXTRAS は provider/[slug] のみで slug 限定）・precheck 全項目OK・計測リンク 676→676（href 集計）・sitemap lastmod 2（2026-11-10）。b9658d87

### 2026-11-10 16:00 遅れ挽回ルーチン: 落ちた店舗ページ9頁の冒頭に公式の料金の答えと要点・公式404の2店は掲載状況を明記（1デプロイ）
- 対象（gap-2026-11-10 の落ちたページで未着手＋伸ばせる語 honpo-14915）。git log --since=10/31 で各 slug に個別の内容変更なし（8d687dcc・257d742b のヒットは CLAUDE.md の記述のみ）。honpo-14915 は 10/31 の個別変更・11/4 description 料金訂正のみ
- URL検査: honpo-20773（11/04 クロール）・kakumei-yamaguchi_hofunishi（09/15）・duskin-1611549（10/23）とも「送信済み・登録済み」。原因: 2〜4→0 で表示もほぼ無く偶然の範囲。ただし honpo-20773・hofunishi は公式店舗ページが 404（下記）
- 本舗3店（公式店舗ページ 11/10 生HTML）: honpo-21057 井尻（「おそうじ本舗 南区」1@14・評価4.95/22件・10:00〜20:00）・21410 福重（4.64/20件）・14915 霧島（「おそうじ本舗 霧島市」10@11.3・2件・営業時間記載なし）。11/9 と同じ型（HONPO_PRICE_LEAD 先頭・作業時間・公式Q&A・エアコン注意・対応アイコン）。同市区の店舗は公式の市区一覧（40134 南区6店・40135 西区2店・46218 霧島市1店）で確認。本舗の標準料金5ページ・FAQ を 11/10 に再確認し一致。title 不変
- 公式404: honpo-20773 広島牛田店（公式の広島市東区一覧は光町店のみ）・kakumei-yamaguchi_hofunishi 山口防府西店（公式 /yamaguchi/ は下松中央・周南・黒川の3店）→ honpo-21196 と同じく掲載状況を冒頭に明記。削除・301 は判断待ち
- ダスキン4店: duskin-1410268 羽衣町（対応エリア9市・毎日 9:00〜18:00・店舗Q&A）・1611549 京都南インター（「ダスキン エアコン クリーニング 京都」等。title を初変更＝「エアコンクリーニングの料金・電話・所在地」）・1654004 産所町（公式西宮市一覧5店）・1800396 むぐるま（公式番号 1800368）。料金は sm000010 を 11/10 確認（15,400／25,300／12,650、26,400／47,300／23,650、混在 36,300、抗菌 2,750・室外機 6,600）。新定数 DUSKIN_* はこの4店のみ使用。3店は公式店舗ページに営業時間・対応エリアの記載なし＝そう明記
- 競合: WebSearch は US 結果。「ダスキン エアコンクリーニング 京都 南区」は selectra・my-best・価格.com マガジン等のブランド全体記事で店舗別の料金なし。「おそうじ本舗 霧島市」はトクバイの鹿児島市の店舗のみ
- out: 3,869頁・本番前との本文比較で変化は対象9頁のみ・precheck 全項目OK・計測リンク 676→676（href 集計）・sitemap lastmod 9（2026-11-10）。ecf60eb2・本番 ?cb= で9頁とも新内容を確認

### 2026-11-11 朝ルーチン: 本舗の店舗照合 40店（2店の営業時間・定休日を公式に訂正）＋110番 TOB 開示の確認（開示なし・partners.ts 修正なし）＋点検 C5/C3
- 110番: 確認時点 11/11 09:20頃。TDnet 11/10 全768件・11/11 7件（最新 09:10）に 3989 なし（10/28 一覧で 39890 検出を確認）。公式 IR（xj-storage AS03964 の JSON）の最新は 10/28 16:24 臨時報告書のまま。sharing-tech.co.jp トップ/company/ に MP-2606・親会社・上場廃止の記載なし（「東証上場」は残る）。JPX 上場廃止一覧に掲載なし。EDINET API はキーなし 401。株探の5%報告一覧（二次）は 11/9 15:06 GS が最新で、11/10 以降の新規提出なし。株探は 11/11 09:00 時点で東証G で売買中、決算発表予定日 11/13。文言案は未適用
- 本舗の店舗照合（verified_at 2026-08-15・11/6/11/9 照合済み42店を除いて無作為40店・公式店舗ページ 11/11 生HTML の店名・活動拠点・営業時間・定休日）: 一致36・ずれ2・公式404 2。照合店: 19375・21493・17777・18604・16117・19482・18315・21255・20746・21485・20299・15316・16607・21116・14558・13474・19607・19650・17493・15713・21428・18000・18736・15407・20873・20537・17820・20093・16801・14627・20667・16848・21065・14738・13824・19585・20872・20677・21448・18335
- 訂正（cd11da1a）: honpo-21493 江戸川北篠崎店 9：00～18：00／土日 → 公式 8:00〜18:00／不定休、honpo-21485 熊谷村岡店 9：00～18：00 → 公式 8:00〜18:00（定休日 不定休は一致）。表示は provider 2頁・/areas/tokyo-edogawa/・/areas/tokyo/・/areas/saitama/（sitemap lastmod 5＝2026-11-11）。verified_at は 11/6 の訂正と同じく据え置き
- 公式404: honpo-21255 宇都宮陽東店（公式の宇都宮市一覧 /shop/kanto/tochigi/9201/ は12店で陽東なし・当サイトは13店）＝新規。honpo-16607 郡山横塚店は既知（判断待ち）。削除・301 は判断待ち
- 累計 82店中 ずれ3（いずれも営業時間・1店は定休日も）・公式404 2
- 点検 11/11: C5 /review/（判断待ち・title 不変・本文は方針文のみ＝前日と同じ）。C3 /review/kireiyu/「当サイトが効果を検証したものではありません」＝否定の断り書きで誤検知（本番 11/11 で原文確認）
- out: 3,869頁・precheck 全項目OK・計測リンク 676→676（href 集計）。本番 09:41 反映確認（2頁とも 8:00〜18:00／不定休、エリア3頁も新値）

### 2026-11-11 16:00 遅れ挽回ルーチン: 神戸市北区に本舗1店の連絡先表・革命 千歳恵庭店の冒頭に料金の答え・横浜市の要点に18区の導線（1デプロイ）
- 候補3つとも git log --since=10/31 は 11/1 キャプチャ日付・11/4 本舗料金の一括訂正のみ（個別の内容変更なし）
- /areas/kobe-kita/（「おそうじ本舗 北区」8@9.1・「北区 クリーニング」3@15.7）: 要点に店数・標準料金表は既にあり。11/7 nagoya-kita と同じ型で要点の直後に区内の本舗の表（公式の神戸市北区一覧 /shop/kinki/hyogo/28109/ は 神戸岡場駅前店 1店のみ・唐櫃六甲台・0120-79-4033・8:00〜17:00 不定休・評価4.5/15件＝11/11 生HTML）。本舗の標準料金5ページを 11/11 に再確認し一致。10/28 の北区相互導線は不変。title 不変。※providers.json の honpo-20327 は tel が null（公式は 0120-79-4033）＝未修正（店舗ページ等にも影響するため別途）
- /provider/kakumei-chitose_eniwa/（「おそうじ革命」3@7.3・「お掃除革命」2@8.0）: 11/8 yotsukaido・11/10 ashiyachuo と同じ型。料金の答え（全国一律・出張費込み・最低出張7,700円・見積無料）を先頭に、表記・電話 0120-547-342・営業時間（公式記載なし）・対応19市区町・予約の流れ・支払い・エアコン年式条件・キャンセル・口コミ（総合評価/お客様の声の表示なし・Googleレビュー欄は非表示）・千歳市の他店。description 変更・title 不変。料金7行は公式 /price/・店舗ページ（11/11 生HTML）と一致
- /areas/yokohama/（2→0）: URL 検査「送信済み・登録済み」（11/04 クロール）。原因: 2→0 は偶然の範囲（主語「ハウスクリーニング 横浜市」は 62〜78位のまま）。要点に店数・料金表はあったが区別ページへの導線が103店一覧の後ろだけ → 要点に18区の掲載店数（areaMap.count・合計103）と区別ページへのリンクを1行。title 不変
- 競合: WebSearch はトクバイ（他区の本舗）・selectra 等のブランド全体記事のみで店舗別の答えなし
- out: 3,869頁・本番前との本文比較で変化は対象3頁のみ（AreaProvidersLead・PROVIDER_EXTRAS とも slug 限定）・precheck 全項目OK・計測リンク 676→676（href 集計）・sitemap lastmod 3（2026-11-11）。6a89452e・本番 16:18 ?cb= で3頁とも新内容を確認

### 2026-11-12 朝ルーチン: 京都市11区は 11/7 に修正済み（本番で「私鉄（JR」0件を確認）→ 同型の誤りとして福岡市3区の路線記述を公式資料で訂正＋110番 TOB 開示の確認（開示なし・partners.ts 修正なし）
- 京都市11区: 11/7 `2d97735a` で修正済み。本番11頁で「私鉄（JR」0件（11/12 確認）。sites.md の「未確認」は古い記載
- 誤り（福岡市）: 城南区「地下鉄七隈線、JR鹿児島本線など」＝区内に JR 駅を確認できず、南区「西鉄天神大牟田線、地下鉄七隈線など…大橋駅、高宮駅、野間駅」＝地下鉄36駅に南区所在の駅なし・「野間駅」は地下鉄36駅と JR九州の駅一覧に無い、早良区「地下鉄空港線、JR筑肥線など」＝区内の七隈線3駅が抜け、筑肥線の駅を区内に確認できず
- 修正: 3頁の h3・1文目を区内の駅が確認できた路線と駅名に（城南区 七隈線 梅林・福大前・七隈・金山・茶山・別府／南区 西鉄 高宮・大橋・井尻、JR鹿児島本線 笹原／早良区 空港線 西新・藤崎・室見、七隈線 野芥・賀茂・次郎丸）。「交通の便が良好」「天神や博多駅へもアクセスしやすい」は根拠がなく削除。「多くの…業者が対応」以降・title・description は不変。areas 配列の「野間」（町名）は不変。sitemap lastmod 3（2026-11-12）
- 根拠（11/12 確認）: 福岡市地下鉄 公式の各駅ページ（subway.city.fukuoka.lg.jp/eki/stations/*.php の「所在地」・全36駅、櫛田神社前のみ記載なし）／福岡市バリアフリーマップ（fkmachi.city.fukuoka.lg.jp・市福祉局）の西鉄高宮（南区大楠3）・大橋（南区大橋1）・井尻（南区井尻5）・JR笹原（南区井尻3）／JR九州 駅情報一覧（railway/station/index.html）で笹原＝鹿児島本線。西鉄公式の駅ページに所在地は見当たらず
- 書かなかったもの: 「区内を通らない路線」は断定していない。中央区・博多区・東区・西区の文は未照合
- 110番: 確認時点 11/12 09:25頃。TDnet 11/11 全776件・11/12 7件に 3989 なし。sharing-tech.co.jp トップは「東証上場」表示のまま。11/13 決算短信で確認予定。文言案は未適用
- 点検 11/12: C5 /areas/tokyo/（初出）・/review/ ＝判断待ちのため title 不変。tokyo の本文に出典つき口コミなし（/review/* へのリンクと「Googleレビュー等で確認を」の一般論のみ）

### 2026-11-12 12:00 成長ルーチン: 革命 所沢西武園前店の冒頭を料金の答えに（11/11 chitose_eniwa と同じ型・1デプロイ）
- /provider/kakumei-tokorozawa_seibuenmae/（「＞所沢市 …おそうじ革命所沢西武園前店 おすすめ/人気/アクセス」計154表示・7.3〜8.0位・クリック0）: git log --since=11/3 で個別変更なし（前回 11/2）。公式店舗ページ・/price/ を 11/12 生HTMLで再確認＝料金12行・所在地・電話・対応エリア70市区町村（埼玉32・東京33・川崎5）・総合評価4.7（7件）とも一致
- providerExtras（この1店のみ）: 要点1行目を「料金（全国一律・税込）」＝エアコン/キッチン/浴室/トイレ等＋消費税・出張費込み・最低出張料金7,700円・追加費用なし・見積無料に。電話・営業時間（公式記載なし。早朝/夜間対応）・エアコン年式条件（10年以上保証外・20年以上不可・2.5m）・キャンセル（2日前まで無料・前日50％・当日100％）を追加、公式の声の最新投稿日（11/11・11/10・10/23）。description を店名＋料金＋電話＋評価＋確認日に（155字）。title 不変（10/27）。Googleレビュー欄は公式ページで非表示
- 競合: WebSearch は US 結果。ミツモア（所沢市一覧・西東京保谷店）・selectra（ブランド全体）で、この店の専用の料金・条件は無し
- 候補2（/tmp/g1112 の last=-）: honpo-21223 のみ＝判断待ちで対象なし。他は 11/3 以降に変更あり
- out: 3,872 HTML 中、本文が変わったのはこの1頁のみ・precheck 全項目OK・計測リンク 676→676（href 集計）・sitemap lastmod 1（2026-11-12）。083d3d4b・本番 12:2x ?cb= で新内容を確認（旧確認日 0）

### 2026-11-12 16:00 遅れ挽回ルーチン: 東京都・目黒区・北区の冒頭に大掃除の答え（3社の公式料金）・文京区にエアコン料金の答えと title・ダスキン 大口支店の冒頭に大口町のエアコン料金（1デプロイ）
- 候補の git log --since=11/1: tokyo・meguro・kita・bunkyo は 11/4 本舗料金の一括訂正のみ（tokyo の sitemap 11/11 は江戸川北篠崎店の営業時間訂正）＝個別変更なし。duskin-8002440 も個別変更なし。saitama-omiya は 11/5 に路線記述の訂正あり＝10日ルールで対象外
- /provider/duskin-8001868/（「ダスキンハウスワイドクリーニング横浜」）: 公式の店名は「ダスキン あざみ野支店」（青葉区）。ダスキン公式の神奈川県店舗一覧で「ハウスワイド」はサービス名（ハウスワイドサービス sm000180）のみで店名には無い＝該当店の確認できず・不変更
- /provider/duskin-8002440/（「エアコンクリーニング 大口町」15@35.5）: providerExtras に追加。title・description 個別化（初変更）。冒頭にダスキン公式のエアコン料金（sm000010 を 11/12 確認）・作業時間・所在地（大口町替地。公式に対応エリア・営業時間の記載なし＝電話で確認と明記）・電話（公式 0120-66-0761、運営会社概要 0587-95-0761）・大口町内の他店（ダスキン中小口SM・本舗 大口店）と、公式の対応エリアに「丹羽郡大口町」を記載する革命2店（江南赤童子・一宮大和町）。いずれも 11/12 公式で確認
- 新規部品 app/components/OosoujiPriceAnswer.tsx（呼んだ4頁だけに出る。共通テンプレは不変）:
  - OosoujiPriceAnswer: /areas/tokyo/・tokyo-meguro/・tokyo-kita/ の AreaProvidersLead の前に「大掃除を業者に頼むといくら？」本舗・ダスキン・革命の6箇所の標準料金（brandPrices の値を 11/12 に公式で再確認＝全一致）、セット料金（ダスキン ハウスワイド Sエリア マンションAセット 52,800〜110,000円・革命 水回り2〜4点・本舗 換気扇キッチンセット 36,300円。本舗の SALE 割価格は載せない）、年末の予約集中（革命 湘南藤沢亀井野店の公式ブログ 2025-11-20 の記述を出典つきで引用）
  - AirconPriceAnswer: /areas/tokyo-bunkyo/ に3社のエアコン料金表。title を「文京区のハウスクリーニング・エアコンクリーニング業者比較 | 料金 | クリーンナビ」（地名1つ）、description も料金の答えに
- 競合: WebSearch「大掃除 業者 東京 料金」は US 結果扱いでミツモア・selectra 等の相場記事（ワンルーム2〜3万円・3LDK 4.6〜6.1万円）。大掃除専用の料金表は無し＝公式のセット料金で代替
- out: 3,872 HTML 中、本文が変わったのは5頁のみ・precheck 全項目OK・計測リンク 676→676（href 集計）・sitemap lastmod 5（2026-11-12）。182152d7 は CF が20分動かず空コミット 417f4719 で再起動 → 本番 16:34 ?cb= で5頁とも新内容・旧 title 0件

### 2026-11-13 朝ルーチン: 110番 決算短信の確認（09:30 時点で未開示・partners.ts 修正なし）＋点検 C3/C5＋福岡市4区の路線記述を照合（修正なし）
- 110番: 確認時点 11/13 09:20〜09:35。TDnet 11/12 全1,180件・11/13 23件（最新 09:00）に 3989 なし。株探 3989 の決算発表予定日は 2026/11/13（時刻の記載なし）、11/13 09:00 時点で東証G で売買中（1,539円）。同社の直近開示は 10/20・10/28 とも 16:00 のため、短信も午後（15:00〜16:00 頃）の見込み。公式トップの「東証上場企業運営」は残る。partners.ts は従来文のまま（MP-2606 0件）。→ 11/13 16:00 以降に短信の「親会社」「上場廃止」「決済」の記載を確認して、明示があれば 10/29 の文言案を適用
- 点検 11/13: C3 /review/kireiyu/ ＝本番原文は「「除菌」「レジオネラ属菌」などの記載は公式サイトの説明であり、当サイトが効果を検証したものではありません」＝否定の断り書きで誤検知（11/4 以降と同じ）。C5 /review/ ＝判断待ちのため title 不変、本文は方針文のみで出典つき口コミなし（前日と同じ）
- 京都市11区は 11/7 修正済み（11/12 確認）。代わりに 11/12 に未照合だった福岡市 中央区・博多区・東区・西区を照合: 地下鉄公式の各駅「所在地」（天神・赤坂・大濠公園＝大手門・薬院＝白金＝中央区、箱崎宮前＝東区馬出、姪浜・橋本＝西区、博多＝博多区）と矛盾なし＝修正なし。西区は七隈線 橋本駅の記載が無い（誤りではないので不変）。博多区「1日約40万人が利用」は出典なし（JR九州 2025年度 駅別乗車人員 博多 125,129人/日＝JR の乗車のみで、全社の乗降合計との比較ができず食い違いと断定できない）＝不変・報告のみ

### 2026-11-13 16:00 遅れ挽回ルーチン: 横浜市南区・神奈川区・千葉市花見川区の冒頭に大掃除の答え（花見川区は洗濯槽の料金も）・落ちたダスキン2店の冒頭に公式の料金と要点（1デプロイ）
- 候補の git log --since=10/20: 3区は 11/4 本舗料金の一括訂正・11/1 キャプチャ日付のみ（花見川区は 11/6 路線記述の訂正＝誤記訂正）。duskin-8000658・8000753 は個別変更なし（257d742b のヒットは CLAUDE.md の記述のみ）
- 公式の再確認（11/13 生HTML）: 本舗5ページ・ダスキン sm000010/70/80/90/100/170/180・革命 /price/・亀井野店ブログ → OosoujiPriceAnswer の値は 11/12 と全一致（部品側・既存4頁は不変、表示の確認日も 11/12 のまま）
- OosoujiPriceAnswer に任意 props（checked・duskinArea・stores・washer）を追加。既存4頁は見た目不変（「（Sエリア）」の後ろに <!-- --> が入るだけ）。ダスキン ハウスワイドは千葉＝Aエリアで、マンション Aセットの金額は S と同額（公式表で確認）
- /areas/yokohama-minami/（「大掃除代行 横浜市南区」12@56.9 ほか）・yokohama-kanagawa/（「大掃除業者 神奈川区」39@36.8）・chiba-hanamigawa/（「大掃除業者 花見川区」11@25.7・「洗濯槽クリーニング 花見川区」7@50.9）: AreaProvidersLead の前に大掃除の答え＋区内の掲載店（南区9・神奈川区2・花見川区6。公式店舗ページ 17件とも 11/13 に 200）。花見川区は洗濯機クリーニングの3社公式料金（本舗 縦型 12,100/ドラム 18,700・分解はオプション、ダスキン 縦型除菌 15,400/乾燥機 18,700/ドラム 22,000・分解せず浸け置き、革命 分解 17,600〜26,400・ドラム 30,800〜要見積り）。title・description は不変
- duskin-8000658 黒埼支店・8000753 長岡町支店（各 2→0）: 原因＝表示が9/1〜11/10で17回／27回と少なく、クリックは 9/23・9/27・10/6 の単発（順位 8〜11位で不変・登録済み・canonical 自己、8000658 の最終クロールは 9/17）＝偶然の範囲。11/10 duskin-1410268 と同じ型で providerExtras（料金・作業時間・電話・公式Q&A・口コミ掲載なし・同市区の店舗）。黒埼は当サイトに無かった公式の対応エリア（新潟市6区）・営業時間（月〜土 8:30〜17:30）・積雪の注意を追記。長岡町は公式に営業時間・対応エリアの記載なし＝そう明記。ダスキン公式の新潟市西区・津市の一覧はいずれも1店。description 変更・title 不変
- /areas/tokyo-chuo/・osaka-chuo/: 要点に店舗数と公式料金表が既にあり、title にも「ハウスクリーニング」と「東京都中央区」「大阪市中央区」があり区別できる → 変更なし
- 競合: WebSearch はくらしのマーケットの業者ページ（間取り別・ドラム式 26,000円など個人業者の料金）のみ。大手の公式料金・区内店舗の早見表は無い
- out: 3,869頁・本文が変わったのは5頁のみ・precheck 全項目OK・計測リンク 1,158→1,158（href 集計）・sitemap lastmod 5（2026-11-13）。ac702f19・本番 16:12 ?cb= で5頁とも新内容（tokyo は 11/12 表示のまま）

### 2026-11-14 朝ルーチン: 110番 決算短信で親会社異動を確認→partners.ts を 10/29 文言案で更新＋仙台市泉区の路線記述を公式資料で訂正＋点検 C3/C5
- 110番: TDnet 11/13 全23頁を走査し 3989 は 15:30 の2件のみ（決算短信〔IFRS〕 https://www.release.tdnet.info/inbs/140120261113579184.pdf ・決算説明資料 140120261113579215.pdf）。短信 p.13「（重要な後発事象）（公開買付けの終了及び親会社等の異動）」に「2026年11月4日(本公開買付けの決済の開始日)付で…公開買付者は、新たに当社の親会社、主要株主である筆頭株主及び主要株主に該当することとなりました」と完了形で明示。上場廃止は「2027年1月上旬に臨時株主総会…株式併合…所定の手続を経て上場廃止となる予定」（日付未定）。11/14 は「開示された情報はありません」。公式トップ（11/14 生HTML）の「東証上場企業運営」は残る
- 修正（1469a5e2）: partners.ts housecleaning110 の facts を 10/29 の文言案（東証グロース・成立 10/28 適時開示・11/4 決済で MP-2606 が親会社・上場廃止予定）に、出典「2026年11月13日公表の決算短信」と公式表示の確認日（11/14）を付けて更新。checkedPages に決算短信を追加。confirmedAt は据え置き。本番 /review/housecleaning110/ 09:34 で MP-2606 3・旧文 0・felmat 6→6
- 上場廃止日が公表されたら再更新（臨時株主総会 2027年1月上旬予定）
- 泉区（239dcbaa）: h3「地下鉄南北線・東西線とJRが通り」→「地下鉄南北線が通り」、1文目を「泉区には地下鉄南北線の泉中央駅・八乙女駅・黒松駅があります（仙台市「泉区の交通」）」に。根拠 https://www.city.sendai.jp/izumi-kuse/izumiku/shokai/profile/kotsu.html（「泉区内には、地下鉄南北線の泉中央、八乙女、黒松3つの駅が設置」11/14 確認）。仙台市交通局の駅ページに所在地の記載なし。宮城野・若林・太白・青葉も同じ h3（南北線・東西線とJR）＝未照合・未修正
- 点検 11/14: C3 /review/kireiyu/ ＝否定の断り書きで誤検知（11/4 以降と同じ）。C5 /review/ ＝判断待ちで title 不変
- out: 3,869頁・precheck 全項目OK・計測リンク 676→676（href 集計）・sitemap lastmod 2（2026-11-14）

### 2026-11-14 12:00 成長ルーチン: 本舗9店に 11/9 型の不足分・革命ハブに評判の答え・富山県に本舗12店の直リンク（1デプロイ）
- 対象（11/4 個別変更から10日・git log --since=11/5 で個別変更なし）: honpo-21214・21232・21289・19041・12357・21113・17888・21394・16750
- 公式店舗ページ（11/14 生HTML）: 9店とも店名・活動拠点・電話・営業時間・定休日・クチコミ件数/評価・対応アイコンが 11/4 値と全一致（八戸ニュータウンの定休日欄に過去の臨時休業注記あり＝不記載）。本舗の標準料金5ページ・FAQ・作業時間・9年以上の注意も 11/14 に再確認し一致
- providerExtras: 作業時間・活動拠点・対応エリア（HONPO_AREA_NOTE_1114）・口コミ（公式クチコミ欄 #shop-review・HONPO_BRAND_VOICE_1114）・公式Q&A・エアコン注意を追加、description を作業時間入り・確認日 11/14 に。title 不変。ハブ導線（hubNote）は 11/4 からあり
- /brand/osoujikakumei/: 要点と FAQ に評判の答え＝オリコン顧客満足度調査 2026年（調査 2025/12/04〜12/22・5,211人・13社）総合3位 79.4点（本舗と同点）・コストパフォーマンス4位 79.6点。公式の「コスパ6年連続1位」は 2020〜2025年。公式トップ「Google口コミ平均4.9」。FAQ の出典表示は oricon のみ別ラベル（他ハブの HTML 本文は不変を確認）。料金表・FAQ は 11/14 公式と一致。title 不変（/review/ とのカニバリ回避）。みん評は 403 で未照合＝不記載
- /brand/osoujihonpo/: 冒頭に店舗数・都道府県別件数ジャンプ・公式店舗検索・料金表あり。公式の総店舗数（FC サイト 1,765店・2023年9月）を要点に出すのは「本舗の店舗数」判断待ちのため不変
- /areas/toyama-ken/: 要点に公式の富山県一覧（11/14）の12店へ直リンク。honpo-18810 富山新庄店は公式店舗ページ 404・公式一覧に無し → その旨を明記（掲載の削除は判断待ち）
- 競合: WebSearch は日本の結果（selectra・みん評・トクバイ・エキテン・オリコン）。店舗一覧の都道府県別件数を出す競合は無し
- out: 3,869頁・本文が変わったのは11頁のみ・precheck 全項目OK・計測リンク 676→676（href 集計）・sitemap lastmod 11（2026-11-14）。6c0ec506・本番 12:18 ?cb= で11頁とも新内容（旧見出し 0）

### 2026-11-14 16:00 遅れ挽回ルーチン: 埼玉県・中野区・世田谷区・杉並区・港区・千代田区の冒頭に大掃除の答え・和歌山市に洗濯機クリーニングの答え・落ちた本舗 土井店の冒頭に料金と要点（1デプロイ）
- 候補の git log -p --since=11/4: 7エリアとも個別変更なし（saitama の 11/11 は熊谷村岡店の営業時間訂正＝データ側の誤記訂正のみ）。honpo-20938 も個別変更なし
- 公式の再確認（11/14 生HTML）: 本舗5ページ＋洗濯機 top/front・ダスキン sm000010/70/80/90/100/170/180・革命 /price/・亀井野店ブログ → OosoujiPriceAnswer の値は 11/12・11/13 と全一致（部品の値・既存7頁は不変）。ダスキン ハウスワイドの地域区分は埼玉・和歌山＝Aエリア（マンション Aセットは S と同額）
- OosoujiPriceAnswer に任意 props（storesLabel・storesMore・storeCount・duskinAreaLabel）と WasherPriceAnswer を追加。既存7頁は本文不変（out 比較で確認）
- /areas/tokyo-nakano・setagaya・suginami・minato（「大掃除業者 ◯◯区」45〜54位）: 冒頭に大掃除の答え＋区内の掲載店数（ブランド別）と #stores への導線（店名列挙は 18〜40店で長いため数のみ）
- /areas/tokyo-chiyoda: 同上＋区内5店の直リンク（公式店舗ページ 5件とも 11/14 に 200。革命 新宿市ヶ谷店は九段南所在＝公式でも千代田区）
- /areas/saitama/（県ページ）: 大掃除の答え（ダスキンは「埼玉県など（Aエリア」）＋さいたま市桜区の掲載店4店（公式 200）と /areas/saitama-sakura/ への導線
- /areas/wakayama/（和歌山市・「和歌山 洗濯機クリーニング」6@55.3）: WasherPriceAnswer＝3社の洗濯槽クリーニング公式料金（花見川区と同値）＋機種の条件（本舗: 日立製 +5,500円・ビートウォッシュは完全分解＋日立オプション・SHARP 穴なし槽は完全分解・製造6年以上は断る/保証外の場合、ダスキン: 2槽式不可・外国製等不可の場合、革命: 二槽式・海外製斜めドラムは対象外）＋市内11店（公式 200）・本舗6店のドラム式対応アイコン・/areas/wakayama-ken/ への導線
- /provider/honpo-20938/ 土井店（2→0）: URL検査「Submitted and indexed」（11/07 クロール）・canonical 自己・index,follow。表示は 9/4〜10/26 に1日0〜6回、クリックは 10/9・10/11 の2回のみ＝原因は偶然の範囲（10/27 以降は表示0）。当サイトの店舗データに電話番号が無かった（公式 0120-63-0037）。公式店舗ページは 200 で店名・活動拠点・営業時間・定休日・評価4.95/78件とも当サイト値と一致 → 11/9 型の providerExtras（料金・作業時間・電話・営業時間・活動拠点・クチコミ・公式Q&A・エアコン注意・対応アイコン・公式の東区一覧7店）。description 変更・title 不変。providers.json の tel は未修正（エリアページ等にも影響するため）
- 競合: WebSearch「大掃除業者 世田谷区」＝ミツモア・くらしのマーケットの業者別料金のみ（大手の公式料金・年末の締切の記載なし）。「和歌山 洗濯機クリーニング」＝ミツモア相場（縦型 1.2〜1.5万・ドラム 2.5〜3.2万）・くらしのマーケットの「日立製・乾燥機付きは対象外」の店 → うちに無かった「機種の条件」を3社公式で追加
- out: 3,869頁・本文が変わったのは8頁のみ・precheck 全項目OK・計測リンク 676→676（href 集計）・sitemap lastmod 8（2026-11-14）。61fb3b9c・本番 16:13 ?cb= で8頁とも新内容（土井店の旧 description 0件）

### 2026-11-15 朝ルーチン: 宇都宮陽東店を掲載から外す（11/14 宣言の既定案A）＋仙台市宮城野区・若林区の路線記述＋点検 C3/C5
- 確認（11/15 生HTML）: https://www.osoujihonpo.com/shop/detail/21255/ は 404。公式の宇都宮市一覧 /shop/kanto/tochigi/9201/ は12店（15413・17047・17335・17500・17923・18880・19879・20649・20852・20939・21093・21230）で、当サイトの宇都宮市の本舗13店から陽東店を除いた12店と一致
- 扱い: 閉店店舗の前例は無く、最も近い前例（duskin-1640566 二重登録の統合＝providers.json から削除＋public/_redirects で 301）に合わせた。統合先が無いので 301 先は栃木県の店舗一覧 /areas/tochigi/
- 件数（out 比較）: 全 3,525→3,524店・本舗 1,876→1,875・栃木県 58→57（本舗 31→30）・泉が丘店の「宇都宮市内13店」→12店（公式一覧も12店と付記）・本舗ハブ導線（HONPO_HUB_NOTE）の「全国1,876店舗」→1,875。近隣店舗枠に出ていた6頁は次の近い店に入れ替わり。本文が変わったのは46頁（provider 本舗の hubNote 付き頁・TOP・brand/osoujihonpo・ranking 3頁・tochigi・近隣6頁）
- 仙台市（泉区は 11/14 済）: 宮城野区＝仙台市「宮城野区の概要」（/miyagino-kuse/miyaginoku/shokai/profile/gaiyo.html）「JR東北本線とJR仙石線が区内を横断…仙台駅東地区では地下鉄東西線の開業」→ h3・1文目を JR東北本線・仙石線と東西線に（南北線を削除）。若林区＝「若林区の概要」（/waka-kuse/wakabayashiku/shokai/profile/gaiyo.html）「区北部にあたり地下鉄東西線沿線…荒井駅・卸町駅・六丁の目駅・薬師堂駅」→ 東西線と4駅に（南北線 河原町・JR は公式で区内を確認できず不記載）。太白区・青葉区は区の概要に路線の記載が無く、駅の所在区を示す公式（交通局の駅ページは住所なし・JR東日本 estation は 403）を得られず不変
- 点検 11/15: C3 /review/kireiyu/ ＝否定の断り書き（「当サイトが効果を検証したものではありません」）で誤検知。C5 /review/ ＝判断待ちで title 不変
- out: 3,868頁・本文が変わったのは48頁・precheck 全項目OK・計測リンク 676→676（href 集計）・sitemap 3,860→3,859・lastmod 48（2026-11-15）。99de27e2

### 2026-11-15 16:00 遅れ挽回ルーチン: 豊島区・大宮区の冒頭に大掃除の答え・本舗 安城和泉店／千代田麹町店に 11/14 型の不足分・革命 川口戸塚店の冒頭に料金の答え（1デプロイ）
- 候補の git log --since=10/30: toshima・saitama-omiya は 11/5 が最終の個別変更（omiya は路線記述の訂正）、nagoya-nakagawa は 11/4 一括のみ。providerExtras の 21388・21022 は 11/5 以降、今朝の hubNote 店舗数（1,876→1,875）の一括のみ。kawaguchi_tozuka は providerExtras 未登録
- 公式の再確認（11/15 生HTML）: 本舗5ページ・ダスキン sm000010/70/80/90/100/180（地域区分 S＝東京・神奈川、A に埼玉）・革命 /price/・亀井野店ブログ → OosoujiPriceAnswer の値は 11/12〜14 と全一致（部品の値・既存13頁は不変、out 比較で本文不変を確認）。本舗の作業時間・FAQ・9年注意も一致
- OosoujiPriceAnswer に任意 prop storesNote（掲載店の行の後ろの注記）を追加
- /areas/tokyo-toshima/（「大掃除業者 豊島区」6@48.7・「ハウスクリーニング 豊島区」2@50.0）: AreaProvidersLead の前に大掃除の答え＋区内9店の直リンク（公式店舗ページ 9件とも 11/15 に 200）。honpo-19505 池袋本町店は公式店舗ページ 404・公式の豊島区一覧（/shop/kanto/tokyo/13116/）は5店で載っていない → 注記のみ。掲載の扱い（11/15 朝の陽東店と同じく外すか）は判断待ち。title・description 不変（11/5 のソファ料金の表は残す）
- /areas/saitama-omiya/（「ハウスクリーニング 大宮区」12@52.2・「大掃除業者 大宮区」2@49.0、9/13〜11/12 では「エアコンクリーニング 大宮区」31@47.4 も）: 要点（本舗・ダスキンの料金・区内6店）は既にあり → 大掃除の答え（ダスキン ハウスワイドは「埼玉県など（Aエリア」）＋区内6店の直リンク（公式 200。本舗4店は公式の大宮区一覧と一致）。title・description 不変
- /areas/nagoya-nakagawa/: 冒頭のエアコン料金表（10/29）を 11/15 公式で照合し全一致・区内店数 3/3/2 も一致 → 変更なし
- /provider/honpo-21388/・honpo-21022/: 11/14 本舗9店と同じ型（作業時間・活動拠点＋対応エリアの有無・クチコミ件数と公式クチコミ欄・公式Q&A・エアコン注意、description を作業時間入り・11/15 に）。公式店舗ページの店名・活動拠点・営業時間・電話・クチコミ件数（8件／5件・評価点なし）は 11/5 値と一致。title 不変
- /provider/kakumei-kawaguchi_tozuka/（「戸塚安行駅 ハウスクリーニング」3@10.0・「おそうじ革命」2@8.0）: 11/12 tokorozawa_seibuenmae と同じ型（料金の答え・所在地・電話・営業時間の記載なし・対応エリア41市区町・予約の流れ・支払い・年式条件・キャンセル・店舗責任者・公式総合評価4.8／5件・市内の店舗）。description 追加・title 不変。駅からの距離は公式に記載がなく書いていない
- 競合: WebSearch「大掃除業者 豊島区」＝ミツモアの相場（水回り5点 42,428〜51,000円など）、「ハウスクリーニング 大宮区」＝エキテンの「早朝OK・日祝OK」絞り込み一覧。年末の予約集中・土日夜間の追加費用・セット料金は部品に既にある → 追加なし
- out: 3,868頁・本文が変わったのは5頁のみ・precheck 全項目OK・計測リンク 676→676（href 集計）・sitemap lastmod 3（2026-11-15）。f8cb36c5・本番 16:11 ?cb= で5頁とも新内容（旧見出し 0、tokyo は 11/12 表示のまま）

### 2026-11-16 朝ルーチン: 仙台市太白区・青葉区の路線記述を照合（h3 は一致・1文目を区の記述に）＋点検 C5＋110番の確認（変化なし）
- 根拠: 仙台市 基本計画2021-2030「区ごとの地域づくりの方向性」 https://www.city.sendai.jp/machizukuri-kakuka/shise/zaise/kekaku/sogo/documents/kihonkeikaku_2021-2030_8.pdf （11/16 取得）。太白区「地下鉄南北線の南の始発駅と東西線の西の始発駅を有し、JR東北本線…」「地下鉄・JR長町駅周辺は、交通の利便性が高く」。青葉区「交通の要衝である仙台駅を中心として交通機関が充実しているほか、国道48号とJR仙山線が東西に走り」。青葉区の地下鉄は仙台市施設案内の勾当台管区駅（青葉区本町3-9-2先・/public-kotsu/1354.html）・東西線管区駅（青葉区中央1-10-10先・/public-kotsu/1221742_1799.html）
- 修正（09769562）: 2頁とも h3「地下鉄南北線・東西線とJRが通り」は公式と一致で不変。1文目の市全体の文「仙台市はJRと…市内の移動が便利です」を区の記述（出典付き）に。「多くの…業者が対応」以降・title・description 不変。仙台市5区の路線文はこれで照合完了
- 点検 11/16: C5 /review/ のみ＝判断待ち（11/16 宣言・11/17 実行予定）で title 不変
- 110番: 確認 11/16 09:20頃。TDnet 11/14・11/15（各「開示された情報はありません」）・11/16 6件に 3989 なし（検出は 11/13 の2件で動作確認）。sharing-tech.co.jp /ir/news/ /company/ に上場廃止の記載なし、JPX 上場廃止一覧に掲載なし。公式 110番トップの「東証上場企業運営」は残る → partners.ts 不変
- out: 3,868頁・本文が変わったのは2頁のみ・precheck 全項目OK・計測リンク 676→676（href 集計）・sitemap lastmod 2（2026-11-16）。本番 09:40 ?cb= で2頁とも新文・旧文 0

### 2026-11-16 12:00 成長ルーチン: ダスキン ハブの description・公式拠点数・複数台料金（1デプロイ）
- /brand/duskin/（「ダスキン 店舗一覧」40@8.5・「ダスキン店舗一覧」9@9.0・「ダスキン サービスマスター 店舗」8@9.1）: 11/6 以降の個別変更なし（11/14 の同ファイル変更は革命のみ）。title は既に本舗型「店舗一覧（全国1,197店舗）・料金・対応エリア」＋冒頭の標準料金表あり → title 不変
- 公式（11/16 生HTML）: sm000010/70/80/90/100/170 の料金は表の全行一致。duskin.co.jp/company/business/cleancare/ サービスマスター 1,222拠点（2026年3月末・国内・事業加盟数、「実際の店舗数とは異なります」の注記）。公式の全国店舗一覧（select.html ccg=sm）は 47都道府県で 200
- 変更（627c8e3c）: description を店舗数＋公式標準料金＋拠点数の答えに。要点に公式の拠点数と当サイト掲載 1,197 の違い（出典つき）。料金表の下にエアコン複数台料金（2台25,300・3台目12,650、お掃除機能付き 47,300・23,650、混在 36,300）。ハブの料金確認日は DUSKIN_HUB_CHECKED=11-16（BRAND_PRICES.duskin.checkedAt は店舗頁 1,197 に出るので 10-26 据え置き）。FAQ 3問の確認日 11-16。「最低料金」FAQ の出典 sm000100 には 11,000円の記載が無かった → 記載のある sm000090 に訂正
- 競合: WebSearch「ダスキン 店舗一覧」＝トクバイのエリア別一覧（営業時間・駅距離）のみ。全店の営業時間一覧を足すのは「効かなかった型」なのでやらない
- out: 3,868頁・本文が変わったのは1頁のみ・precheck 全項目OK・計測リンク 676→676（href 集計）・sitemap lastmod 1（2026-11-16）

### 2026-11-16 16:00 遅れ挽回ルーチン: ダスキン 鶴見中央支店・スマイル店の冒頭に 11/10〜12 型の不足分・千葉県に大掃除の答え・落ちた革命 熊谷駅南店の電話/対応エリアを公式に訂正し料金の答え（1デプロイ）
- 候補の git log -p --since=11/6: providerExtras の 8005169・1351084 は 11/6（257d742b）以降個別変更なし。app/areas/chiba/ は 11/4 一括が最後。kumagayaeki_minami は providerExtras 未登録・providers.json も 8/15 以降変更なし
- 公式の再確認（11/16 生HTML）: ダスキン sm000010（幅120cm以上 18,700円を含め全行一致）・sm000070/80/90/100/180（S＝東京・神奈川、A に千葉）・本舗5ページ＋換気扇キッチンセット・革命 /price/・亀井野店ブログ → OosoujiPriceAnswer の値は全一致（部品の値・既存16頁は不変、out 比較で本文不変を確認）
- /provider/duskin-8005169/（「ダスキンエアコンクリーニング 横浜 鶴見」46@30.2・「鶴見 ダスキン エアコンクリーニング」23@28.5）: 3台目・混在・幅120cm以上の料金、オプション、店舗Q&A（機種確認・駐車料金）、口コミ掲載なし、満足の保証（/manzoku/ の宣言文）、公式の鶴見区一覧6店を追加。旧文「鶴見区内のダスキンはこの店を含め9店」は誤り（当サイト掲載も公式一覧も6店）→ 訂正。description・leadTitle を「鶴見区のダスキン エアコンクリーニング」に。title 不変（11/6 に語入り）
- /provider/duskin-1351084/（「ダスキン浴室クリーニング川崎」41@30.8・「ダスキンキッチンクリーニング 川崎」25@33.7・「ダスキンハウスワイドクリーニング川崎」41@63.8）: 浴室・キッチンのオプション料金（sm000090/080）、作業時間は公式に記載なし、ハウスワイド＝サービス名で神奈川 Sエリア料金、満足の保証、川崎区・幸区を対応エリアに含む公式の店舗（大師店 川崎区・幸区／鶴見中央支店）と公式の川崎区1店・幸区2店。title 不変（11/6 に語入り）
- /areas/chiba/（「大掃除業者 千葉」・「ハウスクリーニング 稲毛区」19@56.6・「ダスキン西都賀 レビュー」31@11.6）: OosoujiPriceAnswer（checked 11/16・Aエリア・千葉県）＋稲毛区6店の直リンク（公式 6件とも 11/16 に 200）＋新 prop cityWards で千葉市6区の区別ページ（areaMap の店数 8/6/6/7/5/2）＋西都賀の公式店舗ページに口コミ掲載なしの注記。title・description 不変
- /provider/kakumei-kumagayaeki_minami/（4→0）: URL検査「Submitted and indexed」（11/15 クロール）・canonical 自己・順位 4〜12位で不変。表示は 10/5〜10/15 に1日1〜11回→10/16 以降1〜2回（クエリはほぼ匿名化）、クリックは 10/6・10/13・10/15 の単発（公式の開業 10/13 前後）＝偶然の範囲。当サイトの店舗データは電話が空欄・対応エリアが旧い62件（あきる野市・西東京市・日の出町は公式に無し）→ providers.json を公式（tel 0120-196-744・88市区町村）に訂正し、11/15 kawaguchi_tozuka と同じ型の要点（料金・開業・電話・営業時間の記載なし・対応エリア・予約・支払い・年式条件・キャンセル・責任者・公式総合評価4.5／2件）。公式の所在地表記は「〒360-0026 埼玉県熊谷市」まで（当サイトの久下1731-12 は据え置き）。description 追加・title 不変
- providers.json の訂正で対応エリア店舗の欄が変わった頁: saitama 県と さいたま市8区・川口市（omiya・kawaguchi は一覧の上限内で熊谷駅南店が入り、北越谷店・草加青柳店が外れた）
- 競合: WebSearch「鶴見 ダスキン エアコンクリーニング」＝トクバイ・selectra（ダスキンの「満足の保証」）→ 公式 /manzoku/ で裏付けて2店に追加。「大掃除業者 千葉」＝ミツモア・くらしのマーケットの業者一覧のみ（大手の公式料金の早見表なし）
- out: 3,868頁・本文が変わったのは14頁・precheck 全項目OK・計測リンク 1,158→1,158（href 集計）・sitemap lastmod 14（2026-11-16）。0cc93b2e・本番 16:17 ?cb= で新内容（鶴見「含め9店」0件・旧 leadTitle 0件・saitama「ほか56地域」0件）

### 2026-11-17 朝ルーチン（15時やり直し）: /review/ title から「口コミ・評判」を外す（11/16 宣言の既定案 A）＋110番 上場廃止日（11/16 適時開示）を反映＋点検 C5/C3
- /review/: title「ハウスクリーニング業者の口コミ・評判を公式情報で検証【業者一覧】」→「ハウスクリーニング業者11社の料金・対応エリアを公式情報で検証【業者一覧】」（社数は PARTNERS.length）。og:title・twitter は withPageSocial で追従。h1・description・パンくず（JSON-LD とも）を同じ方向に。/review/[slug]/ のパンくず親名も「業者の公式情報検証」に。本文の h2「口コミ・評判の読み方と当サイトの方針」は内容どおりなので不変。Footer「提携業者の口コミ・評判検証」・/sitemap/ の表示名・トップ等の PartnerCards 見出しは触っていない（全頁に及ぶため・報告のみ）
- 110番: TDnet 11/16 16:00 に 3989 の2件（株式併合…定款一部変更のお知らせ 140120261115580588.pdf・新株予約権の取得及び消却…）。日程＝臨時株主総会 2027/1/8・整理銘柄 1/8〜1/28・最終売買日 1/28・上場廃止日 1/29・効力発生 2/2（いずれも予定）。facts の「今後…上場廃止となる予定」を日付入りに、checkedPages に 11/16 適時開示を追加。公式トップ（11/17 生HTML）の「東証上場企業運営」は残る。11/17 15:0x 時点の TDnet 41件に 3989 なし
- 点検 11/17: C5 /review/ ＝今回の title 変更で解消見込み。C5 /areas/kanagawa/（初出・title「料金・口コミ」）＝判断待ちの C5 系で title 不変、本文に出典つき口コミなし（一般論と /review/ へのリンクのみ）。同型 title は tokyo と kanagawa の2頁。C3 /review/kireiyu/ ＝「当サイトが効果を検証したものではありません」の否定の断り書きで誤検知（11/4 以降と同じ）
- out: 3,868頁・本文/メタが変わったのは /review/ 12頁のみ・precheck 全項目OK・計測リンク 1,479→1,479（全URL）／676→676（href）・sitemap lastmod 2（2026-11-17）。9faeb4a9

### 2026-11-17 16:00 遅れ挽回ルーチン: 料金相場ページに大手3社の公式料金の早見表・香川県/栃木県にエアコン料金の答えと県庁所在市の掲載店・本舗 見沼東新井店に 11/14 型の不足分（1デプロイ）
- 候補の git log --since=11/7: honpo-20047 は 11/7 が最後の個別変更（11/15 は hubNote 店舗数の一括のみ）。price/page.tsx は 10/21 一括が最後。[pref]/page.tsx・AreaProvidersLead は kagawa/tochigi の個別変更なし（tochigi の 11/15 は陽東店の削除による店数 58→57 のデータ側のみ）
- 対象外: honpo-21223 松阪上ノ庄店＝公式店舗ページ 11/17 も 404（判断待ちのまま）。kakumei-tokorozawa_seibuenmae＝11/12 083d3d4b に個別変更（10日ルール）。kakumei-hyogo_ashiyachuo＝11/10 b9658d87 に個別変更。「おそうじ革命 文京区飯田橋店」で出るのは、このページ自体が飯田橋店の掲載ページ（公式URLが芦屋由来）のため＝11/10 に確認済み、新規ページ不要
- 公式の再確認（11/17 生HTML）: 本舗5ページ・FAQ・作業時間・9年注意・完全分解洗浄オプション（8,800円／台・約1〜2時間、東芝・ダイキンは対応店舗限定 12,100円）・換気扇キッチンセット 36,300円、ダスキン sm000010（47,300 含む）/70/80/90/100/180（ハウスワイド S 52,800〜110,000円）、革命 /price/ → brandPrices の値は全一致（部品の値は不変）
- /price/（「ハウスクリーニング 相場」5@21.4）: 新部品 PriceTopAnswer（OosoujiPriceAnswer.tsx）を冒頭に＝3社6箇所の公式標準料金・複数台割引・ダスキンのサイズ条件・間取り/点数のセット料金（ダスキン ハウスワイド Sエリア・革命 水回りセット・本舗 換気扇キッチンセット）。既存の相場レンジ（出典なし）は不変だが、「大手の標準料金は相場の上限に近いか上回る箇所がある」と注記。title・description 不変
- /areas/kagawa/・/areas/tochigi/（[pref] 動的ルート・CAPITAL_STORES で2県だけ）: AirconPriceAnswer に任意 props（checked・stores・storesLabel・storesMore）を追加し、冒頭にエアコン3社の公式料金（11/17）＋高松市16店（本舗9は公式の高松市一覧 37201 と一致・ダスキン5は公式の高松市一覧と一致・革命2）／宇都宮市25店（本舗12＝公式 9201 一覧と一致・ダスキン9＝公式一覧と一致・革命4）の直リンク。41店の公式店舗ページはすべて 200（リダイレクトなし）。香川は /areas/takamatsu/ への導線も。文京区の表示は 11/12 のまま不変（本番で確認）
- /provider/honpo-20047/（「おそうじ本舗 見沼東新井店」34@9.0）: 作業時間・完全分解洗浄（公式コメントで店が挙げる・公式オプション料金）・対応エリアの有無・クチコミ 4.99/167件・公式Q&A・エアコン注意・公式の見沼区一覧3店（11104）。店名・活動拠点・電話・営業時間・定休日・評価は 11/7 値と一致。description 変更（159字）・title 不変（店名入り）
- 競合: WebSearch「おそうじ本舗 見沼東新井店」＝日本語の該当結果なし（トクバイ等の別店舗）。「ハウスクリーニング 相場」＝ekitan・ミツモア・くらしのマーケット等の相場レンジ表と間取り別相場 → 大手の公式値と間取り別のセット料金を足した
- out: 3,868頁・本文/メタが変わったのは4頁のみ・precheck 全項目OK・計測リンク 676→676（href 集計）・sitemap lastmod 4（2026-11-17）。a76a44c0・本番 16:12 ?cb= で4頁とも新内容（旧 leadTitle 0件）

### 2026-11-18 朝ルーチン: 本舗の店舗照合 40店（1店の営業時間を公式に訂正）＋110番の確認（新規開示なし）＋felmat クリーンクルー提携承認の掲載候補調査（掲載なし）＋点検 C3
- 本舗の店舗照合（verified_at 2026-08-15・hours あり・11/6/11/9/11/11 照合済み82店と 11/9〜11/17 の providerExtras 店を除いて無作為40店・seed 20261118・公式店舗ページ 11/18 生HTML の営業時間・定休日）: 一致38・ずれ1・公式404 1。照合店: 21128・17433・19144・15038・14124・21419・12751・17782・19408・18919・20356・21272・19855・21268・16900・17693・21197・11025・17870・20702・14459・19329・11339・17476・18475・19215・21391・15452・20824・20558・19501・16523・17590・20894・17923・15586・20349・19879・17612・14340
- 訂正: honpo-21197 京急川崎駅前店 9：00～18：00 → 公式 8:00〜18:00（定休日 不定休・活動拠点 川崎区貝塚は一致）。表示は provider 1頁・/areas/kawasaki/・kawasaki-kawasaki/・kanagawa/（sitemap lastmod 4＝2026-11-18）。verified_at は据え置き
- 公式404: honpo-20702 五所川原店＝新規（削除・301 は判断待ち。陽東店の前例あり）。累計 122店中 ずれ4・公式404 3
- felmat「お掃除専門店クリーンクルー」（11/17 提携承認）: サイト内の記載 0件（リポ全体 grep）。公式 www.cleancrew.jp（11/18 生HTML）＝運営 アビドレックス株式会社（港区東麻布・設立 2000/5/29）、対応エリア＝東京・神奈川・千葉・埼玉・愛知・岐阜・奈良・大阪・兵庫・京都（東北・九州・四国・北陸甲信越・山陽は準備中、一部地域は出張料金 4,400円）、料金ページあり（エアコン壁掛 13,200円・2台目以降 9,900円・お掃除機能付 22,000円 等）。計測リンク未入手のため掲載はしていない
- 110番: TDnet 11/17 全158件・11/18 5件（09:00 時点）に 3989 なし。公式 110番トップの「東証上場企業運営」は残る → partners.ts 不変
- 点検 11/18: C3 /review/kireiyu/ ＝「当サイトが効果を検証したものではありません」の否定の断り書きで誤検知（11/4 以降と同じ）
- out: 3,868頁・本文が変わったのは4頁のみ・precheck 全項目OK・計測リンク 676→676（href 集計）

### 2026-11-18 16:00 遅れ挽回ルーチン: 名古屋市北区の要点の先頭に本舗3店と料金・新潟県にアズマの公式料金・神奈川県/川崎市の役割の書き分け・神奈川県/天王寺区/奈良県の冒頭に大手3社の公式料金（1デプロイ）
- 候補の git log --since=11/8: nagoya-kita・niigata は 11/7、kanagawa・kawasaki・osaka-tennoji は 11/4 一括が最後（kanagawa/kawasaki の 11/18 朝は京急川崎駅前店の営業時間＝データ訂正のみ）。[pref] の nara は個別変更なし
- 公式の再確認（11/18 生HTML）: 本舗5ページ・換気扇キッチンセット 36,300円、ダスキン sm000010/70/80/90/100/180、革命 /price/ → brandPrices と全一致。ダスキン ハウスワイドの地域区分＝奈良・大阪は Aエリア
- /areas/nagoya-kita/（「おそうじ本舗 北区」16@8.8）: 要点の先頭に本舗3店（公式 23103 一覧と一致・店名/活動拠点/電話）＋本舗の主要メニュー標準料金＋「対応エリアは公式店舗ページに記載なし」。3店表の確認日を 11/18 に（電話・営業時間・評価 4.77/32・4.89/18・黒川1件は不変）。title 不変
- /areas/niigata/（「アズマのホームクリーニング 店舗」16@5.8c4）: 要点の店舗の答えの直後にアズマの公式料金（壁掛けエアコン 13,200・お掃除機能付き 24,200・キッチン 19,800・レンジフード 17,600・浴室 19,800・トイレ/洗面所 13,200円＝公式 /view/item/ の makeshop 価格 11/18）。FC一覧12店に新潟なし・佐渡市/粟島浦村除外も再確認。⚠️ 公式HTMLの「年内作業受付は終了」は HTML コメント内（非表示）なので不記載。title 不変
- /areas/kanagawa/・/areas/kawasaki/（自社カニバリ「ハウスクリーニング おすすめ」）: 主ページ候補＝/ranking/（index）・/guide/（major-3-comparison は noindex）。冒頭に役割の1行（この頁は県内／市内に所在する掲載店）＋全国比較 /ranking/・選び方 /guide/ へ導線。kanagawa は市ページ、kawasaki は県ページへも。sapporo は不変
- /areas/kanagawa/: OosoujiPriceAnswer（Sエリア・storeCount は providers.json から算出＝本舗133・ダスキン71・革命37）
- /areas/osaka-tennoji/（「天王寺 ハウスクリーニング」7@20.7）: OosoujiPriceAnswer（Aエリア・大阪府）＋本舗3店（公式 27109 一覧と一致。ダスキン公式の大阪市の区別一覧に天王寺区なし）
- /areas/nara/（[pref]・「ハウスクリーニング 奈良市」等）: CAPITAL_HOUSE_STORES を新設し nara だけ OosoujiPriceAnswer（Aエリア）＋奈良市10店（本舗4＝公式 29201 一致・ダスキン6＝公式 /store/nara/nara/ 一致・全店 200）。kagawa/tochigi 表示不変
- 落ちたページ: honpo-19522（表示1→4）・21410（5→1）・20022（14→12・3.5位不変）・duskin-1654004（4→2）・honpo-20773（公式404・判断待ち）・brand/duskin（表示85→97・10.8→10.2位）＝いずれも順位不変で表示少・偶然の範囲。kumagayaeki_minami・8000658/8000753・1611549 は 11/10〜16 の判定（偶然の範囲）のまま
- 競合: 「おそうじ本舗 北区」＝ミツモア・トクバイ（駅別の店舗一覧・営業時間）。「ハウスクリーニング おすすめ」＝マイベスト・オリコン（全国ランキング）。公式で裏付けられる追加材料なし
- out: 3,868頁・precheck 全項目OK・計測リンク 676→676（href 集計）・sitemap lastmod 6（2026-11-18）。3dab6712・本番 16:14 ?cb= で6頁とも新内容（nagoya-kita の旧確認日 11/07 は0件）

### 2026-11-19 朝ルーチン: 110番の確認（新規開示なし・partners.ts 不変）＋本舗の店舗照合 次の40店（ずれ0・公式404 2・サイト修正なし）
- 110番: TDnet 11/18 全150件・11/19 25件（09:15 時点）に 3989 なし。公式 IR（xj-storage AS03964）の最新は 11/16 16:00（11/17 反映済み）。公式トップ（11/19 生HTML）の画像 alt「東証上場企業運営」は残る（/company/ にも「東証上場」1件）→ partners.ts 不変・注記は維持
- 本舗の店舗照合（verified_at の古い順＝全候補 2026-08-15 で同順のため seed 20261119 で並べた先頭40店。hours あり・11/6〜11/18 照合済み122店・providerExtras 等コードで参照の店・判断待ちの404 5店を除く。公式店舗ページ 11/19 生HTML の店名・活動拠点・営業時間・定休日。本舗は tel 項目なし）: 一致38・ずれ0・公式404 2。照合店: 21316・15546・19916・18197・20335・21315・17440・16722・20001・20954・20855・13559・19599・15671・21487・17023・18682・18485・18683・20202・15101・21118・21233・18464・19978・12750・19199・20117・16622・18605・20346・21090・14707・21067・14937・16936・16652・21123・18487・16621
- 公式404（新規・外すかは判断待ち）: honpo-21315 中川高畑店（公式 名古屋市中川区一覧 /shop/tokai/aichi/23110/ は中川篠原・南荒子の2店で高畑なし・当サイト3店）・honpo-20954 玉名岱明店（公式 玉名市一覧 /shop/kyushu/kumamoto/43206/ は玉名店のみ・当サイト2店）。累計 162店中 ずれ4・公式404 5（照合由来。11/15 宣言の5店とは別枠で数える）
- 計測リンク（app/ ソースの URL 集計）49→49。サイト本文の変更なし＝ビルド・デプロイなし

### 2026-11-19 12:00 成長ルーチン: 11/18 新設の提携6社 /review/ に冒頭の要点・個別 description、ダスキンの役割の書き分けと相互リンク（1デプロイ）
- 対象: /review/cleancrew・r-maid・duskin・bears・casy・yourmystar（42c7b254・8bdb67df で 11/18 新設・kw-rank 6社×3語とも圏外）。title は 11/18 作成＝7日ルールで不変（「口コミ・評判」は既に title/h1 に入っている。料金の答えは description と要点に入れた）
- 公式の再確認（11/19 生HTML）: クリーンクルー /price/（13,200・9,900・22,000・19,800・12,100・26,400・水回り4か所 52,580）、アールメイド /service/basic/（1回8,580円＋移動費1,100円＝9,680円・月38,720円）・/company（アール・アソシエイツ・2000年1月・東京海上日動）・トップ（トライアル 5,500円）、ダスキン sm000010/70/80/90（15,400・25,300・26,400・47,300・36,300・22,000・20,680）・トップ「全国1,208の店舗」、ベアーズ /api/v1/houseclean/plans/aircon（14,190・21,780）・キャンセル前日12時、CaSy /price（2,790/2,890/3,190/3,490・交通費880・12/1 から 2,950〜3,650）・前々日18時 → partners.ts の値と全一致。ユアマイスターの「おまかせマイスター」料金ページは URL を特定できず未照合（11/18 値のまま・要点に「11月18日確認」と明記）
- 追加（partners.ts の任意フィールド quickAnswer・quickAnswerCheckedAt・metaDescription・seeAlso＝6社と nac-duskin のみ。他の11社は表示不変）: h1 直下に「要点」表（料金の目安・見積もり/追加料金・運営・対応エリア・キャンセル・保証。既存の公式値からの要約のみ）、description を料金入りの個別文（114〜124字）に。家事代行の r-maid・casy にはハウスクリーニングを探す人向けの導線（/ranking/aircon-ranking/・/review/）
- ダスキン3頁の書き分け: /review/duskin/＝本部サービスの料金・保証、/review/nac-duskin/＝加盟店ナックの窓口、/brand/duskin/＝店舗一覧。3頁それぞれに役割の1行と相互リンク
- 口コミ: 競合（みん評・オリコン・駅探・セレクトラ）は口コミサイトの評点・良い/悪い口コミの傾向を載せるが、partners.ts 冒頭ルール（伝聞・口コミサイト不使用）に従い足していない
- out: 3,877 HTML・表示/メタが変わったのは8頁のみ・precheck 全項目OK・計測リンク href 749→749／全URL 3,694→3,694・sitemap lastmod 8（2026-11-19）
- 本番 12:30 ?cb= で8頁とも新内容（要点表・役割の1行）・6社の旧共通 description 0件（nac-duskin は共通文のまま＝意図どおり）・sitemap 2026-11-19 が8件。381fb3fb

### 2026-11-19 16:00 遅れ挽回ルーチン: 本舗3店（町田駅前・京田辺松井山手・高崎西）に役割の1行と本部の標準料金・全国店舗一覧への導線、ダスキン日野支店の冒頭に料金と要点、青葉区・川口市・兵庫県・岩手県・鳥取県・長野県の冒頭に大手3社の公式料金（1デプロイ）
- 候補の git log --since=11/9: honpo-20084・19299 は 11/9 fb12b365 が最後の個別変更（11/15 は hubNote の店数一括のみ）＝10日経過で可。honpo-20888・duskin-8003250 は個別変更なし。yokohama-aoba・kawaguchi・hyogo は 11/4 一括が最後、[pref] の iwate/tottori/nagano-ken は個別変更なし
- 公式の再確認（11/19 生HTML）: 本舗5ページ（14,300/12,100・24,200/22,000・キッチン/浴室/レンジフード 19,800・トイレ 9,900・換気扇キッチンセット 36,300）、ダスキン sm000010（15,400/25,300/12,650・26,400/47,300/23,650・36,300・幅120cm以上 18,700・抗菌 2,750・室外機 6,600）/70/80/90/100、sm000180（S/A 52,800〜110,000・**Bエリア 50,600/75,900/100,100/106,700**＝岩手・長野・鳥取など）、革命 /price/ → brandPrices と全一致
- 本舗3店（「おそうじ本舗」113@7.2・43@6.8・7@5.4、全て c0）: ProviderExtra に任意 brandHub を新設し、この3店だけ h1 直後の店名・所在地の1行と出典行の後に「この頁は◯◯店1店舗の情報（電話・営業時間・定休日＝公式店舗ページ 11/19 と一致）」＋本部の標準料金の要点＋全国の店舗一覧（1,875店・47都道府県）への導線。20084/19299 は下部の hubNote をこの枠へ移した（重複のため削除）。20888 は要点の表なし（summary カードは中身がある時だけ出す条件に変更＝既存 extras の表示は不変を out 差分で確認）。title 不変。/brand/osoujihonpo/ は冒頭に公式料金表・店舗数あり、公式と食い違いなし＝不変
- duskin-8003250（「ダスキン日野支店」10@12.4）: 公式店舗ページ（11/19・「2026年9月1日時点の情報」）の店名・電話 0120-89-3232・所在地 港南区日野5-31-24 と一致。営業時間・対応エリアは公式に記載なし。titleOverride「ダスキン 日野支店（横浜市港南区日野）エアコンクリーニングの料金・電話・所在地」（東京都日野市と区別）・description・要点（料金・オプション・作業時間・他サービスの標準料金・口コミ掲載なし・公式の港南区一覧はこの1店）
- OosoujiPriceAnswer に duskinArea="B" を追加（S/A の既存18頁は表示不変＝React のコメント記号のみの差を確認）
- /areas/yokohama-aoba/（「横浜 ハウスクリーニング」5@12.8）: OosoujiPriceAnswer（S）＋区内10店（本舗5＝公式 14117 一致・ダスキン2＝公式 yokohama_aoba 一致・革命3 200）＋横浜市ページ（/areas/yokohama/・18区）・/ranking/ との役割の1行。/areas/yokohama/ は不変
- /areas/kawaguchi/・/areas/hyogo/: OosoujiPriceAnswer（A・埼玉県／兵庫県）＋storeCount（providers.json から算出＝川口 15、兵庫 143）
- [pref]: iwate＝CAPITAL_STORES に盛岡市15店（本舗7＝公式 /shop/tohoku/iwate/3201/ 一致・ダスキン4＝公式一致・革命4 200）で AirconPriceAnswer。tottori（鳥取市3店）・nagano-ken（長野市16店）＝CAPITAL_HOUSE_STORES に B エリアで OosoujiPriceAnswer。各エントリに任意 checked（kagawa/tochigi/nara の表示日は不変）
- 落ちたページ: honpo-19522「おそうじ本舗 神戸」6@1.0 c2（前回変更が未クロール）・honpo-20022「おそうじ本舗 練馬」5@1.0 c1・duskin-1611549「ダスキン」3@1.7 c1・brand/duskin「ダスキン 店舗一覧」42@8.5 c0（11/19 12時 書き分け済み）・他は匿名クエリのみ＝単発・偶然の範囲（11/16〜18 の判定どおり）。honpo-20773 は公式404（判断待ち）
- 競合: 「おそうじ本舗」＝セレクトラ・オリコン・みん評（口コミ評点）、エキテン・ミツモア（店舗）。「横浜 ハウスクリーニング」＝aumo・くらしのマーケット・ミツモア（間取り別相場・業者一覧）。口コミ評点は方針で不使用、間取り別は公式のダスキン ハウスワイドで既に掲載＝追加なし
- out: 3,877 HTML・表示/メタが変わったのは10頁のみ・precheck 全項目OK・計測リンク href 749→749・sitemap lastmod 10（2026-11-19）。615f8ca4・本番 16:20 ?cb= で10頁とも新内容（本舗2店の旧 hubNote 0件・日野支店の旧 title 0件）

### 2026-11-19 夜: レントラックス提携済み・未掲載4社の検証ページ（MediaXAI ①「その案件を紹介するページちゃんと作って、その上で申請を進めて」）
- 追加: /review/onehitter（ワンヒッター株式会社・江戸川区）・heart-cleaning（株式会社DIC・渋谷区）・minimaid（ミニメイド・サービス株式会社・家事代行＝tags other）・meetsmore（株式会社ミツモア・見積もりプラットフォーム＝tags aircon）。公式生HTML（11/19）の事実のみ・公式内の不一致は併記
- affiliateUrl は null（CTA 非描画）。RT（ワンヒッター16436・ハート7964・ミニメイド7481・ミツモア15653）のコードは、同一案件の他ASP単価と比べて（高単価側・差15%以内は felmat）から設定
- ハートクリーニング公式トップの「9,800円」は税抜（税込10,780円）＝不一致ではない
- キャプチャ4枚（captured_at 2026-11-19）・KEY_PRICES 3社。out: 新規4頁＋partner 一覧を含む34頁・precheck 全項目OK・計測リンク 749→749・sitemap 3,865→3,869。95dc6a8e

### 2026-11-25 深夜02時 kwexp（競合 osouji.support・作成初日）: フローリング・玄関・水回り・洗濯乾燥機の臭い・定期ハウスクリーニングのガイド5本（1デプロイ）
- 新設: /guide-detail/flooring-cleaning/（フローリング 掃除 14,480）・entrance-cleaning/（玄関 掃除 6,480）・water-area-cleaning/（水回り 掃除 3,520）・dryer-odor/（乾燥機 臭い 1,280）・regular-house-cleaning/（ハウスクリーニング 定期 312）。diyGuides.ts に追加（D6・SRC11・ENTRANCE/WATER_SET/REGULAR/DRYER_PRICES 新設。床は FLOOR_PRICES/FLOOR_CTA、乾燥機は WASHER_CTA を流用）
- 事実は公式のみ（11/25 確認）: 床＝LIXIL interior_04・大建 FAQ 3189（ロボット掃除機は勧めない・湿式/スチーム不可＝LIXIL は記載なし、を1表に）。玄関＝LIXIL tile_06（土間はメラミン・液体クレンザー可）・door_01/02/03（鋼板・アルミはメラミン/クレンザー不可＝素材で分かれる点を併記）。水回り＝LIXIL シンク/浴槽/便器 daily・洗面化粧室お手入れカレンダー・国民生活センター 2026-03-18（16ppm）。臭い＝日立 a51/a51-3/a51-1/a48。定期＝ダスキン mm000010（4/8/12週・B/A/S エリア・初回別途）・teiki、革命 /price/ 定期清掃（時間制）
- 業者公式料金 11/25: 本舗 玄関床クリーニングのみ 11,000（4㎡以下）・＆コーティング 19,800/27,500、ドラム式 18,700・完全分解+19,800・乾燥機能分解 27,500（Panasonic・ニトリ・AQUA まっすぐドラムの一部のみ）。ダスキン 水まわり 1回のみ 42,680/63,360・定期 17,600〜、ドラム式 22,000・縦型乾燥機 18,700。革命 水回り2/3/4点 32,890/45,980/57,970・定期清掃 1名2h 13,200〜。本舗は定期プランの掲載なし・水回りセットは期間限定のため不掲載。床 FLOOR_PRICES は 11/25 公式と一致
- skip: 「浴槽 黒ずみ」＝bathtub-cleaning・bath-floor-black-stains、「洗濯パン 掃除」＝washer-drain-cleaning と重複、「くらしのマーケット 評判」＝出典つき口コミなし。「エアコンクリーニング 浜松」は /areas/ にページがない市（エリア生成が要る）＝今回は作らず queue 空欄のまま
- out: 3,933 HTML・precheck 全項目OK・heading-lint 要確認1（既存 provider の誤検知）・新規5頁 copy-audit NG 0。691aba81 → 本番5頁 200・title・/guide/・sitemap.xml 確認・trust-audit --dry 通知0

### 2026-11-29 20:00 kwexp（競合 osouji.support・エリア語の初回）: ページの無かった5市の市ページ（1デプロイ）
- 新設: /areas/hamamatsu/（エアコンクリーニング 浜松 576）・hakodate/（ハウスクリーニング 函館 208）・takasaki/（高崎 168）・asahikawa/（旭川 136）・chigasaki/（茅ヶ崎 88）。共通部品 app/components/CityAreaPage.tsx（旧テンプレ gen-areas.py＝出典の無い相場・地理コメントは使わない）＝冒頭の答え（浜松は AirconPriceAnswer・他は OosoujiPriceAnswer）＋「掲載店と公式の市（区）店舗一覧の照合」表＋AreaProvidersLead＋DIYガイド・/price/ への導線＋同県の他地域
- areaIndexData.ts に北海道「その他の市」（旭川・函館）・群馬県（高崎＝AREA_INDEX に群馬県を新設）・神奈川「その他の市」に茅ヶ崎・静岡「その他の市」に浜松 → gen-area-map.py（entries 279・dirs 243）。県ページ・/areas/・店舗ページから自動で被リンク
- 事実は 11/29 公式のみ: 3社料金（本舗5頁・ダスキン sm000010/70/80/90/100/180・革命 /price/）全一致。掲載58店の公式店舗ページ 57 が 200、honpo-21194 高崎片岡店のみ 404＋公式の高崎市一覧（10202）に無し → 冒頭の店名から外し照合表に明記（掲載から外す・301 は朝ルーチンの判断待ち）。公式一覧との照合: 浜松 本舗 中央区47216 10店/47217 1店（浜松和合店 21549 は当サイト未掲載）・ダスキン hamamatsu_chuo 6 一致、函館 本舗1202 2・ダスキン4 一致、高崎 本舗7・ダスキン4 一致、旭川 本舗1204 4・ダスキン8 一致、茅ヶ崎 本舗14207 1・ダスキン2 一致。ダスキン ハウスワイドは北海道 B・群馬 A・神奈川 S
- skip: 前橋＝/areas/gunma/・宇都宮＝/areas/tochigi/・盛岡＝/areas/iwate/ の冒頭で県庁所在市の店と料金を答え済み（GSC もそのページに表示）
- sitemap: 新規5（2026-11-29）・hokkaido/gunma/kanagawa/shizuoka の lastmod 2026-11-29。out: 3,940 HTML・precheck 全項目OK・heading-lint 要確認1（既存 provider の誤検知）

### 2026-11-30 深夜02時 kwexp（競合 osouji.support・エリア語の2回目）: ページの無かった5市の市ページ（1デプロイ）
- 新設（11/29 の CityAreaPage.tsx と同じ型）: /areas/nagaoka/（ハウスクリーニング 長岡 88）・kurume/（久留米 88）・kurashiki/（倉敷 88）・sakai/（エアコンクリーニング 堺 72＝AirconPriceAnswer）・matsue/（松江 72）
- areaIndexData.ts に新潟「その他の市」長岡・大阪「その他の市」に堺・岡山「その他の市」倉敷・島根県（松江＝AREA_INDEX に島根県を新設）・福岡「その他の市」久留米 → gen-area-map.py（entries 284・dirs 248）
- 事実は 11/30 公式のみ: 3社料金（本舗 aircon/wall・kitchen・bathroom・toilet・fan、ダスキン sm000010/70/80/90/100/180、革命 /price/）全一致。ダスキン ハウスワイドは新潟・福岡・岡山・島根 B／大阪 A（sm000180 の地域区分）。掲載53店の公式店舗ページ 52 が 200、honpo-21253 堺鉄砲町店のみ 404＋公式の堺区一覧（27141）に無し → 高崎片岡店と同じ扱い（冒頭の店名から外し照合表に明記・掲載から外す/301 は朝ルーチンの判断待ち）
- 公式一覧との照合: 長岡 本舗15202 6店（長岡押切店 21533 は当サイト未掲載）・ダスキン2 一致、久留米 本舗40203 4・ダスキン2 一致、倉敷 本舗33202 4・ダスキン3 一致、松江 本舗32201 3・ダスキン3 一致、堺 本舗 27141〜27147 計12（美原区0）・ダスキン sakai_sakai/naka/nishi/kita/mihara 計9 一致（東区・南区は公式ページなし＝404）。革命6店は公式店舗ページの住所で確認
- sitemap: 新規5（2026-11-30）・niigata/fukuoka/okayama-ken/osaka/shimane の lastmod 2026-11-30。out: 3,945 HTML・precheck 全項目OK・heading-lint 要確認1（既存 provider の誤検知）・新規5頁 copy-audit NG 語 0

### 2026-11-30 深夜04時 kwexp（競合 osouji.support・エリア語の3回目）: ページの無かった5市の市ページ（1デプロイ）
- 新設（CityAreaPage.tsx の同じ型・全て house）: /areas/tsukuba/（ハウスクリーニング つくば 72）・soka/（草加 72）・sasebo/（佐世保 72）・shimonoseki/（下関 72）・mito/（水戸 72）
- areaIndexData.ts に茨城県（水戸・つくば＝新設）・埼玉「その他の市」に草加・山口県（下関＝新設）・長崎県（佐世保＝新設） → gen-area-map.py（entries 289・dirs 253）。水戸は茨城県ページに県庁所在市の CAPITAL_STORES がなく未回答だったため作成
- 事実は 11/30 公式のみ: 3社料金（本舗 house-cleaning/aircon/wall・kitchen/fan・kitchen/kitchen・water/bathroom・water/toilet、ダスキン sm000010/70/80/90/100、革命 /price/）全一致。ダスキン ハウスワイド＝茨城・埼玉 A／長崎・山口 B（sm000180）。掲載43店の公式店舗ページ 41 が 200
- 公式404（冒頭の店名から外し照合表に明記・掲載から外す/301 は朝ルーチンの判断待ち）: honpo-21131 つくば谷田部インター店（新規・公式つくば市一覧 8220 に無し）・honpo-20612 新下関店（11/26 既出・公式下関市一覧 35201 に無し）
- 公式一覧との照合: つくば 本舗8220 4一致・ダスキン3（データム学園店 1300318 は当サイト未掲載）、草加 本舗11221 7（草加新栄店 21531 は未掲載）・ダスキン1 一致、佐世保 本舗42202 2一致＋佐世保駅前店 21468 は一覧に無いが公式店舗ページ 200・活動拠点 佐世保市栄町（照合表に明記して掲載）・ダスキン1 一致、下関 本舗35201 3・ダスキン3 一致、水戸 本舗8201 3・ダスキン8 一致。革命7店は公式店舗ページの住所で確認
- sitemap: 新規5（2026-11-30）・ibaraki/saitama/nagasaki/yamaguchi の lastmod 2026-11-30。out: 3,950 HTML・precheck 全項目OK・heading-lint 要確認1（既存 provider の誤検知）。029cde11 → 本番5頁 04:14 200・h1・sitemap.xml 確認・trust-audit --dry 新規5 指摘0

### 2026-11-30 20:00 kwexp（競合 osouji.support・エリア語の4回目）: ページの無かった5市の市ページ（1デプロイ）
- 新設（CityAreaPage.tsx の同じ型・全て house）: /areas/akashi/（ハウスクリーニング 明石 72）・yokkaichi/（四日市 72）・toyohashi/（豊橋 72）・hiratsuka/（平塚 56）・koriyama/（郡山 56）
- areaIndexData.ts に兵庫「その他の市」明石・三重県（四日市＝新設）・愛知「その他の市」（豊橋＝新設）・神奈川「その他の市」平塚・福島県（郡山＝新設） → gen-area-map.py（entries 294・dirs 258）。県ページ hyogo/mie/aichi/kanagawa/fukushima からの被リンクを out で確認
- 事実は 11/30 20時台の公式のみ: 3社料金（本舗 aircon/wall・kitchen/fan・kitchen/kitchen・water/bathroom・water/toilet、ダスキン sm000010/70/80/90/100、革命 /price/）全一致。ダスキン ハウスワイド＝兵庫・三重・愛知 A／神奈川 S／福島 B（sm000180）
- 公式一覧との照合（全て一致・当サイト未掲載の店なし）: 明石 本舗28203 4・ダスキン2、四日市 本舗24202 5・ダスキン3、豊橋 本舗23201 3・ダスキン3、平塚 本舗14203 5・ダスキン2、郡山 本舗7203 5・ダスキン7。革命9店は公式店舗ページの住所で確認（「神戸西区店」は住所が明石市東野町＝照合表に明記）
- 公式404（冒頭の店名から外し照合表に明記・掲載から外す/301 は朝ルーチンの判断待ち）: honpo-17147 郡山インター店（新規・公式の郡山市一覧 7203 に無し）
- skip: 福山＝/areas/hiroshima-ken/ の冒頭で福山市9店と料金を答え済み（前橋・宇都宮と同じ扱い）／府中＝東京都府中市か広島県府中市か判断が要る（要確認）
- sitemap: 新規5（2026-11-30）・hyogo/mie/aichi/kanagawa/fukushima の lastmod 2026-11-30（3,940 URL）。out: 3,952 HTML・precheck 全項目OK・heading-lint 要確認1（既存 provider の誤検知）。5474b407 → 本番5頁 20:10 200・h1・sitemap.xml 確認・trust-audit --dry 新規5 指摘0・copy-audit NG 0

### 2026-12-01 深夜02時 kwexp（競合 osouji.support・エリア語の5回目）: ページの無かった5市の市ページ（1デプロイ）
- 新設（CityAreaPage.tsx の同じ型・全て house）: /areas/iwaki/（ハウスクリーニング いわき 56）・okazaki/（岡崎 56）・hachinohe/（八戸 40）・neyagawa/（寝屋川 40）・kakogawa/（加古川 40）。生成は /tmp の使い捨てスクリプト（providers.json の住所で市内の店を抽出）
- areaIndexData.ts に福島県 いわき・愛知「その他の市」岡崎・青森県（八戸＝新設）・大阪「その他の市」寝屋川・兵庫「その他の市」加古川 → gen-area-map.py（entries 299・dirs 263）
- 事実は 12/1 02時台の公式のみ: 3社料金（本舗 aircon/wall・kitchen/fan・kitchen/kitchen・water/bathroom・water/toilet、ダスキン sm000010/70/80/90/100、革命 /price/）全一致。ダスキン ハウスワイド＝福島・青森 B／愛知・大阪・兵庫 A（sm000180）
- 公式一覧との照合（全て一致・当サイト未掲載の店なし・公式404 0）: いわき 本舗7204 6・ダスキン2、岡崎 本舗23202 5・ダスキン4、八戸 本舗2203 3・ダスキン3、寝屋川 本舗27215 2・ダスキン1（革命の市内店なし＝照合表に革命行なし）、加古川 本舗28210 4・ダスキン1。掲載40店の公式店舗ページ 40 が 200・革命9店は公式店舗ページの住所で確認
- sitemap: 新規5（2026-12-01）・areas/fukushima/aichi/aomori/osaka/hyogo の lastmod 2026-12-01（3,945 URL）。out: 3,957 HTML・precheck 全項目OK。b7b8b1ff → 本番5頁 02:13 200・h1・sitemap.xml 確認・trust-audit --dry 指摘0・新規5頁 NG 語 0

### 2026-12-01 深夜04時 kwexp（競合 osouji.support・エリア語の6回目）: ページの無かった4市の市ページ（1デプロイ）
- 新設（CityAreaPage.tsx の同じ型・全て house）: /areas/chofu/（ハウスクリーニング 調布 32＝東京都調布市）・ibaraki-shi/（茨木 24＝大阪府茨木市。/areas/ibaraki/ は茨城県のため slug を ibaraki-shi に）・kure/（呉 16）・kasugai/（春日井 16）。生成は /tmp の使い捨てスクリプト（02時の回の gen.py を流用）
- areaIndexData.ts に東京都「市部」調布・大阪「その他の市」茨木・広島県「その他の市」（呉＝新設）・愛知「その他の市」春日井 → gen-area-map.py（entries 303・dirs 267）。/areas/・tokyo/osaka/aichi/hiroshima-ken からの被リンクを out で確認
- 事実は 12/1 04時台の公式のみ: 3社料金（本舗 aircon/wall・kitchen/fan・kitchen/kitchen・water/bathroom・water/toilet、ダスキン sm000010/70/80/90/100、革命 /price/）全一致。ダスキン ハウスワイド＝東京 S／大阪・愛知 A／広島 B（sm000180）
- 公式一覧との照合（掲載29店の公式店舗ページ 29 が 200・公式404 0）: 調布 本舗13208 4・ダスキン3 一致・革命 調布多摩川店（公式東京都一覧の調布市1店と一致）、茨木 本舗27211 4・ダスキン6 一致・革命 茨木彩都店は掲載／公式大阪府一覧の茨木駅前店（/ibaraki_ekimae/・西駅前町）は当サイト未掲載＝照合表に明記、呉 本舗34202 2 一致・ダスキンは /store/hiroshima/kure/ 404＝公式広島県一覧に呉市なし・革命の広島県一覧にも呉市なし（冒頭に明記）、春日井 本舗23206 5・ダスキン5 一致（革命の愛知県一覧に春日井市なし）
- 朝に確認（任意）: 革命 茨木駅前店を providers.json に追加するか
- sitemap: 新規4（2026-12-01）・areas/tokyo/hiroshima-ken の lastmod 2026-12-01（3,949 URL）。out: 3,958頁・precheck 全項目OK。918cb577 → 本番4頁 04:12 200・h1・sitemap.xml 確認・trust-audit --dry 通知0・新規4頁 NG 語 0。queue 空欄 0

### 2026-11-19 20:00 kwexp（競合 ouchipro.com・作成初日）: 「自分で掃除する」段階のガイド5本（1デプロイ）
- 新設: /guide-detail/aircon-self-cleaning/（エアコン掃除 自分で 59,200）・aircon-water-leak/（エアコン 水漏れ 48,400）・aircon-smell/（エアコン 臭い 17,760）・washer-drain-cleaning/（洗濯機 排水口 掃除 17,760）・washer-lifespan/（洗濯機 寿命 14,480）。共通部品 app/components/DiyGuideArticle.tsx＋データ app/data/diyGuides.ts（Breadcrumb・WebPage・FAQPage）
- 事実は公式のみ（11/19 確認）: 日立 kadenfan FAQ・ダイキン CLUB DAIKIN/大切なお知らせ（FNシリーズ水漏れ無償修理 2025-11-28）・シャープ コールセンターからのアドバイス・NITE 2020-06-25（内部洗浄の火災20件）・内閣府 消費動向調査 2026年3月（洗濯機 10.1年・時系列22回を当サイトで抜粋）・東芝/シャープ 部品保有期間6年・SANEI 排水トラップ取説。各ページに「業者に依頼する目安」と業者公式料金（本舗 エアコン14,300/完全分解+8,800・洗濯機 縦12,100/ドラム18,700/洗濯パン+2,200、ダスキン エアコン15,400/26,400・洗濯機15,400/22,000、革命 9,980/18,700）
- ★本舗の洗濯機は「製造から6年以上経過」はサービスを断る/保証できない場合あり（部品保有6年と連動）。METI の長期使用製品安全表示制度ページは 403 のため不使用
- 導線: /guide/ テーマ別ガイド・/sitemap/（HTML）・記事間の関連リンク。sitemap 3,869→3,874（lastmod 2026-11-19 ＋ guide/・sitemap/）
- out: 3,883頁・precheck 全項目OK・heading-lint 要確認1（既存 provider の誤検知）・trust-audit --dry 指摘0。79d5ee18（CF success）→ 本番5頁 200・h1 確認
- 次回注意: queue 次行「エアコンフィルター 掃除」は aircon-self-cleaning とフィルター手順が重なる→重複確認してから

### 2026-11-20 深夜02時 kwexp（競合 ouchipro.com）: エアコンのガイド5本（1デプロイ）
- 新設: /guide-detail/aircon-lifespan/（エアコン 寿命 11,840）・aircon-not-cooling/（エアコン 冷えない 9,680）・aircon-fan-cleaning/（エアコン ファン 掃除 9,680）・aircon-cleaning-spray/（エアコン掃除スプレー 9,680）・outdoor-unit-cleaning/（室外機 掃除 9,680）。11/19 の DiyGuideArticle＋diyGuides.ts に追加（D2=2026-11-20・SRC_AC_PRICES・OUTDOOR_PRICES 新設）
- 事実は公式のみ（11/20 確認）: 内閣府 消費動向調査 2026年3月（ルームエアコン 13.4年・故障66.6%・11品目で最長・時系列22回を抜粋）・東芝/シャープ 部品保有 エアコン10年・ダイキン購入相談窓口（寿命10年程度＝2020年同社調べ・保証 本体1年/冷媒系統5年・故障サイン）・日立 FAQ post-19/166/120/41/63・ダイキン CLUB DAIKIN aircon_care・シャープ care_a3・NITE 2020-06-25（事故263件・火災244件・内部洗浄の火災20件）
- 業者の公式料金 11/20 再確認（11/19 値と一致）＋室外機オプション: 本舗 5,500（壁掛けと併用・天吊り/屋根置き不可）・ダスキン 6,600（業務用不可）・革命 3,300／大型 9,900。★受付年数: 本舗=製造9年以上は断る/保証できない場合あり・革命=10年以上保証外/20年以上作業不可・ダスキン=長期間経過は断る場合あり（年数記載なし）
- skip: 「エアコンフィルター 掃除」＝aircon-self-cleaning と重複（手順・頻度・FAQ 掲載済み）
- 導線: /guide/・/sitemap/（HTML）・既存 aircon 3本の関連ガイド。sitemap 3,874→3,879（lastmod 2026-11-20 ＝新規5＋aircon 3本・guide・sitemap）
- out: 3,888頁・precheck 全項目OK・heading-lint 要確認1（既存 provider の誤検知）・trust-audit --dry 新規5 指摘0（既存 /review/kireiyu/ C3 1件＝否定文の誤検知）。2e4f6916 → 本番5頁 200・h1 確認

### 2026-11-20 深夜04時 kwexp（競合 ouchipro.com）: キッチン・エアコン・トイレ・壁紙・浴室のガイド5本（1デプロイ）
- 新設: /guide-detail/gas-stove-cleaning/（ガスコンロ 掃除 9,680）・daikin-aircon-cleaning/（ダイキン エアコン 掃除 7,920）・toilet-citric-acid/（トイレ掃除 クエン酸 7,920）・wallpaper-stain-removal/（壁紙 汚れ落とし 6,480）・bath-floor-black-stains/（お風呂 床 黒ずみ 6,480）。diyGuides.ts に追加（SRC2・KITCHEN/TOILET/BATH/WALLPAPER/DAIKIN_PRICES 新設）
- 事実は公式のみ（11/20 確認）: リンナイ RRB71W15GV系・パロマ PD-N34WV 取扱説明書（煮洗い約30分・使えない洗剤/道具・年1回点検）、ダイキン CLUB DAIKIN 2記事＋製品ページ（2025 A/D・E・R：水内部クリーン月1回・電気代52〜63円/加湿水109円・ダストボックス「1年に1度」vs CLUB DAIKIN「約3〜10年」を併記）＋2015/2025 お知らせ、LIXIL Q&A 洗剤可否表（酸性＝便器/タンク外○・タンク内×・便座×）・湿布法・尿石、TOTO トイレ資料・浴室「床のお手入れ」「汚れの基礎知識」、LIXIL 浴室床 日常/定期、国民生活センター 2026-03-18（塩素系＋酸性で16ppm超・クエン酸併用の事例）、東京都保健医療局、サンゲツ・リリカラ（素材別）
- 業者公式料金 11/20: 本舗 キッチン19,800・トイレ9,900（便器追加5,500）・浴室19,800（コーティング9,900）・壁紙クリーニング11,000（20㎡以下）・壁紙染色22,000・エアコンお掃除機能付き24,200/22,000、★本舗の完全分解洗浄は東芝・ダイキン製のみ対応店舗限定で＋12,100（他＋8,800）。ダスキン キッチン20,680（グリル+2,530）・トイレ10,340（ロータンク+4,400）・浴室22,000（カビ防止コート+5,060）。革命 キッチン17,930・トイレ8,250（タンク内+3,850）・浴室17,930
- skip: 「五徳 掃除」＝gas-stove-cleaning と重複（五徳の手入れ・煮洗い・FAQ を統合）。既存 /guide-detail/kitchen-oil/・bathroom-mold/ は業者選び/業者のカビ記載の頁＝DIY 手順の今回とは意図が別
- 導線: /guide/・/sitemap/（HTML）・相互リンク（daikin→aircon 2本、toilet⇔bath-floor）。sitemap 3,879→3,884
- out: 3,893頁・precheck 全項目OK・heading-lint 要確認1（既存 provider の誤検知）・trust-audit --dry 新規5 指摘0。1e4f1198 → 本番5頁 200・h1・/guide/・sitemap.xml 確認
- 次回注意: queue 次行「浴槽 掃除」は bath-floor-black-stains・既存 bathroom-mold と近い→重複確認してから

### 2026-11-20 20:00 kwexp（競合 ouchipro.com）: 浴室・洗濯機・キッチン・エアコン暖房のガイド5本（1デプロイ）
- 新設: /guide-detail/bathtub-cleaning/（浴槽 掃除 6,480）・oxiclean-bathroom/（オキシクリーン お風呂 6,480）・washer-tub-cleaning/（洗濯機 槽洗浄 6,480）・sink-water-stains/（シンク 水垢 5,280）・aircon-heating-not-warm/（エアコン 暖房 効かない 5,280）。diyGuides.ts に追加（SRC3・BATHTUB_PRICES・BATH_CTA 新設）
- 重複確認: 「浴槽 掃除」は bath-floor-black-stains（床）・bathroom-mold（33行の業者向け）と部位・意図が別＝浴槽内側・追いだき循環口/配管・エプロン内部の頻度表で作成。own-pages/GSC 90日に浴槽・槽洗浄・シンク・暖房・オキシの重複なし
- 事実は公式のみ（11/20 確認）: LIXIL 浴槽 日常/定期・追いだき循環口・浴槽下・Q&A（追いだき配管 月1回・エプロン外し/スパージュ不可）、TOTO 浴室まるごと/Help（金属石けん・もらいさび・銅石けん）、日立エコキュート a19（循環洗浄 半年1回・推奨ジャバ1つ穴用・硫黄/酸/アルカリ不可）、オキシクリーン日本公式（グラフィコ・お風呂場/オキシ漬け/商品の注意/洗濯槽＝4Lに約28g・弱アルカリ性・追いだき配管の掲載なし）、日立 洗濯機 a67/a205/a45（1〜2か月/3〜4か月・酸素系/台所用漂白剤は不可・表示なしは500/200mL）、パナソニック公式通販（月1回 塩素系・酸素系/高発泡は勧めない・重曹/クエン酸は不適）、LIXIL シンク Q&A 2件（クエン酸水 200ml＋小さじ1・30分パック・材質別の可否表）＋パナソニック k23 PDF、日立 post-20・三菱電機 冬のFAQ PDF（予熱約3分・霜取り最大10分/30〜90分に1回）・パナソニック暖房ページ
- ★独自の突き合わせ: 槽洗浄は日立/パナソニック＝酸素系不可 vs オキシ公式＝洗い方を掲載 を1表に。オキシ（弱アルカリ性）は日立エコキュートの「アルカリを含む洗浄剤は使用しない」に当たる。暖房の霜取り時間は日立5〜22分・三菱最大10分を比較
- 業者公式料金 11/20: 本舗 エプロン内部洗浄+3,300・追い焚き配管 22,000、ダスキン エプロン内部（浴室セット）+5,060・追いだき配管+6,600、革命 エプロン内部+3,080・追い焚き配管 18,700（単品）。既存の浴室・キッチン・洗濯機・エアコン料金も再照合し一致
- 導線: /guide/・/sitemap/（HTML）・既存 related（bath-floor→bathtub、washer-drain→washer-tub、aircon-not-cooling→heating、gas-stove→sink）。sitemap 3,879→3,884（lastmod 2026-11-20）
- out: 3,893頁・precheck 全項目OK・heading-lint 要確認1（既存 provider の誤検知）。1回目のビルドは Google Fonts 取得失敗（Turbopack module not found）→ 再ビルドで成功。f791c7bb（CF 20:16 反映）→ 本番5頁 200・h1・/guide/・sitemap.xml 確認・trust-audit --dry 新規5 指摘0（既存 /review/kireiyu/ C3 1件＝否定文の誤検知）

### 2026-11-21 深夜02時 kwexp（競合 ouchipro.com）: エアコン・トイレ・浴室・キッチンのガイド5本（1デプロイ）
- 新設: /guide-detail/aircon-internal-clean/（エアコン 内部クリーン 5,280）・toilet-fan-cleaning/（トイレ 換気扇 掃除 5,280）・toilet-floor-cleaning/（トイレ 床 掃除 5,280）・bath-fan-cleaning/（お風呂 換気扇 掃除 5,280）・fish-grill-cleaning/（魚焼きグリル 掃除 4,320）。diyGuides.ts に追加（D3・SRC4・TOILET_FAN/TOILET_FLOOR/BATH_FAN_PRICES 新設。グリルは KITCHEN_PRICES を流用）
- 事実は公式のみ（11/21 確認）: 内部クリーン＝三菱 CME・パナソニック用語集/取説 CS-K222D・富士通ゼネラル取説 AS-ZN253N・日立 a34/post-159・東芝 Nシリーズ/FAQ 704・シャープ取説 AY-L22S・ダイキン FAQ 2504/2995/2930 を7社比較（時間・電気代・既存カビ不可・入切）。換気扇＝パナソニック天井埋込形取説（1か月/3か月・標準使用期間15年）・三菱 パイプ用/ダクト用/バス乾/取り替え目安・TOTO 三乾王・LIXIL Q&A/SQUARE 179・マックス FAQ。床＝TOTO・LIXIL 日常/定期・パナソニック基礎知識・東リ FAQ 11・サンゲツ。グリル＝リンナイ 安全のお知らせ/FAQ 449/499・ノーリツ・パロマ・パナソニック IH・NITE Vol.489（2025-11-25）・東京消防庁
- ★東芝は内部乾燥の時間・電気代・既存カビの記載が公式で取れず「記載なし」と明記。TOTO の「中性以外の洗剤は材質に影響」は検索要約のみ＝不使用
- 業者公式料金 11/21: 本舗 トイレ換気扇+3,300・床ワックス+1,100・浴室乾燥機+7,700（★製造9年以上は断る/保証できない場合あり）、ダスキン トイレ床1m²追加+2,530・浴室暖房乾燥機（換気扇）内部 +5,830（ファン外せない）/+10,120（外せる）/単独11,000、革命 通常換気扇+3,850・浴室乾燥機11,000。基本料金の換気扇はカバー/表面まで（3社とも）
- skip: 「洗濯機 臭い」＝washer-tub-cleaning・washer-drain-cleaning と重複、「エアコン 分解洗浄」＝aircon-fan-cleaning と重複
- 導線: /guide/・/sitemap/（HTML）・既存 related（toilet-citric-acid→床/換気扇、gas-stove→グリル、bathtub→浴室換気扇、aircon-smell→内部クリーン）。sitemap.xml 新規5＋lastmod 2026-11-21（既存4本・guide・sitemap）
- out: 3,901 HTML・precheck 全項目OK・heading-lint 要確認1（既存 provider の誤検知）・新規5頁 copy-audit NG 0。354d47f8 → 本番5頁 200・h1・/guide/・sitemap.xml 確認・trust-audit --dry 通知0

### 2026-11-21 深夜04時 kwexp（競合 ouchipro.com）: キッチン・トイレ・エアコンのガイド5本（1デプロイ）
- 新設: /guide-detail/range-hood-filter-cleaning/（換気扇フィルター 掃除 4,320）・toilet-cleaning-basics/（トイレ掃除 やり方 3,520）・aircon-noise/（エアコン 異音 2,880）・kitchen-drain-cleaning/（キッチン 排水口 掃除 2,880）・ih-cooktop-cleaning/（IHコンロ 掃除 2,320）。diyGuides.ts に追加（SRC5・RANGE_HOOD_PRICES/KITCHEN_DRAIN_PRICES・RANGE_HOOD_CTA/KITCHEN_CTA 新設。トイレは TOILET_PRICES、IH は KITCHEN_PRICES、異音は AIRCON_PRICES を流用）
- 事実は公式のみ（11/21 確認）: レンジフード＝三菱 detail_09（フィルター月1以上・羽根半年1以上）・LIXIL kitchen_08 daily/regular（月1・約40℃・アルカリ性不可）・パナソニック care/kitchen/05（3か月/半年・35〜40℃ 20〜30分・換気扇用弱アルカリ性の湿布・市販フィルターカバー不可）。トイレ＝TOTO 07.htm・washlet_soji（ふだん/月1/半年/年1〜2）・パナソニック basic。異音＝日立 post-65/post-70/a08/a07・ダイキン knowledge3009/3010。排水口＝パナソニック care/kitchen/03（熱湯不可・塩素系ヌメリ取り注意）・LIXIL kitchen_02_regular（タイプ別・塩素系パイプ洗浄剤）。IH＝パナソニック care/kitchen/06（アルミホイル）・三菱 くらトク detail_665（ラップ・研磨剤30%以下・重曹不推奨）
- ★メーカー間で分かれる点を本文に併記: アルカリ性洗剤（LIXIL不可 vs パナ 弱アルカリの湿布）・塩素系（パナ ヌメリ取り注意 vs LIXIL パイプ洗浄剤）・IHの焦げ（パナ アルミホイル vs 三菱 ラップ）。日立IH取説PDFは10MB超で取得できず不使用
- 業者公式料金 11/21: 本舗 レンジフード19,800（★製造9年以上は断る/保証できない場合あり・屋外フード/ダクト対象外）・お掃除機能付き+6,600、ダスキン レンジフード22,000（幅15cm追加+2,530）・キッチン排水管+1,980、革命 レンジフード17,930／フード無し9,900。本舗キッチンは「排水トラップを外し排水口の中を掃除」
- skip: 「洗濯機 オキシクリーン」＝washer-tub-cleaning、「エアコン 酸っぱい臭い」＝aircon-smell、「エアコン ドレンパン」＝aircon-water-leak・aircon-fan-cleaning、「エアコン 熱交換器」「エアコン フィン 掃除」＝aircon-self-cleaning・aircon-cleaning-spray と重複
- 導線: /guide/・/sitemap/（HTML）・既存 related（gas-stove→レンジフード/IH、sink-water-stains→排水口、toilet-citric-acid→トイレ基本、aircon-self-cleaning→異音）。sitemap.xml 新規5＋lastmod 2026-11-21（既存4本）
- out: 3,906 HTML・precheck 全項目OK。1回目のビルドは Google Fonts 取得失敗→再ビルドで成功。22f4e2cf → 本番5頁 200・h1・/guide/・sitemap.xml 確認・trust-audit --dry 通知0

### 2026-11-21 20:00 kwexp（競合 ouchipro.com）: 壁紙・床・換気扇・浴室のガイド5本（1デプロイ）
- 新設: /guide-detail/wallpaper-mold/（壁紙 カビ 2,320）・flooring-mold/（フローリング カビ 2,320）・ventilation-fan-noise/（換気扇 異音 2,320）・bath-mirror-water-stains/（お風呂 鏡 水垢 2,320）・bath-pink-mold/（お風呂 赤カビ 1,920）。diyGuides.ts に追加（SRC6・WALL_MOLD/FLOOR/MIRROR_PRICES・FLOOR_CTA 新設。異音は RANGE_HOOD_PRICES、赤カビは BATH_PRICES を流用）
- 事実は公式のみ（11/21 確認）: 壁紙＝サンゲツ技術資料PDF（表面のカビは消毒用アルコール・漂白剤/有機溶剤/研磨剤不可・内部に達したら専門業者）・花王Q&A 16331（強力カビハイターは壁に使えない）・リリカラ・東京都 指針（家具と壁5cm以上・カビ 20〜35℃/湿度70%以上）・国交省 原状回復リーフレット（結露を放置して拡大したカビ＝賃借人負担の例）。床＝永大 マニュアルPDF・朝日ウッドテック PDF（スチームでカビ等のおそれ）・大建 FAQ 3189/222/332/3849。異音＝パナ FAQ 81877/62437/81831・三菱 FAQ 6692/9125/10714・長年使用の点検・窓用換気扇取説（標準使用期間15年）・LIXIL Q&A・富士工業 AGG 取説。鏡＝TOTO Help/洗剤/鏡2種・LIXIL 鏡/Q&A/ストア・パナ 05・コラム・花王 28678。赤カビ＝LIXIL 完全マニュアル/tips02/Q&A・ライオン 2024 リリース・パナ お手入れ読本・花王・TOTO
- ★メーカー間で分かれる点を併記: 床のアルコール（大建 FAQ 222 可 vs 3189 不可）・鏡のクエン酸（パナ 1時間 vs LIXILストア 3分・30分以上不可 vs TOTO 酸性不可）・メラミンスポンジ（パナ内で可/コーティング鏡は不可）
- 業者公式料金 11/21: 本舗 フローリング洗浄ワックス13,200（10帖）/ハクリ＆ワックス46,200・鏡の水アカ除去＆コーティング+3,300/曇り止めフィルム+5,500（強固な水アカはオプション）、ダスキン フロア 10m² 11,425〜（S/A）・10,081〜（B）・鏡曇り止めフィルム+3,630、革命 床 330/605/1,100円/㎡・剥離1,100/㎡・壁紙補修15,400/20,680・鏡水垢防止コーティング+7,700。★壁紙・床の業者メニューはいずれもカビ除去を明記していない→本文に明記
- skip: 「エアコン 結露」＝aircon-water-leak、「換気扇 掃除 自分で」＝range-hood-filter-cleaning・toilet/bath-fan、「洗濯機 カビ取り」＝washer-tub-cleaning と重複。「ディスポーザー 掃除」＝大手3社とも公式にメニューなし（導線が作れない）
- 導線: /guide/・/sitemap/（HTML）・既存 related（wallpaper-stain-removal→壁紙カビ、range-hood-filter→異音、bath-floor-black-stains→赤カビ/鏡）。sitemap.xml 新規5＋lastmod 2026-11-21（既存2本）
- out: 3,911 HTML・precheck 1回目 description 160字超2件→短縮して全項目OK・heading-lint 要確認1（既存 provider の誤検知）。c773deaf → 本番5頁 200・h1・/guide/・sitemap.xml 確認・trust-audit --dry 通知0

### 2026-11-22 深夜02時 kwexp（競合 ouchipro.com）: 賃貸エアコン・ベランダ・浴室（椅子・壁・排水口）のガイド5本（1デプロイ）
- 新設: /guide-detail/rental-aircon-cleaning/（賃貸 エアコンクリーニング 1,520）・balcony-cleaning-detergent/（ベランダ掃除 洗剤 1,520）・bath-chair-cleaning/（お風呂 椅子 掃除 1,280）・bath-wall-cleaning/（お風呂 壁 掃除 1,280）・bath-drain-cleaning/（お風呂 排水口 掃除 1,280）。diyGuides.ts に追加（D4・SRC7・BALCONY_PRICES/BALCONY_CTA 新設。賃貸は AIRCON_PRICES、浴室3本は BATH_PRICES を流用）
- 事実は公式のみ（11/22 確認）: 賃貸＝国交省 原状回復ガイドライン再改訂版 第1章 PDF（エアコン内部洗浄＝喫煙等の臭いがなければ賃貸人負担が妥当・ビス穴は通常損耗・水漏れ放置は賃借人・耐用年数6年・クリーニングは経過年数を考慮しない・特約3要件）。費用負担は断定せず契約書・管理会社確認を前提に。ベランダ＝LIXIL ベランダ手すり MAF-658F／バルコニー M70407B（中性洗剤のみ・酸/アルカリ/塩素系・有機溶剤・金属ブラシ不可・年1〜2回）・トヨタホーム オーナー向け PDF 2本（防水シートの手順・排水口・火気厳禁）。椅子＝花王 おそうじガイド2頁＋Q&A 28131（逆さにして洗う・風呂椅子の内側・5分/15〜30分・ゴム製品は漬け込み不可）。壁＝LIXIL bathroom_08 daily/regular・07 regular、TOTO wallfloor（週1・樹脂ブラシ・FRP）・help-time、花王（目より高い位置に直接スプレーしない・天井は洗剤を控える＝LIXIL 月1 中性洗剤と分かれる点を併記）。排水口＝LIXIL bathroom_09 daily/regular・10 daily、TOTO floordrain/floordrainsmell
- 業者公式料金 11/22: 本舗 ベランダ・外回り高圧洗浄 11,000（10㎡まで）・+1,100/㎡・エフロ除去+3,300、革命 ベランダ・バルコニー 7,700/15,400/23,100（10㎡未満/20㎡未満/30㎡未満）。ダスキンはベランダの料金を公式で確認できず＝2社のみ掲載。浴室は ダスキン「排水口を分解」・本舗「排水口まわり」を本文に
- skip: 「洗濯機 掃除 重曹」＝washer-tub-cleaning、「ステンレス 水垢」＝sink-water-stains と重複。「エアコン ゴキブリ」＝メーカー公式で侵入経路と内部清掃の関係を確認できず。「水回りコーティング」「お風呂 鏡 曇り止め」「エアコン 喉が痛い」「エアコンクリーニング 必要ない」「エアコン 咳」は queue に理由（朝に確認含む）
- 導線: /guide/・/sitemap/（HTML）・既存 related（kitchen-drain→浴室排水口、bath-pink-mold→壁/椅子、outdoor-unit→ベランダ、aircon-smell→賃貸）。sitemap.xml 新規5＋lastmod 2026-11-22（既存4本・guide・sitemap）
- out: 3,916 HTML・precheck 全項目OK・heading-lint 要確認1（既存 provider の誤検知）。a56f9962 → 本番5頁 200・h1・/guide/・sitemap.xml 確認・trust-audit --dry 通知0
- 次回注意: queue 次行「お風呂 白い汚れ」は bath-floor-black-stains・bathtub-cleaning・bath-mirror-water-stains の金属石けん・水あかと重なる→重複確認してから

### 2026-11-22 深夜04時 kwexp（競合 ouchipro.com）: ユニットバス・窓と網戸・洗濯機の自動投入・天井埋込エアコン・キッチンタイルのガイド5本（1デプロイ）
- 新設: /guide-detail/unit-bath-cleaning/（ユニットバス 掃除 1,280）・window-screen-cleaning/（窓 網戸 掃除 576）・washer-auto-dosing-cleaning/（洗濯機 自動投入 掃除 384）・ceiling-aircon-cleaning/（天井埋め込みエアコン 掃除 384）・kitchen-tile-cleaning/（キッチンタイル 掃除 384）。diyGuides.ts に追加（SRC8・WINDOW_PRICES/WINDOW_CTA・CEIL_AC_PRICES・HONPO_AC_CEIL・DUSKIN_WINDOW 新設。ユニットバスは BATHTUB_PRICES、自動投入は WASHER_PRICES、タイルは KITCHEN_PRICES を流用）
- 事実は公式のみ（11/22 確認）: ユニットバス＝TOTO 浴室まるごと（入浴後の軽い掃除・15〜30分）・床 12.htm（週1・樹脂ブラシ・コーキング注意）・壁天井 16.htm（天井にアルカリ性洗剤・カビ取り剤不可）、LIXIL bathroom_tips01/02（汚れの種類・クレンザー4〜5回）。窓＝LIXIL window_shutter_04（網戸は室内側を下に）・05（ガラス 数ヶ月に1回以上）・01（アルミ 年1〜2回・酸/アルカリ/塩素・金たわし不可）・MAN-201A（固定式網戸 漂白剤不可）。自動投入＝日立 a255（ドラム式・2〜3か月・約40℃・4分/9時間）。天井埋込＝ダイキン customercenter article 18（業務用天井カセット形の手順・スプレー不可・内部はプロ）・housing FAQ cassette（自動掃除・昇降パネル）。タイル＝LIXIL tile_04
- 業者公式料金 11/22: ダスキン 網戸 腰高 1,122〜/990〜・掃き出し 1,496〜/1,320〜、ガラス・サッシ 掃き出し 2,992〜/2,640〜（S・A／B）。革命 窓ガラス・サッシ 3,850・網戸洗浄+1,100、家庭用天井埋め込み 20,900・天カセ 26,400。本舗 天井埋込1・2方向 27,500（約3時間・お掃除機能+8,800・4方向は相談・製造9年以上は断る/保証不可）。本舗の窓ガラスの料金は取得できず＝窓は2社。自動投入の経路が洗濯機クリーニングの範囲に入るかは各社記載なし＝priceLead に明記
- skip: 「お風呂 白い汚れ」（鏡/床/浴槽ガイドの水あか・金属石けんと重なる・朝に確認）「洗濯機 クエン酸」「ドラム式 洗濯槽 掃除」＝washer-tub-cleaning、「浴槽 エプロン 掃除」「追い焚き配管 掃除」＝bathtub-cleaning、「お風呂 天井 カビ」＝bath-wall-cleaning、「引越し ハウスクリーニング」＝/services-detail/whole-house/ と重複。「エアコン 虫」「雨樋 掃除」「クッションフロア 黒ずみ」「シンク下 臭い」「換気扇 臭い」は公式の出典・料金が取れず（queue に理由）
- 導線: /guide/・/sitemap/（HTML）・既存 related（bathtub→ユニットバス、balcony→窓、washer-tub→自動投入、aircon-self→天井埋込、gas-stove→タイル）。sitemap.xml 新規5＋lastmod 2026-11-22（既存5本・guide・sitemap）
- out: 3,918 HTML・precheck 全項目OK。fadfa6e3 → 本番5頁 200・h1・/guide/・sitemap.xml 確認・trust-audit --dry 通知0
- 次回注意: queue 次行は「キッチンハイター お風呂」「糸くずフィルター 掃除」以降。bath 系・washer-tub-cleaning との重複を確認してから

### 2026-11-20 朝ルーチン: 公式404の5店を掲載から外し 301（11/19 宣言の既定案）＋110番の確認（新規開示なし）＋点検 C3
- 公式再確認（11/20 09:1x 生HTML）: 店舗ページ 5店とも 404（https://www.osoujihonpo.com/shop/detail/21196/・16607/・20773/・18810/、https://www.osoujikakumei.jp/yamaguchi_hofunishi/）。一覧にも無し＝八戸市 /shop/tohoku/aomori/2203/ 3店（18274・19936・21289）・福島県 /shop/tohoku/fukushima/ 20店・広島市東区 /shop/chugoku/hiroshima/34102/ 1店（21404）・富山県 /shop/hokuriku/toyama/ 12店（TOYAMA_HONPO と同じ12店）・革命 /yamaguchi/ 3店（下松中央・周南・黒川）。復活した店なし
- 手順は 99de27e2（宇都宮陽東店）と同じ: providers.json から削除、_redirects でその店を載せていた最も狭いエリアページへ 301（21196→/areas/aomori/・16607→/areas/fukushima/・20773→/areas/hiroshima-higashi/・18810→/areas/toyama/・hofunishi→/areas/yamaguchi/）。providerExtras の3店の「掲載状況」注記を削除、HONPO_HUB_NOTE「全国1,875店舗」→1,871、富山県の要点の富山新庄店の注記を削除（確認日 11/14→11/20）
- 件数: 全 3,524→3,519店・本舗 1,875→1,871・革命 452→451（県別: 青森 本舗18→17・福島 30→29・広島 29→28・富山 13→12・山口 革命4→3）。out 3,896→3,891 HTML・本文が変わったのは78頁（エリア8・brand 2・TOP・ranking 4・近隣枠が入れ替わった provider 等）・sitemap 3,884→3,879 URL・lastmod 78（2026-11-20）。計測リンク href 749→748（削除した革命 防府西の頁の1本分。残る頁ごとの件数は全頁一致）・app/ ソース 49→49。precheck 全項目OK。581340fa
- 判断待ちのまま触っていない: 五所川原（20702）・中川高畑（21315）・玉名岱明（20954）
- 110番: TDnet 11/19 全3頁・11/20（09:00 時点 1頁）に 3989 なし（11/16 一覧で 39890 検出を確認）。公式トップの「東証上場企業運営」は残る → partners.ts 不変
- 点検 11/20: C3 /review/kireiyu/「当サイトが効果を検証したものではありません」＝否定の断り書き（本番 11/20 原文）で誤検知・修正なし

### 2026-11-20 12:00 成長ルーチン: RT提携4社 /review/（onehitter・heart-cleaning・minimaid・meetsmore）の点検＋公式再照合＋作業時間比較への導線（1デプロイ）
- 点検: 4頁とも 11/19 新設時点で「h1 直下の要点表＋料金入りの個別 description」が入っていた（6社と同じ型）＝型の追加は不要。title は作成7日ルールで不変
- 公式の再確認（11/20 生HTML）: ワンヒッター /menu/（10,780・17,380・18,480・19,910・約60/90/120分・5〜7月/12月 +3,300）・yoyaku.onehitter.jp（前日まで無料・カード/QR可）、ハート /parts/air-conditioning.html（1台10,780・2台目9,680・17,380・21,780・埋込16,280/21,780/27,500）・トップ（浴室19,800・キッチン/レンジフード15,180）・FAQ/エアコン頁のキャンセル（3日前20時・2日前30%・前日50%・当日100%）、ミニメイド /service/price/（10,428・13,035・8,712・20,790・交通費990・エアコン12,100）・FAQ（前々日18時）、ミツモア /services/air-conditioner-cleaning（相場 7,500～9,000・12,000～15,000・中央値8,000）→ 料金は全一致。差は ミツモアの相場表の更新日 11/17→11/18・紹介できるプロ 5,037→5,041人 のみ（訂正）
- 追加: reviewPoints「作業時間」をワンヒッター（メニュー頁の各約60〜120分）・ハート（エアコン 1〜3時間・埋込 1.5〜2時間）に追加 → /comparison/time-comparison/ の表に2社の行（＝/review/ への導線）が入る。ハートに公式FAQ「夜でもお掃除可能ですか？→お電話にてご相談下さい」（競合 セレクトラ・駅探が「土日祝・夜間対応」を項目にしている）。4社の quickAnswerCheckedAt を 11月20日に
- 競合（WebSearch 日本の結果あり）: 「ハートクリーニング 口コミ」＝駅探・セレクトラ・みん評、「ミニメイド 口コミ」＝駅探・みん評、「ミツモア エアコンクリーニング 口コミ」＝ミツモア自身の口コミ頁・lifehacker、「ワンヒッター 口コミ」＝該当なし。競合は口コミ評点・クラウドワークス等のアンケートを載せるが partners.ts 冒頭ルールで不使用。料金表・エリア・キャンセル・支払い・他社比較は既に掲載
- 内部リンク: 4社は PartnerCards 経由で既に ranking 5頁・TOP・before-checklist 等から 12〜34頁の被リンクあり（minimaid は r-maid・casy・kajitaku の家事代行頁から）。共通部品は触らず、データ駆動の time-comparison のみ追加
- out: 3,891 HTML・表示が変わったのは5頁のみ（4社＋time-comparison）・precheck 全項目OK・計測リンク href（rentracks r.html／felmat／a8／moshimo 等）782→782・486頁で頁ごと一致・sitemap lastmod 5（2026-11-20）
- 8427d2b3・本番 12:34 ?cb= で5頁とも新内容（要点の確認日 11/20・旧 11/19 0件、ミツモア 11/18更新・5,041人／旧 11/17・5,037 0件、time-comparison にワンヒッター・ハートの行）・sitemap 2026-11-20 が5件

### 2026-11-20 16:00 遅れ挽回ルーチン: 本舗5店（笛吹・宝塚仁川・甲斐・志木本町・霧島）に 11/19 型の brandHub・札幌市の冒頭に大手3社の公式料金（Bエリア）と北野サービスマスターへの導線・title（1デプロイ）
- 候補の git log --since=11/10: honpo-19173・19180・18502・19567 は 11/9 が最後の個別変更（11/20 朝の lastmod は近隣枠の入れ替え＝一括）。honpo-14915 は 11/10 ecf60eb2（10日経過）。sapporo/page.tsx は 11/04 一括が最後（changes.jsonl の 11/08 title は log 補完行で、実際は 05f3530a＝白石東支店のみ）
- 公式の再確認（11/20 生HTML）: 5店の店名・活動拠点・電話・営業時間・定休日は providers.json/既存 extras と全一致（霧島は営業時間の記載なしのまま）。公式の市の一覧: 笛吹市 19211＝19173・21384、甲斐市 19210＝18502、山梨県＝12店、志木市 11228＝19567・19863、宝塚市 28214＝6店、霧島市 46218＝14915（山梨は /shop/koushinetsu/yamanashi/）。本舗5ページ・換気扇キッチンセット 36,300、ダスキン sm000010/70/80/90/100・sm000180（Bエリア＝北海道含む 50,600/75,900/100,100/106,700）、革命 /price/ → brandPrices と全一致
- 本舗5店（「おそうじ本舗」54@6.2・48@8.0・30@7.4・53@5.6・12@6.5、全て c0）: brandHub（role に店名・所在地・電話・営業時間・公式の市の店舗一覧の店数）を付け、下部の hubNote は重複のため削除（11/19 20084/19299 と同じ）。title 不変
- /areas/sapporo/（「ハウスクリーニング 業者」24@27.2・「おすすめ」17@21.7）: OosoujiPriceAnswer（B・北海道・storeCount＝本舗18・ダスキン26・革命6）＋役割の1行（10区の区別ページ・/ranking/・/guide/）＋「ダスキン北野サービスマスター」（清田区北野・011-888-5177・月〜金 8:30〜17:30・土日祝定休＝公式「2026年9月1日時点の情報」・公式に口コミ掲載なし）→ /provider/duskin-1103499/。title「札幌市のハウスクリーニング業者おすすめ比較｜大手3社の料金・50店舗」（店数は providers から算出）・description に3社のエアコン料金
- 変更なし: kakumei-hyogo_ashiyachuo＝役割の行（「このページが飯田橋店の掲載ページです」）と主ページ導線（KAKUMEI_HUB_NOTE）が既にある。slug は公式URLのまま（公式店舗紹介「2022年1月11日より、兵庫県芦屋市から文京区に引っ越して…」11/20 再確認）＝食い違いではない
- 落ちたページ（10/21-11/03 → 11/04-11/17 の表示）: kumagayaeki_minami 12→4・19522 1→3・20147 2→3（南陽店・公式 200・匿名クエリのみ・初出）・20773 公式404で 11/20 朝に 301 済み・21410 3→0・niigata 42→36（c0→1）・brand/duskin 68→105・1654004 2→4・8000658 4→0・8000753 0→3 ＝いずれも数表示の偶然の範囲
- 競合: 「ハウスクリーニング 札幌 おすすめ 料金」＝ミツモア（間取り別相場）・itp・くらしのマーケット → 公式で裏付けられる間取り別はダスキン ハウスワイド Bエリアで掲載。「おそうじ本舗 店舗 笛吹」＝トクバイ（駅からの距離・営業時間）→ 公式の営業時間・市の一覧で掲載済み
- out: 3,891 HTML・本文/メタが変わったのは6頁のみ・precheck 全項目OK・計測リンク href 1,336→1,336（felmat/a8/moshimo/rentracks/afi-b/valuecommerce/accesstrade）・sitemap lastmod 2（sapporo・14915＝2026-11-20。他4店は朝に 11/20 済み）。bb4e4768・本番 16:11 ?cb= で6頁とも新内容（旧 hubNote 0件・sapporo 旧 title 0件）

### 2026-11-21 朝ルーチン: 110番の確認（新規開示なし・partners.ts 不変）＋本舗の店舗照合 次の40店（ずれ1＝宮崎江南店の定休日を公式に訂正・公式404 0）
- 110番: TDnet 11/20 全3頁284件・11/21（土・09:20 時点「開示された情報はありません」）に 3989 なし（11/16 一覧で 39890 2件検出を確認）。JPX 上場廃止銘柄一覧に 3989 なし・監理銘柄一覧に掲載あり（従来どおり）。公式トップ（11/21 生HTML）の「東証上場」表示は残る → partners.ts 不変（上場廃止日 2027/1/29 予定の記載は 11/17 反映のまま）。公式 IR 一覧は JS 読み込みで今日は未確認
- 本舗の店舗照合（11/19 と同じ手順・seed 20261121。hours あり・11/6〜11/19 照合済み162店・コードで参照の店・判断待ちの404 3店を除く候補 1,461店から 40店。公式店舗ページ 11/21 生HTML の店名・活動拠点・営業時間・定休日）: 一致39・ずれ1・公式404 0。照合店: 15146・17753・15672・14267・16446・14839・16327・13108・14945・19253・21421・19958・20917・20621・19583・19922・15772・10345・21005・20867・21134・18513・19350・19403・21270・18918・19337・20837・21055・19668・19596・20700・19120・21409・21175・19765・13184・17495・21341・19590
- 訂正: honpo-18918 宮崎江南店 定休日「不定休」→ 公式「不定休（正月１日２日３日はお休みしております。）」（店名・活動拠点 宮崎市花山手・営業時間 9:00〜18:00 は一致）。表示は provider 1頁・/areas/miyazaki/・/areas/miyazaki-ken/（sitemap lastmod 3＝2026-11-21）。verified_at は据え置き。累計 202店中 ずれ5・公式404 5（照合由来）
- 判断待ちのまま触っていない: 五所川原（20702）・中川高畑（21315）・玉名岱明（20954）＝明日の既定案
- out: 3,906 HTML・本文が変わったのは3頁のみ（スクリプト/ビルドID除外の比較）・precheck 全項目OK・計測リンク href 3,871→3,871（app/ ソース 68→68）

### 2026-11-21 16:00 遅れ挽回ルーチン: 宮城県・滋賀県・群馬県の冒頭に大手3社の公式料金と掲載店・title、革命3店（四街道・木更津・尾張旭）と本舗 中野中央西店に 11/19 型の brandHub（1デプロイ）
- 候補の git log --since=11/11・changes.jsonl: [pref] の miyagi/shiga/gunma は個別変更なし、kakumei 3店は 11/07〜08 が最後、honpo-19652 は個別変更なし、duskin-8000820 は 11/10（title は 10/31）
- 公式の再確認（11/21 生HTML）: 本舗5ページ＋換気扇キッチンセット 36,300・ドラム式 /washer/front/ 18,700（完全分解 +19,800・6年以上は断る場合あり）、ダスキン sm000010/70/80/90/100、sm000180 地域区分（宮城＝B・滋賀/群馬＝A）、革命 /price/（全国一律・水回りセット）→ brandPrices と全一致
- [pref] CAPITAL_HOUSE_STORES に任意 withCount（県内のブランド別店数）・cityWards・note を追加（tottori/nagano-ken/nara は表示不変）。miyagi＝B・石巻市4店（本舗 4202 一致・ダスキン3＝公式 /store/miyagi/ishinomaki/ の3店と店名一致。公式一覧側は 1230193/1230565 と別番号）＋仙台市5区への導線、shiga＝A・草津市5店（本舗 25206 一致・ダスキン 一致・革命1）、gunma＝A・前橋市13店（本舗 10201 一致・ダスキン3 店名一致・革命3）＋布団の注記（3ブランドの公式に布団クリーニングの料金なし＝料金は書かず、無いことだけ）。22店とも公式店舗ページ 200。3県だけ title「◯◯県のハウスクリーニング業者おすすめ比較｜大手3社の料金・N店舗」・description にエアコン3社の料金
- brandHub に任意 priceNote（革命は全国一律価格のため「店舗ごとの料金は記載がない」の文を差し替え）。革命3店＝役割の1行（所在地・電話・評価・対応市区町村数＝公式 11/21 と一致）＋全国一律料金＋店舗一覧導線、下部の hubNote は重複のため削除。honpo-19652＝電話 0120-40-2030・9:00〜19:00・不定休・公式アイコンにドラム式あり（完全分解なし）・公式の中野区一覧11店＋本部料金にドラム式 18,700。title 不変
- 変更なし: duskin-8000820（冒頭に料金・対応エリア・営業時間あり、公式 11/21 と一致）、/areas/kyoto/（おそうじ本舗 京都紫野店 honpo-19044 が公式 404＝導線は張らない・外すかは判断待ち）
- 落ちたページ: osaka＝「ハウスクリーニング 大阪」71.9→85.4位・表示/日は同じ（4.7→4.5）でクリックは70位台の単発＝偶然の範囲。niigata・brand/duskin・kumagayaeki_minami・honpo-19522/20147/20773/21410・duskin-1654004/8000753 は 11/20 判定と同じ
- 競合: 「宮城県 クリーニング」「草津市 ハウスクリーニング」＝くらしのマーケット・ミツモア（業者一覧と自社集計の間取り別相場）→ 公式で裏付けられる間取り別はダスキン ハウスワイド（B/A エリア）で掲載。「おそうじ革命」＝オリコン・セレクトラ・みん評（口コミ評点）→ 方針で不使用
- out: 3,906 HTML・本番との本文/メタ/リンク比較で変わったのは7頁のみ（provider の brandHub の JSX 変更による既存頁の差は0）・precheck 全項目OK・計測リンク href 816→816・sitemap lastmod 7（2026-11-21）。d2d51525 は CF ビルド失敗（ローカルは成功）→ 空コミット a071a352 で再ビルド成功・本番 16:34 ?cb= で7頁とも新内容（3県の旧 title 0件・革命3店の旧 hubNote 0件）

### 2026-11-22 朝ルーチン: 公式404の本舗3店を掲載から外し 301（11/21 宣言の既定案）＋110番の確認（新規開示なし）＋本舗の店舗照合 次の40店（ずれ0・公式404 0）
- 公式再確認（11/22 09:1x 生HTML）: 店舗ページ 3店とも 404（https://www.osoujihonpo.com/shop/detail/20702/・21315/・20954/）。一覧にも無し＝五所川原市 /shop/tohoku/aomori/2205/ 0店・青森県 /shop/tohoku/aomori/ 16店・名古屋市中川区 /shop/tokai/aichi/23110/ 2店（15156・21111）・玉名市 /shop/kyushu/kumamoto/43206/ 1店（16062 玉名店）・熊本県 /shop/kyushu/kumamoto/ 20店。復活した店なし
- 手順は 581340fa と同じ: providers.json から削除、_redirects で最も狭いエリアページへ 301（20702→/areas/aomori/・21315→/areas/nagoya-nakagawa/・20954→/areas/kumamoto-ken/）。HONPO_HUB_NOTE「全国1,871店舗」→1,868。providerExtras/AreaProvidersLead に3店の参照はなかった
- areaMap.json を scripts/gen-area-map.py で再生成: count が 11/15・11/20 の削除後も古いままだった（/areas/ の県別店数・区索引の「N店」に表示）→ 12エリアの count のみ変化（aomori 33→31・aichi 202→201・nagoya-nakagawa 8→7・kumamoto-ken 49→48・tochigi 58→57・fukushima 59→58・toyama 10→9・toyama-ken 21→20・hiroshima 34→33・hiroshima-higashi 2→1・hiroshima-ken 56→55・yamaguchi 32→31）。今後、店を外したときは gen-area-map.py も再実行する
- 件数: 全 3,519→3,516店・本舗 1,871→1,868。out 3,921→3,918 HTML・本文が変わったのは62頁・sitemap 3,909→3,906 URL・lastmod 62（2026-11-22）。計測リンク href 1,336→1,336・app/ ソース 68→68。precheck 全項目OK。3b5c0c3b（CF 反映まで約28分）→ 本番 ?cb= で3店 301・3エリア/brand/TOP に旧店名・1,871 が0件・brand 1,868 が18件・/areas/ 青森31/熊本48/愛知201
- 110番: TDnet 11/20 全3頁284件・11/21（土・開示なし）・11/22（日・一覧未生成）に 3989 なし（11/16 一覧で 39890 2件検出を確認）。JPX 上場廃止銘柄一覧に 3989 なし → partners.ts 不変（2027/1/29 上場廃止予定の記載のまま）
- 本舗の店舗照合（seed 20261122・hours あり・照合済み 201店・コードで参照の店を除く候補 1,355店から 40店。公式店舗ページ 11/22 生HTML の店名・活動拠点・営業時間・定休日）: 一致40・ずれ0・公式404 0。照合店: 21200・20953・18557・21393・20105・21356・13933・15061・21401・20139・12812・17472・20577・20925・20909・18401・21416・19936・19208・20209・21052・18870・21019・20786・19089・19617・16931・20167・21023・19997・21318・20570・21296・18377・21423・21141・19060・21243・18320・20919。累計 242店中 ずれ5・公式404 5（照合由来）
- 点検 11/22: cleaning-choices.com の findings 0件

### 2026-11-22 12:00 成長ルーチン: honpo-21223 は確認のみ（変更なし）
- honpo-21223 松阪上ノ庄店（「おそうじ本舗」12@8.2）: 11/19 型の brandHub は未導入。ただし公式店舗ページ /shop/detail/21223/ は 11/22 も 404、公式 松阪市一覧 /shop/tokai/mie/24204/ は松阪中央店（18513）のみで上ノ庄店なし → 型は入れず、掲載から外す（301）かは判断待ちとして親に返した

### 2026-11-22 16:00 遅れ挽回ルーチン: 佐賀県・長崎県・広島県の冒頭に大手3社の公式料金（Bエリア）と掲載店・title、長崎県にトイレのコーティング3社の公式料金、本舗 久留米駅前店に 11/19 型の brandHub、大町店・我孫子駅前店に役割の1行（1デプロイ）
- 候補の git log --since=11/11・changes.jsonl: [pref] の saga/nagasaki は個別変更なし、hiroshima-ken は 11/05 の本舗ハブ導線1行のみ（11/22 朝の areaMap 店数は一括）、honpo-18485 は変更なし、16953/15533 は 11/05 が最後
- 公式の再確認（11/22 生HTML）: 本舗5ページ（14,300/12,100・24,200/22,000・キッチン/浴室/レンジフード 19,800・トイレ 9,900・換気扇キッチンセット 36,300）、ダスキン sm000010/70/80/90/100、sm000180（佐賀・長崎・広島＝Bエリア）、革命 /price/ → brandPrices と全一致
- [pref] CAPITAL_HOUSE_STORES に任意 storesNote を追加（既存6県は表示不変）。saga＝佐賀市7店（本舗5＝公式 41201 一致・ダスキン2＝公式 /store/saga/saga/ 一致）＋本舗ハブ導線の1行。**革命 佐賀中央店（kakumei-saga_chuo）は公式店舗ページ 404・公式の佐賀県一覧はオブリ神埼店のみ** → 店名の行に載せず注記（外すかは判断待ち）。nagasaki＝長崎市8店（本舗6＝公式 42201 の長崎市拠点6店と一致。公式一覧には大村店・佐世保駅前店も出る・ダスキン2 一致）＋トイレのコーティング（本舗 トイレリニューアルコーティング 16,500円＋新築以外はトイレ 9,900円・トイレのオプション お手入れ簡単コーティング 5,500円／ダスキン 汚れ防止コート 3,850円／革命 便器内水垢防止 5,500円・＋菌分解除去 15,950円・単品不可）＋本舗ハブ導線。hiroshima-ken＝福山市9店（本舗6＝公式 34207 一致・ダスキン2 一致・革命1＝公式の広島県一覧にあり）＋広島市8区の導線（areaMap 店数・計28、広島市全体33店へ）。本舗ハブ導線は 11/05 の要点にあるので足さない。3県の title を 11/21 型に、description の確認日は各県の checked（既存3県は 11/21 のまま）
- brandHub の price を任意に（price のある既存 brandHub は表示不変＝out 差分で確認）。honpo-18485 久留米駅前店（「おそうじ本舗」6@10.0・「お掃除本舗」3@7.7）＝役割の1行（中央町・0120-575-889・9:00〜18:00・不定休＝公式 11/22 と一致・公式の久留米市一覧4店）＋本部の標準料金＋店舗一覧導線。16953 大町店・15533 我孫子駅前店（11/05 に冒頭へ料金済み）＝price なしの役割の1行のみ、下部の hubNote は重複のため削除。title 不変
- 競合: 「長崎 トイレコーティング」＝ミツモア（トイレ交換・水回りセットの相場）・県の資料 → 3社公式のコーティング料金を追加。「クリーニング 佐賀」＝ミツモア・くらしのマーケット（業者評点・空室清掃の価格） → 評点は方針で不使用、公式料金と佐賀市の掲載店で代替。「おそうじ本舗 広島」＝itp・トクバイ（店舗の住所・営業時間） → 店舗ページで掲載済み、福山市の店名と広島市の区別導線を追加
- out: 3,918 HTML・本文/メタが変わったのは6頁のみ（スクリプト/ビルドID除外の比較）・precheck 全項目OK・計測リンク href 816→816・sitemap lastmod 4（2026-11-22。15533/16953 は朝に 11/22 済み）。d76e0630・本番 16:14 ?cb= で6頁とも新内容（3県の旧 title 0件・2店の旧 hubNote 0件）・無関係3頁は本番＝ローカル out

### 2026-11-22 20:00 kwexp（競合 ouchipro.com）: 糸くずフィルター・トイレの手洗い・お掃除機能付きエアコン・プロペラ換気扇・悪質なエアコンクリーニングのガイド5本
- 新設: /guide-detail/washer-lint-filter-cleaning/（糸くずフィルター 掃除 384）・toilet-hand-wash-cleaning/（トイレ 手洗い 掃除 312）・auto-clean-aircon-cleaning/（お掃除機能付きエアコン 掃除 208）・propeller-fan-cleaning/（プロペラ換気扇 掃除 168）・aircon-cleaning-scams/（エアコンクリーニング 悪質 136）。diyGuides.ts に追加（SRC9・PROPELLER_PRICES・AUTO_CLEAN_AC_PRICES 新設。WASHER_PRICES・TOILET_PRICES・AIRCON_PRICES・RANGE_HOOD_CTA を流用）
- 事実は公式のみ（11/22 確認）: 糸くず＝日立 a72（タテ型・毎回）/a49（ドラム式・表示が出たら・脱水1分・40℃の漂白剤は突起部のみ・C16/C17）・パナソニック FAQ 15351。手洗い＝TOTO 便器・タンクのお手入れ（中性洗剤・止水→タンクふた→金具を外す・酸/アルカリ不可）・手洗い金具の水あか（きらりあ THYZ3A・4〜5回）。お掃除機能付き＝日立 post-11（年1回）/post-85（動作条件）/X40J2 凍結洗浄（すべては落ちない）・三菱 霧ヶ峰 filter（年1回・おそうじリセット・50℃以上不可）・シャープ AY-J/H（6か月・4,500時間）・ダイキン AX（1年に1度・油/ヤニは取り切れない・10℃以下は動かない）。プロペラ＝三菱 メタルコンパック EX-*MP5 取説 PDF（2〜3か月・中性洗剤のぬるま湯・酸/アルカリ/クレンザー不可・標準使用期間15年）・パナソニック FAQ 61556（アルカリ性合成洗剤不可・ネオマライト.H）/61466。悪質＝国民生活センター 2025-02-28 発表（約60万円・作業中の故障）・見守り新鮮情報 450号（3千円→約30万円）・消費者庁 特商法ガイド 訪問販売（8日）。業者名は出さない
- 業者公式料金 11/22: 革命 /price/ フード無しプロペラ・天埋換気扇 9,900・レンジフード 17,930・トイレ 8,250・タンク内 +3,850・エアコン 9,980/18,700 → 既存値と一致。★本舗 /kitchen/fan/・ダスキン sm000070 はプロペラ換気扇（フード無し）の料金・対応の記載なし＝priceLead に明記（本舗・ダスキンはレンジフードを参考掲載）。★トイレの手洗い器は本舗（便器/便座/天井/壁面/照明/床/扉/窓/換気扇カバー＋手順に「タンク・蛇口まわり」）・ダスキン（「水洗タンク表面と蛇口」）とも明記なし＝priceLead に「申し込み時に確認」
- skip: 「キッチンハイター お風呂」（花王の浴室不可はキッチン泡ハイター Q&A 35604 のみ・浴室カビは bathroom-mold と重なる）、「エアコン 設定温度にならない」＝aircon-not-cooling/heating-not-warm、「ベランダ 苔」＝balcony-cleaning-detergent（藻・苔の行）、「洗濯機クリーニング 自分で」＝washer-tub-cleaning、「エアコン カビ 原因」＝aircon-smell/aircon-internal-clean と重複
- 導線: /guide/・/sitemap/（HTML）・既存 related（washer-tub→糸くず、toilet-cleaning-basics→手洗い、aircon-self→お掃除機能付き、range-hood-filter→プロペラ、rental-aircon→悪質）。sitemap.xml 新規5＋lastmod 2026-11-22（range-hood-filter・toilet-cleaning-basics）
- out: 3,923 HTML・precheck 全項目OK・heading-lint 要確認1（既存 provider の誤検知）・新規5頁 copy-audit 1回目「並べています」2件→「掲載しています」に直して0。2e62eed7 → 本番5頁 200・h1・/guide/・sitemap.xml 確認・trust-audit --dry 通知0
- 次回注意: queue 次行は「トイレ 壁 黄ばみ」「キッチン掃除 道具」以降。「お掃除機能付きエアコン 見分け方」は今回の auto-clean-aircon-cleaning と重なる可能性→重複確認してから

### 2026-11-23 深夜02時 kwexp（競合 ouchipro.com）: キッチン掃除の道具・お掃除機能付きエアコンの見分け方・浴室ドア・エアコンクリーニングの流れ・賃貸の退去時ハウスクリーニング負担のガイド5本（1デプロイ）
- 新設: /guide-detail/kitchen-cleaning-tools/（キッチン掃除 道具 136）・auto-clean-aircon-check/（お掃除機能付きエアコン 見分け方 72）・bath-door-cleaning/（お風呂 ドア 汚れ 72）・aircon-cleaning-flow/（エアコンクリーニング 流れ 40）・rental-move-out-cleaning/（賃貸 ハウスクリーニング 負担 16）。diyGuides.ts に追加（D5・SRC10・HONPO_MOVE・MOVE_PRICES 新設。KITCHEN_PRICES/KITCHEN_CTA・AUTO_CLEAN_AC_PRICES・BATH_PRICES/BATH_CTA・AIRCON_PRICES/AIRCON_CTA を流用）
- 事実は公式のみ（11/23 確認）: 道具＝LIXIL kitchen_tips01（道具6種の使う場所・洗剤5種・粉末クレンザーはセラミック天板のみ・メラミンはエクセラガード/インテリアD以外不可）/02/03（汚れ別）・花王 キッチン掃除の基本（必要な道具・上から下へ・頻度）。見分け方＝日立 post-68（取説の目次「フィルター掃除」・お手入れに「ダストボックス」・カタログ機能一覧の●）・本舗 壁掛けの「見分け方」モーダル（リモコンに「フィルターおそうじ/フィルター掃除」・「内部クリーン/内部掃除」はお掃除機能ではない）・ダイキン FAQ 2504（内部クリーン＝乾燥）・本舗の注意（ノクリアX・Airest はお掃除機能付き価格・9年以上）・ダスキン（両側ファン/特殊構造はお掃除機能付き料金）。ドア＝パナソニック care/bath/06（浴室側せっけんカス/脱衣室側ホコリ・パッキン・下枠前カバー・白い汚れは中性→歯みがき粉・強化ガラスのフィルム付きは不可・ガラリ）・LIXIL bathroom_12 daily/regular（月1・浴室用中性洗剤以外不可＝変色）。流れ＝ダスキン sm000010「クリーニングの流れ」7工程・作業時間 1〜1.5h/1.5〜3h・item/popup/service（Web見積り写真登録・平日9〜18時連絡・駐車スペース）、本舗 サービス手順5工程・約2h/3〜4h・電気/水道/ガス/洗浄スペース。賃貸＝国交省 原状回復ガイドライン再改訂版 PDF（別表1 p.21：全体のハウスクリーニングは通常の清掃をしていれば賃貸人負担・油汚れ/水垢カビは手入れを怠れば賃借人、別表2 p.24：クリーニングは経過年数を考慮しない、p.6〜7：特約3要件、別表3 p.25）。個別契約の有効性は判断しない・188 案内
- 業者公式料金 11/23: 本舗 お引越し前・後まるごとクリーニング マンション 1K/1DK 26,400〜52,800 … 4LDK/5DK 74,800〜149,600・一戸建て 2LDK/3DK 60,500〜 … 4LDK/5DK 86,900〜173,800（86㎡以上は見積り・同ページの別価格帯〔23,760〜等〕は掲載せず通常価格のみ）。ダスキンの空室清掃の料金は今回未確認、革命の空室清掃は /price/ の「法人向け清掃サービス」の区分＝本舗のみ掲載。本舗の浴室クリーニング範囲に「扉」あり（ダスキン・革命は申し込み時確認と記載）
- skip: 「トイレ 壁 黄ばみ」＝TOTO・LIXIL・パナソニックとも壁は拭くだけで黄ばみの原因・落とし方は便器/床のみ（パナソニックの黄色い汚れの場所に壁なし）・サンゲツの壁紙お手入れにトイレ/尿の記載なし。壁の拭き方は wallpaper-stain-removal・toilet-floor-cleaning と重複
- 導線: /guide/・/sitemap/（HTML）・既存 related（gas-stove→道具、auto-clean-aircon-cleaning→見分け方、bath-wall→ドア、aircon-cleaning-scams→流れ、rental-aircon→退去時負担）。sitemap.xml 新規5＋lastmod 2026-11-23（既存5本・guide・sitemap）
- out: 3,928 HTML・precheck 全項目OK・heading-lint 要確認1（既存 provider の誤検知）。a0dbc7e6（CF 02:13 反映）→ 本番5頁 200・h1・/guide/・sitemap.xml 確認・trust-audit --dry 新規5 指摘0（既存 /review/kireiyu/ C3 1件＝否定文の誤検知）
- 次回注意: cleaning の queue 空欄は0（作れる語0）→ 20:00 の回で README 手順1（次の競合3案を cleaning ch に依頼）

### 2026-11-23 朝ルーチン: /areas/tokyo/・kanagawa/ の title から「口コミ」を外す（11/22 宣言の既定案 A）＋110番の確認（新規開示なし）＋本舗の店舗照合 次の40店（ずれ0・公式404 1）
- title（og/twitter 含む）「…おすすめ比較 | 料金・口コミ | クリーンナビ」→「…おすすめ比較 | 料金・店舗情報 | クリーンナビ」（2頁とも本文に出典つき口コミなし）。description・本文は不変。sitemap lastmod 2件を 2026-11-23。/areas/ 配下で title に「口コミ」が残る頁は 0（サイト全体では /review/ 系・ランキングにあり＝対象外）
- 110番: TDnet 11/21（土）・11/22（日）・11/23（祝）とも「開示された情報はありません」（11/16 の I_list_002 で 39890 2件検出を確認）→ partners.ts 不変
- 本舗の店舗照合（seed 20261123・hours あり・照合済み 240店＋コードで参照の 186店を除く候補 1,299店から 40店。公式店舗ページ 11/23 生HTML の店名・活動拠点・営業時間・定休日）: 一致39・ずれ0・公式404 1＝honpo-21340 葛飾高砂店（公式 葛飾区一覧 /shop/kanto/tokyo/13122/ は7店で高砂なし・当サイト8店。外すかは判断待ち）。照合店: 21073・10684・16935・17969・20376・21173・18523・20794・19101・21418・21247・18658・20945・20498・14941・17855・19893・21361・18853・12085・20914・16412・19130・18378・21340・21492・20248・21102・19566・21015・18644・19322・10903・17840・12363・14538・14960・20716・12102・20930
- out 3,927 HTML・precheck 全項目OK

### 2026-11-23 16:00 遅れ挽回ルーチン: 本舗 新宮店・逗子店と革命 名古屋中川区千音寺店に 11/19 型の brandHub、洗濯機の寿命ガイドの冒頭に法定耐用年数と設計上の標準使用期間（1デプロイ）
- 候補の git log --since=11/12・changes.jsonl: honpo-20791・17590・kakumei-nagoya_nakagawakusennonji は個別変更なし、washer-lifespan は 11/19 新設後の個別変更なし（他ガイドの related 追加のみ）
- 公式の再確認（11/23 生HTML）: 本舗5ページ（14,300/12,100・24,200/22,000・キッチン/浴室/レンジフード 19,800・トイレ 9,900・換気扇キッチンセット 36,300・完全分解 +8,800・室外機 5,500・製造9年以上は断る場合あり）、革命 /price/（9,980・18,700・17,930・8,250・水回りセット 32,890/45,980/57,970・全国一律・最低出張 7,700）→ brandPrices と全一致
- honpo-20791 新宮店（「おそうじ本舗」4@7.0・「お掃除本舗」2@7.0）: 公式店舗ページの店名・活動拠点 新宮町上府北・8:00〜18:00・不定休・評価5（24件）は providers.json と一致・電話 0120-13-3039・公式の新宮町一覧 40345 はこの1店 → brandHub（role＋HONPO_BRAND_PRICE_1119）
- honpo-17590 逗子店（「エアコン クリーニング 逗子市」12@59.2・「おそうじ本舗」2@7.0）: 店名・小坪・9:00〜19:00・不定休・クチコミ11件一致・電話 0120-847-100・公式の逗子市一覧 14208 はこの1店 → brandHub の price に本部標準料金＋エアコンのオプション（完全分解 8,800・室外機 5,500・9年以上の注意）。冒頭にエアコン料金は brandHub の1か所だけ（重複なし）
- kakumei-nagoya_nakagawakusennonji（「おそうじ革命 名古屋中川区千音寺店」6@8.2）: 公式の電話 0120-546-826・吉津4丁目2705・対応30市区町村・総合評価5.0（3件）一致 → brandHub（role に所在地・電話・評価・対応エリア・同区の名古屋中川店〔東起町・公式200〕と別店舗の旨＋KAKUMEI_BRAND_PRICE_1121/NOTE）
- washer-lifespan（「洗濯機 耐用年数」2@6.5・寿命系 計7）: 寿命の答え（内閣府10.1年・部品6年）は冒頭にあったが「耐用年数」の答えがなかった → answer 3段落目・FAQ 1問・出典2件: 国税庁 確定申告書等作成コーナー「耐用年数（器具・備品）（その1）」＝電気冷蔵庫、電気洗濯機その他…6年（減価償却の年数で使える年数ではない）、日立「洗濯機の長期使用についてのお知らせとお願い」＝設計上の標準使用期間7年。title・checkedAt は不変
- 競合: 「洗濯機 耐用年数」＝アイリスオーヤマ・レンティオ（設計上の標準使用期間 6〜7年・部品保有期間・平均使用年数）→ 標準使用期間を日立公式で、法定耐用年数を国税庁で補った。「おそうじ革命 名古屋中川区千音寺店」＝店舗専用の他サイトページは見当たらず（エキテン・くらしのマーケットの中川区一覧）→ 公式の店舗情報で足りる
- out: 3,928 HTML・本文/メタが変わったのは4頁のみ（スクリプト/ビルドID除外の比較）・precheck 全項目OK・計測リンク href 1,336→1,336・sitemap lastmod 4（2026-11-23）。2a766caa・本番 16:13 ?cb= で4頁とも新内容・title 不変・無関係2頁は本番＝ローカル out

### 2026-11-24 0:00 受け皿強化①: おそうじLabo 公式再確認（4cedc0b7）
- 「おそうじLabo 口コミ/評判」上位の ouchipro・curama・allcleaning・yourmystar は名称の似た別事業者（豊島区・別府市・川越市・枚方市）＝同一事業者の競合は safely・kajidai のみ。公式との食い違いなし
- 追加: quickAnswer 8項目・metaDescription・seeAlso（別事業者との書き分け）・業務用エアコン/室外機/間取り全価格・抗菌コート通常価格・電話予約500円OFF・FAQ2問・confirmedAt 11/24。sitemap lastmod 1件。precheck ✅・本番反映確認・Indexing 1件
- 110番は書き出しのみ（11/17 変更・反映 11/27・草案 growth/ukezara-serp/2026-11-24/diffs.md）

### 2026-11-24 朝ルーチン: 110番の確認（新規開示なし）＋仙台市4区の路線文（11/15・11/16 に照合済み・本番一致）＋本舗の店舗照合 次の40店（ずれ1＝倉敷福田店の営業時間・定休日を公式に訂正・公式404 0）
- 110番: TDnet 11/23（祝・「開示された情報はありません」）・11/24（09:00 時点 7件）に 3989 なし（11/16 の I_list_002 で 39890 2件検出を確認）→ partners.ts 不変
- 仙台市 宮城野・若林（11/15）・太白・青葉（11/16）は照合・修正済み。11/24 本番 ?cb= で5区とも出典付きの区の記述を確認 → 変更なし
- 本舗の店舗照合（seed 20261124・hours あり・照合済み 280店＋コードで参照の 192店を除く候補 1,260店から 40店。公式店舗ページ 11/24 生HTML の店名・活動拠点・営業時間・定休日）: 一致39・ずれ1・公式404 0。照合店: 21199・21205・14921・15913・19720・20060・15474・20046・14944・18131・17318・21172・15555・20825・20918・21169・15068・18146・15897・19279・15309・20758・18282・19676・20946・18990・20272・19672・15987・21376・16483・21489・20966・21526・21225・13651・21413・16921・15893・20152
- 訂正: honpo-21526 倉敷福田店 営業時間「9：00～18：00」→「8:00～21:00」・定休日「年中無休」→「不定休」（公式 https://www.osoujihonpo.com/shop/detail/21526/ 11/24。店名・活動拠点 倉敷市福田町古新田は一致）。表示は provider 1頁・/areas/okayama-ken/（sitemap lastmod 2＝2026-11-24）。verified_at 据え置き。累計 320店中 ずれ6・公式404 6（照合由来）
- out: 3,928 HTML・本文が変わったのは2頁のみ（スクリプト/ビルドID/コメント除外の比較）・precheck 全項目OK・計測リンク href 816→816（同じ集計式）

### 2026-11-24 16:00 遅れ挽回ルーチン: 料金相場ページの冒頭に場所別の料金の答えとカビ取りの費用、ダスキン錦サービスマスター・本舗 南陽店に 11/19 型の brandHub（1デプロイ）
- 候補の git log: price/page.tsx は 11/17 a76a44c0 が最後（title は 9/22 から「相場」入り＝不変）。duskin-1409899・honpo-20147・honpo-21223 は個別変更なし。duskin-1410268 は 11/10 変更・未クロール → 確認のみ（公式の店名・電話・住所は一致、変更なし）
- 公式の再確認（11/24 生HTML）: 本舗5ページ（14,300/12,100・24,200/22,000・19,800×3・9,900・換気扇キッチンセット 36,300）、ダスキン sm000010/70/80/90/100/180、革命 /price/ → brandPrices と全一致
- /price/（「ハウスクリーニング 料金」17@42.5・「カビ取り 業者 費用」8@22.6・「ハウスクリーニング 料金・相場」2@11.5）: PriceTopAnswer（呼び出しは /price/ のみ）の h2 直下に場所別の答えの1段落（3社の公式標準料金の幅: エアコン 9,980〜15,400・お掃除機能付き 18,700〜26,400・浴室 17,930〜22,000・キッチン 17,930〜20,680・レンジフード 17,930〜22,000・トイレ 8,250〜10,340）、表の後に「カビ取りの費用」表（3社とも浴室クリーニングにカビ除去を含む／防カビ: 本舗 浴室防カビコート 3,300・エプロン内部＆防カビ 7,700・1坪以上/タイル壁 +5,500、ダスキン カビ防止コート 5,060〜・エプロン内部 5,060、革命 エプロン内部 3,080〔浴室の防カビコートは公式一覧に記載なし〕、エアコンの防カビ 3,300/2,750/2,750）。確認日表示 11/17→11/24。title・description 不変
- duskin-1409899 錦サービスマスター（14日 表示3.1/日・5.3位・クエリは伏せ字）: 公式店舗ページの店名・電話 0800-777-1172・住所 練馬区錦2-8-20 練馬錦ハイム2階が一致（営業時間・対応エリアは公式に記載なし）→ brandHub（role＋エアコン/他サービスの標準料金・priceNote は「店舗ページにも同じ標準料金」）
- honpo-20147 南陽店（クリック 3→0）: 店名・中央東・8:00〜19:00・不定休・クチコミ10件一致・電話 0120-62-2005・公式の南陽市一覧 6213 はこの1店 → brandHub（HONPO_BRAND_PRICE_1119）
- honpo-21223 松阪上ノ庄店: 公式店舗ページ 11/24 も 404、公式の松阪市一覧 24204 は松阪中央店（18513）のみ → 型は入れず（掲載から外す/301 は判断待ちのまま）
- 競合: 「ハウスクリーニング 相場」＝livable・ekitan・ミツモア・くらしのマーケット・aumo（間取り別・場所別の相場レンジ）→ 場所別は公式値の幅で冒頭に、間取り別はダスキン ハウスワイドで既出。「カビ取り 業者 費用」＝financial-field（エアコンのカビ洗浄の大手料金）・くらしのマーケット（1店舗の部屋の防カビ料金）→ 浴室・エアコンのカビ取り/防カビの公式料金を足した
- out: 3,928 HTML・本文/メタが変わったのは3頁のみ（スクリプト/ビルドID/コメント除外の比較）・precheck 全項目OK・計測リンク href 816→816・sitemap lastmod 3（2026-11-24）。ef745030・本番 16:21 ?cb= で3頁とも新内容（/price/ の旧確認日 11/17 0件）・無関係3頁は本番＝ローカル out

### 2026-11-25 朝ルーチン: 110番の確認（新規開示なし・partners.ts 不変）＋本舗の店舗照合 次の40店（ずれ0・公式404 3・サイト修正なし）
- 110番: TDnet 11/24 全3頁211件・11/25（09:20 時点 10件）に 3989 なし（11/16 の I_list_002 で 39890 2件検出を確認）。運営会社 sharing-tech.co.jp トップの「東証上場」表示は残る → partners.ts 不変（2027/1/29 上場廃止予定の記載のまま）
- 本舗の店舗照合（seed 20261125・hours あり・照合済み 320店＋コードで参照の店を除く候補 1,220店から 40店。公式店舗ページ 11/25 生HTML の店名・活動拠点・営業時間・定休日）: 一致37・ずれ0・公式404 3。照合店: 15443・20240・14994・19615・21063・18226・21462・18478・21267・16792・18166・19579・21108・15997・10717・13255・13397・20905・15310・16789・17325・19190・16448・18299・20159・20591・18526・20652・14471・19348・21091・20907・21506・19426・16141・19466・18022・21539・19595・20253
- 公式404（新規・外すかは判断待ち・再取得でも404）: honpo-21063 代官山店（公式 渋谷区一覧 /shop/kanto/tokyo/13113/ 8店に無し・当サイト9店）・honpo-18166 せんげん台店（公式 越谷市一覧 /shop/kanto/saitama/11222/ 5店に無し・当サイト7店）・honpo-19466 八王子宇津木台店（公式 八王子市一覧 /shop/kanto/tokyo/13201/ 7店に無し・当サイト8店）。照合外で同じ越谷市の honpo-21094 も公式404（報告のみ）。累計 360店中 ずれ6・公式404 9（照合由来）

### 2026-11-26 朝ルーチン: 本舗の店舗照合 次の40店（ずれ2＝太宰府西店・東海加木屋店の営業時間を公式に訂正・公式404 3）＋110番の確認（新規開示なし）＋点検 C3
- 点検 11/26: C3 /review/kireiyu/ ＝本番原文（11/26 ?cb=）「「除菌」「レジオネラ属菌」などの記載は公式サイトの説明であり、当サイトが効果を検証したものではありません」＝否定の断り書きで誤検知・修正なし（11/4 以降と同じ）
- 110番: TDnet 11/25 全3頁211件・11/26（09:18 時点 4件）に 3989 なし（11/16 の I_list_002 で 39890 2件検出を確認）。sharing-tech.co.jp トップの「東証上場」表示は残る → partners.ts 不変（2027/1/29 上場廃止予定の記載のまま）
- 本舗の店舗照合（seed 20261126・hours あり・照合済み＋コードで参照の店を除く候補 1,179店から 40店。公式店舗ページ 11/26 生HTML の店名・活動拠点・営業時間・定休日。curl は UA 指定なし）: 一致35・ずれ2・公式404 3。照合店: 18086・21041・18376・16098・19065・18410・18092・18970・21156・20081・21319・17443・12987・14498・16234・20383・20612・17217・18459・17715・19887・19508・19484・13335・20829・12581・21006・21426・21246・16457・14302・21396・15592・20802・21264・16548・18168・15445・19505・16147
- 訂正: honpo-20829 太宰府西店 営業時間「9：00～18：00」→「8:00〜20:00」／honpo-21264 東海加木屋店「9:00〜20:00」→「8:00〜19:00」（公式 /shop/detail/20829/・/21264/ 11/26。店名・活動拠点・定休日 不定休は一致）。表示は provider 2頁・/areas/fukuoka/・/areas/aichi/（sitemap lastmod 4＝2026-11-26）。verified_at 据え置き
- 公式404（新規・外すかは判断待ち・再取得でも404）: honpo-20612 新下関店（公式 下関市一覧 /shop/chugoku/yamaguchi/35201/ 3店に無し・当サイト4店）・honpo-17715 米子大山店（公式 大山町一覧 /shop/chugoku/tottori/31386/ は0店・当サイト1店）・honpo-19505 池袋本町店（公式 豊島区一覧 /shop/kanto/tokyo/13116/ 5店に無し・当サイト6店）。累計 400店中 ずれ8・公式404 12（照合由来）
- out: 3,933 HTML・本文が変わったのは4頁のみ（スクリプト/ビルドID/コメント除外の比較）・precheck 全項目OK・計測リンク href 816→816。67bc0403（CF 09:43 反映・本番 ?cb= で4頁とも新値、provider 2頁の旧値0件・sitemap lastmod 反映）

### 2026-11-27 朝ルーチン: 本舗の店舗照合 次の40店（ずれ0・公式404 1）＋110番の確認（新規開示なし）＋着手可1件＝革命 千葉浦安舞浜店の電話番号を公式に訂正
- 110番: TDnet 11/26 全3頁203件・11/27（09:20 時点 6件）に 3989 なし（11/16 の I_list_002 で 39890 2件検出を確認）。sharing-tech.co.jp トップの「東証上場」画像 alt は残る → partners.ts 不変（2027/1/29 上場廃止予定の記載のまま）
- 本舗の店舗照合（seed 20261127・hours あり・照合済み 576店＋コードで参照の店を除く候補 1,139店から 40店。公式店舗ページ 11/27 生HTML の店名・活動拠点・営業時間・定休日。curl は UA 指定なし。手順 /tmp/honpo1127-scripts/check.py）: 一致39・ずれ0・公式404 1。照合店: 21038・18667・13945・18867・20631・18820・16166・19682・20798・18418・19906・18949・20328・18140・19503・21027・16232・15493・15321・13799・11280・18031・20247・17043・21025・21355・20724・19933・19049・21327・18082・11617・18590・17291・21021・21274・16471・13100・17290・20685
- 公式404（新規・外すかは判断待ち・再取得でも404）: honpo-17043 三浦店（公式 三浦市一覧 /shop/kanto/kanagawa/14210/ は「三浦市 (0)」・当サイト1店）。累計 440店中 ずれ8・公式404 13（照合由来）。葛飾高砂店（21340）は 11/28 既定案のため不変
- 着手可1件（本舗がずれ0のため）: 革命 20店（seed 20261127）を公式店舗ページの電話番号・住所で照合＝一致15・ずれ4・公式404 1。訂正は kakumei-chiba_urayasumaihama の tel 0800-808-0711 → 070-9092-9047（公式 https://www.osoujikakumei.jp/chiba_urayasumaihama/ の電話番号・ヘッダー・フッター・構造化データとも 070-9092-9047、0800 番号の記載なし）。provider 1頁・/areas/chiba/ のみ本文変更（sitemap lastmod 2＝2026-11-27）。7b5a2a58（本番 ?cb= で新値・旧値0件）
- 判断待ち（革命・未変更）: kokubunji_tokura 国分寺戸倉店＝公式の住所が〒207-0004 東大和市清水3-888（当サイト 国分寺市新町）／kyoto_minamikukisshoin 京都南区吉祥院店＝公式 〒612-8491 京都市伏見区久我石原町4-83（当サイト 南区上鳥羽大柳町）＝所在市区が変わり掲載エリアが動く／meijicooker_ichikawaminami＝当サイト tel 空・公式 0120-972-710／saga_chuo 佐賀中央店＝公式404

### 2026-11-29 朝ルーチン: 京都市11区は修正済み（本番11頁で「私鉄」0件）→ 同型の大阪府5市「JR・阪急・京阪・近鉄など私鉄網」を市の資料で訂正
- 京都市11区: 11/7 `2d97735a` で修正済み。11/29 本番11頁で「私鉄（JR」「私鉄」とも0件。sites.md の P2「未確認」は古い
- 誤り: 吹田・高槻・豊中・東大阪・枚方の5頁に同じ h3「JR・私鉄網が充実し…」と文「JR・阪急・京阪・近鉄など私鉄網が充実し大阪都心へのアクセスも良いため」。JR は私鉄でなく、各市の路線とも合わない（豊中市の資料に JR なし、東大阪市の資料に阪急・京阪なし等）
- 修正: h3 と1文目を市の資料で確認できた路線・駅に。「大阪都心へのアクセスも良い」は根拠がなく削除。「大手から地域密着型まで…」以降・title・description は不変。sitemap lastmod 5（2026-11-29）
- 根拠（11/29 確認）: 吹田市 公共交通 基礎調査 概要版（kisotyousagaiyouban.pdf「JR東海道線､JRおおさか東線､阪急京都線､阪急千里線､北大阪急行､大阪モノレール･大阪メトロ御堂筋線が運行」）／豊中市 公共交通の状況（koukyoukoutuu.pdf「阪急宝塚線・神戸線、北大阪急行、大阪モノレール」）／高槻市 交通戦略資料（uploaded/attachment/58960.pdf：JR高槻・JR摂津富田・阪急高槻市・阪急富田・阪急上牧）／枚方市 資料3-5-1（JR西日本「枚方市内３駅（津田、藤阪、長尾）」）・自転車ネットワーク計画 1syou.pdf（京阪枚方市駅・京阪樟葉駅）／東大阪市 総合交通戦略検討業務（国交省掲載 001250671.pdf・H29-30「JR学研都市線、JRおおさか東線、大阪市営地下鉄中央線、近鉄奈良線、近鉄大阪線、近鉄けいはんな線」→ 地下鉄は Osaka Metro 表記）
- 本舗 既定案の下調べ（変更なし）: 公式店舗ページ 21063 代官山・18166 せんげん台・19466 八王子宇津木台は 11/29 も 404（対照 21064 は 200）

### 2026-11-30 朝ルーチン: 公式404の本舗3店を掲載から外し 301（11/29 宣言の既定案）
- 公式再確認（11/30 09:1x 生HTML・UA 指定なし）: 店舗ページ 21063 代官山・18166 せんげん台・19466 八王子宇津木台とも 404（対照 21064 は 200）。一覧にも無し＝渋谷区 /shop/kanto/tokyo/13113/ 8店・越谷市 /shop/kanto/saitama/11222/ 5店・八王子市 /shop/kanto/tokyo/13201/ 7店。復活した店なし
- 手順は bd10e2d4 と同じ: providers.json から削除、_redirects で 21063→/areas/tokyo-shibuya/・18166→/areas/koshigaya/・19466→/areas/hachioji/ 301。HONPO_HUB_NOTE「全国1,867店舗」→1,864。areaMap.json 再生成（tokyo 536→534・saitama 201→200 ほか）
- 件数: 全 3,515→3,512店・本舗 1,867→1,864。out 3,950→3,947 HTML・本文が変わったのは68頁・sitemap 3,938→3,935 URL・lastmod 68（2026-11-30）。計測リンク href 1,394→1,394。precheck 全項目OK。c44cb904＋8b414e4b は CF Build failed（ログは CF ダッシュボードのみ）→ 空コミット 7db9b003 で成功 → 本番 ?cb= で3店 301・TOP/brand/5エリアに旧店名・1,867・3,515 が0件・TOP 新値6件・brand 1,864 18件・sitemap 3,935
- 報告のみ（外していない）: honpo-21194 高崎片岡店（公式 404・高崎市一覧 10202 7店に無し）・honpo-21253 堺鉄砲町店（公式 404・堺区一覧 27141 2店に無し）＝11/30 確認

### 2026-12-01 朝ルーチン: 公式404の本舗3店を掲載から外し 301（11/30 宣言の既定案）
- 公式再確認（12/1 09:1x 生HTML・UA 指定なし）: 店舗ページ 20612 新下関・17715 米子大山・19505 池袋本町とも 404（対照 21064 は 200）。一覧にも無し＝下関市 /shop/chugoku/yamaguchi/35201/ 3店（20825・21183・21369）・西伯郡大山町 /shop/chugoku/tottori/31386/ 0店・豊島区 /shop/kanto/tokyo/13116/ 5店（12903・14868・17792・20964・21054）。復活した店なし
- 手順は c44cb904 と同じ: providers.json から削除、_redirects で 20612→/areas/shimonoseki/・17715→/areas/tottori/（大山町のページなし）・19505→/areas/tokyo-toshima/ 301。HONPO_HUB_NOTE 1,864→1,861。areaMap 再生成（shimonoseki 7→6・tokyo-toshima 10→9・tottori 11→10・yamaguchi 31→30・tokyo 534→533）。下関市ページの本舗照合「当サイト4店・新下関店は…」→3店とも一致・注記削除／豊島区ページの「下の一覧にある池袋本町店は…」注記→公式一覧5店（12/1 確認）
- 件数: 全 3,512→3,509店・本舗 1,864→1,861。out 3,961→3,958 HTML・本文が変わったのは68頁・sitemap 3,949→3,946 URL・lastmod 68（2026-12-01）。計測リンク 850→850。precheck 全項目OK。push 3a4681f1（09:21）→ CF 反映 09:44（約22分・空コミット不要）→ 本番 ?cb= で3店 301・TOP/brand/5エリアに旧店名・1,864・3,512 が0件・TOP 新値6件・brand 18件・sitemap 3,946。Indexing API 2本（shimonoseki・tokyo-toshima）

### 2026-12-01 GSC 急落の原因調査と対処（MediaXAI「GSC数値下落要因調査して、改善実行徹底的にやって」）
- 事実: 11/22 に1日で表示 427→46、以後 1日20前後（約95%減）。全ページ種別が同時に平均 10〜35位→60〜100位。URL 検査はサンプル9頁とも「送信済み・登録済み」＝インデックスは残り順位だけ下げられた。noindex・robots・canonical・sitemap・200 はすべて正常（技術事故ではない）。同期間に全約60プロパティ中ほぼ全部が横ばい〜上昇、11/22 に落ちたのは cleaning と canada-eta-ro のみ＝Google 全体の更新ではなくサイト固有
- 作り物（aggregateRating・Review/Person schema・★・体験の主張）は0件。ガイド67本は固有の文字数の中央値 約2,300字（型の使い回しではない）
- 原因の見立て: URL の約9割（provider 3,509頁）がチェーン公式の店舗一覧の書き写し（店名・町名までの住所・一部の電話/時間＋ブランド共通の料金。providers.json の項目＝tel 1,627・hours 1,690）。11/2 の対照比較（spam-audit/contrast/SUMMARY.md）の原因②と同型。11/22 に切り替わったきっかけ自体は未特定（直前 11/18〜22 にガイド約50本・ASP リンク追加。他サイトでは同じことで落ちていない）
- 対処: provider/[slug] の generateMetadata で PROVIDER_EXTRAS（公式で確かめた固有の内容を足した66店）以外を robots noindex,follow に。public/sitemap.xml から 3,443 URL を削除（3,946→503）。ページ自体・内部リンク・エリア/ブランド一覧は不変
- 戻すとき: page.tsx の `...(extra ? {} : { robots: ... })` 行を消し、sitemap を git の前の版に戻す
- out: 3,955頁・provider noindex 3,443／index 66（不一致0）・他種別の robots 不変・precheck 全項目OK
- MediaXAI に GSC「手動による対策」画面の確認を依頼（API では見られない）

### 2026-12-02 朝ルーチン: kwexp の /guide-detail/ 新規作成を一時停止（12/1 宣言の既定案）＋noindex（fe8638ec）の本番確認＋本舗 判断待ち2店の公式404確認
- 一時停止（サイトは不変・既存 /guide-detail/ は触らない）: kw-expansion/sites-tomomi-2.md の cleaning 行を「⏸ 12/2〜 /guide-detail/ の新規作成は一時停止」にし、末尾に「cleaning の一時停止」節（理由＝11/22 の GSC 急落・観測 2〜3週＝〜12/16〜23 目安／棚卸しまではよいが guide-detail 型の語は queue status を `hold:12/2 既定案で guide-detail 一時停止（GSC 急落の観測期間 2〜3週）` にして空欄にしない／再開は MediaXAI の指示で hold を空欄へ）。run-scheduled-job.sh の kwexp 指示文（深夜02/04時の kwexp-night も同じ文を BASE として使う＝awk 抽出で1件含まれることを確認）にも同じ1行。queue.csv は空欄0（ouchipro done55/skip39・osouji.support done34/skip152）＝今夜作る語なし。次の競合3案（matchru・odakyu・kuraberu＝いずれも解説語中心）は選定待ち 1577295830694498436
- noindex 本番確認（12/2 09:1x ?cb=）: index 対象外の provider 3頁（duskin-1333125・honpo-19253・duskin-1635418）とも 200・`noindex, follow`／PROVIDER_EXTRAS 66店から2頁（duskin-1351440・honpo-15533）は `index, follow`／トップ・/areas/・/areas/tokyo/・/areas/osaka/・/areas/tokyo-shibuya/ は 200・`index, follow`・canonical 自己参照／/guide-detail/washer-lifespan/ 200・index。sitemap.xml 503 URL（provider は66件）。robots.txt は / を Allow（noindex がクロールで見える）。X-Robots-Tag ヘッダなし
- 本舗 判断待ち2店（触らない）: 公式店舗ページ 21194 高崎片岡店・21253 堺鉄砲町店とも 12/2 09:19 も 404（対照 21064 は 200）。公式一覧にも無し＝高崎市 /shop/kanto/gunma/10202/ 7店（15232・17979・18633・19751・20786・20888・20902）・堺区 /shop/kinki/osaka/27141/ 2店（19291・19462）。当サイトは2頁とも 200 のまま（noindex 対象＝PROVIDER_EXTRAS 外）

### 2026-12-02 提携済み・未設置リンクの設置（MediaXAI 指示①・PLACE-BRIEF）（6226296f）
- /review/nac-duskin/ に afb 14759（DUSKIN・ナック ダスキン事業部・3,300円）、/review/r-maid/ に RT 14496（アールメイド申込・1,320円）を extraAffiliates で追加。既存 felmat（ナックダスキン 1,691円・アールメイド 契約 2,115円）はメインのまま。小見出しは新フィールド extraAffiliatesHeading（未指定は従来の「時間パックで申し込む場合」）。
- 計測リンク（script 除外 HTML）696→698・他の数は不変。本番 ?cb= 確認済み。Indexing 未送信。
- 置かなかったもの: A8 カジタク エアコン（2,000円 < felmat 7184 2,200円・設置済み）／A8 おそうじニコッと（4,500円・サイト内に紹介ページ無し＝置き場所なし。新しい /review/ ページは判断待ち）。
- 判断待ち: ナックダスキンは afb の単価（3,300円）が felmat の約2倍＝同一案件ルールならメインCTAを afb に差し替える案件。

### 2026-12-03 0:00 受け皿強化: オン・キレイユ・清風・フォーエル（11/23 強化分の10日明け・22c3148d）
- 公式 12/3 生HTML: オン（トップ・キャンペーン一覧・年末・料金一覧・エアコン・空室）／キレイユ（トップ・風呂釜洗浄・U-NEXT）／清風（トップ・料金一覧・キャンペーン・壁掛け・FAQ）＝食い違いなし。フォーエル（トップ・キャンペーン・ac・よりどり・qa・area・空室・初めて・流れ）＝早割（11/24申込）終了→大掃除「遅割」（3点30,000/4点38,000/5点43,000円・申込 11/25〜2027/2/28・2027/1/4以降施工・12月施工対象外）、トップ/キャンペーンの追加料金の文言・実績表記（「2001年から」）が変わっていたので facts/reviewPoints を訂正（/guide-detail/trouble-cases/ にも波及）
- 追加: AIRCON_MULTI_COMPARE（清風・オン・フォーエル・アールクリーニング、2台/3台合計は当サイト計算・アールの「価格凍結宣言 12月10日まで」を注記）を seifu/on/four-l、BATH_PIPE_COMPARE（キレイユ・オン・アール 14,300・本舗 22,000）を kireiyu。seifu に2台料金FAQ、kireiyu に長岡店の店舗お知らせ
- quickAnswerCheckedAt のみ 12/3（confirmedAt は他ページの表に波及するため据え置き）。sitemap lastmod 5（4頁＋trouble-cases）
- Yahoo!「フォーエル ハウスクリーニング 口コミ」で初めて競合3件（xs951442.xsrv.jp/4l・realestate-it.co.jp/4l〔2024-05〕・house-cleaning.heteml.net/4l〔2024-08〕）。他3社の語は 11/23 と同じ（キャッシュ）
- out: 本文が変わったのは対象4頁＋trouble-cases のみ（ほかの差分は 12/2 0be5166b の ASP 差し替え分）。precheck 全項目OK・計測リンク href 848（対象4社の felmat ID の本数は不変）。本番 00:16 ?cb= で4頁とも新内容

### 2026-12-03 朝ルーチン: GSC 日別の追記・本舗 判断待ち2店の公式404確認・仙台4区 路線文の照合状況（サイトは不変）
- GSC 日別（12/3 09時台・dataState=all）を workspace/growth/cleaning-gsc-drop-20261128.md に追記: 11/22 以降 1日 16〜38 表示・平均 38〜72位で横ばい、確定最新 12/1 は 28 表示・1 クリック・56.6位（12/2 は速報 4）。7日 11/19-25 1,971 → 11/26-12/2 152。12/1 の provider noindex・12/2 の guide-detail 停止の効果はまだ判断できない
- 本舗 判断待ち2店（触らない・12/4 に既定案「外して301」）: 公式店舗ページ 21194 高崎片岡店・21253 堺鉄砲町店とも 12/3 09:19 も 404（対照 21064 は 200）。公式一覧にも無し＝高崎市 /shop/kanto/gunma/10202/ 7店・堺区 /shop/kinki/osaka/27141/ 2店（12/2 と同じ顔ぶれ）。当サイトは2頁とも 200
- sites.md の「泉区路線文 訂正→宮城野・若林・太白・青葉も照合」は既に済み（宮城野・若林 99de27e2 11/15・太白・青葉 09769562 11/16＝いずれも仙台市資料の出典つき）。今日の変更なし

### 2026-12-03 回復プラン step1・2（growth/cleaning-recovery-20261203/PLAN.md・pages.tsv）
- step1: verdict=noindex の72頁（エリア55＝店舗3店以下かつ落ちる前の表示10未満・guide-detail 11・company/1〜6）に `robots: { index: false, follow: true }`（fe8638ec と同じ方式。エリア/guide は各 page.tsx の metadata、company は [id]/page.tsx の generateMetadata）。頁・内部リンクは不変（トップ・/areas/・/guide/ は全件の一覧なのでそのまま）。sitemap 503→431
- step2: 地域説明の出典のない全国級の最上級表現を削除（あべのハルカス日本一高い・熊谷日本一暑い3か所・四天王寺日本最古・名古屋港日本最大・東京日本最大/業者数全国最多・千代田日本最大のビジネス街2か所・名古屋駅日本有数/1日100万人・博多駅九州最大/1日40万人・中華街日本最大級・横浜駅日本有数3か所・弘明寺横浜最古）。地方単位の「北海道最大の都市」等は残した。名古屋 千種/名東/昭和の「口コミ評価3.5以上、研修期間50日以上の業者をおすすめ」削除。nagoya-kita の本舗表を「公式評価 4.77（32件）」表記に（kobe-kita の表は同じ旧表記のまま＝未対応）
- out: robots が変わったのは72頁のみ・provider noindex 3,443 不変・計測リンク 1,392→1,392・表示が変わった index 頁は13頁のみ・precheck 全項目OK。d10316e9 → 本番 ?cb= 確認・GSC sitemap 再送信・Indexing API 10件（修正した index 頁のみ）
- 戻すとき: 66 page.tsx と company/[id]/page.tsx の robots 行を消し、sitemap に72行を戻す

### 2026-12-03 回復プラン step3 第1弾（エリア30頁・6eee0965）
- 対象 = growth/cleaning-recovery-20261203/citydata/targets.tsv の30頁（静的23・[pref] 動的7）。11社の「おすすめ業者比較」表・「おすすめ業者詳細／各業者の詳細」・出典のない「料金相場」節を削除（scripts/apply-area-coverage.py）、FAQ の「8,000円〜15,000円…が相場」20頁は表から計算した公式料金の幅＋表への導線に置換
- 新部品 app/components/AreaCoverageTable.tsx（データ app/data/areaCoverage.json＝scripts/gen-area-coverage.py が scripts/citydata/*.tsv から生成。データの無い slug は何も出さない＝次のバッチは BATCHES と TSV を足して再生成＋apply を再実行）。「◯◯で依頼できる業者（各社公式で確認）」表（対応・出張費・エアコン/浴室/キッチン・確認日・出典）＋対応エリア外の社名＋「◯◯の店舗データ（当サイト集計）」
- 表示の決まり: 110番は公式ドメイン確認まで除外／本舗=店舗あり・ユアマイスター/ミツモア=掲載あり・CaSy の全国一文=全国対応の記載／ナックダスキン・アールクリーニングの×=要問い合わせ（アールは出張料金3,000円〜の注記）／並び=○→店舗あり等→○一部→要問い合わせ、区分内は壁掛けエアコン税込の安い順（ワンヒッターは12月加算後14,080・ミガクるは単独料金なしで後ろ）
- 公開直前の公式再確認（12/3 18:5x 生HTML）: アールクリーニング 10,780/19,800/18,700・「価格凍結宣言 12月10日まで」→ 12/11以降に再確認要。ワンヒッター 10,780/18,480/18,480・12月 +3,300
- partners.ts ダスキン area の「料金表は都道府県によりS・A・Bの3区分」→ 主要メニューは全国同額・S/A/B はハウスワイド/フロア等（表示が変わったのは review 2・ranking 5・services 3）
- out: 本文が変わったのは41頁のみ・precheck 全項目OK・noindex 3,524 不変・計測リンク href 1,392→1,392（対象30頁は前後とも0）・sitemap lastmod 40（2026-12-03）。本番 ?cb= 30/30・sitemap 再送信・Indexing API 30/30

### 2026-12-05 回復プラン②（MediaXAI「回復の道筋進めて」）: サービス詳細10頁・ガイド21本に各社の公式料金表、店舗18頁に公式照合の事実（1デプロイ）
- 元データ: scripts/svcprice/prices-A.tsv・prices-B.tsv（25社×19サービス・各社公式の料金ページを 12/5 確認・offered/price/条件/注記/出典URL）→ `scripts/gen-service-prices.py` → app/data/servicePrices.json。最安・中央値・最高は税込額が読め単位指定のない行が3社以上のサービス（壁掛け/お掃除機能付き/浴室/キッチン/レンジフード/トイレ/洗面所）のみ。110番は除外
- 部品 app/components/ServicePriceTable.tsx（SERVICE_PRICE_KEYS＝サービス名→キー、GUIDE_PRICE_KEYS＝ガイド slug→キー）。ServiceDetailContent の「料金相場の目安」（出典なしの幅）を置換。DiyGuideArticle は大手3社表の下に追加（21本。壁紙・玄関は該当キーなし）
- 公表3社未満のサービスは無し（最少 カーペット5社）→ services-detail の noindex なし
- provider: providerExtras に localFact（同じ市の他店との違い・公式照合）17店、評価/件数を 12/5 公式値に、honpo-20147 の電話を本部番号に、honpo-17888 甲府大里（公式404）の extra を削除＝noindex（sitemap から削除）
- sitemap lastmod 2026-12-05: 38（services 10・guide 21・provider 7）＋18。precheck 全項目OK。6a706589

### 2026-12-05 朝ルーチン: 公式404の本舗2店（高崎片岡・堺鉄砲町）を掲載から外し 301（12/4 宣言の既定案）（017a3007）
- 公式再確認（12/5 09:20 生HTML・UA 指定なし）: 店舗ページ 21194 高崎片岡・21253 堺鉄砲町とも 404（対照 21064 は 200）。一覧にも無し＝高崎市 /shop/kanto/gunma/10202/ 7店（15232・17979・18633・19751・20786・20888・20902）・堺区 /shop/kinki/osaka/27141/ 2店（19291・19462）。復活した店なし
- 手順は 3a4681f1 と同じ: providers.json から削除、_redirects で 21194→/areas/takasaki/・21253→/areas/sakai/ 301。HONPO_HUB_NOTE 1,861→1,859。areaMap 再生成（takasaki 13→12・sakai 25→24・gunma 52→51・osaka 254→253）。高崎市・堺市ページの本舗照合「当サイト8店/13店・◯◯店は…」→「7店とも一致」「12店とも一致」・storesNote 削除
- 件数: 全 3,509→3,507店・本舗 1,861→1,859。out 3,955→3,953 HTML・本文が変わったのは60頁（index 49）・sitemap 430 URL 不変（2店は noindex で元々除外）・lastmod 49（2026-12-05）。precheck 全項目OK。push 09:23 → CF 反映 09:3x（約15分）→ 本番 ?cb= で2店 301・TOP/brand/高崎/堺/群馬/大阪/ranking に旧店名・1,861・3,509 が0件・TOP 新値6件・brand 18件・sitemap 430。Indexing API 未送信
- trust-audit 12/5: cleaning は NG 0・要確認は C9「guide-detail/2：34URL中 表示あり 21%」のみ＝変更なし（12/2 から guide-detail 新規作成は一時停止・回復プランで観測中）

### 2026-12-05 回復プラン①の残り: 186エリアを各社公式の対応状況表に作り直し（3999ee3e）
- 対象 targets2.tsv（186＝区120・市36・県30）。25社の対応・出張費・料金を 12/5 に各社公式で確認（raw2・調査は5グループ並列）→ coverage.tsv に追記（計 216エリア×26社）
- gen-area-coverage.py に BATCHES "2026-12-05"（targets2.tsv）・targets2 のラベル・エリアの checkedAt＝行の確認日の最小値。apply-area-coverage.py で page.tsx 157頁を置換、[pref] の29県は AreaCoverageTable が自動で描画
- store-summary.tsv: 186行追加＋既存行を最新 providers.json で再計算（12/3 以降の掲載外し分・計16行更新）。店舗を外したら store_summary(2).py を再実行して差し替える
- アールクリーニング: 2台目以降 9,345→8,800円（税込9,680円）・エアコン9,800円は12/10受付までの特別価格（通常19,350円）を既存30エリアにも注記 → 12/11 に再確認
- out: 216エリアすべてに表・旧見出し（おすすめ業者比較／各業者の詳細／料金相場）0・noindex 0・計測リンク数は本番と同じ。precheck 全項目OK。sitemap lastmod 216

### 2026-12-06 朝ルーチン: 仙台市4区の路線文は公式と一致（変更なし）・月次の業者キャプチャ（12/1 分が未実施）を16社だけ撮り直し
- **路線文**: 宮城野区（仙台市「宮城野区の概要」原文「JR東北本線とJR仙石線が区内を横断し…仙台駅東地区では地下鉄東西線の開業」）・若林区（同「若林区の概要」：区北部が東西線沿線、荒井駅・卸町駅・六丁の目駅・薬師堂駅）・太白区／青葉区（「区ごとの地域づくりの方向性」PDF：南北線の南・東西線の西の始発駅とJR東北本線、地下鉄・JR長町駅周辺／仙台駅中心・国道48号とJR仙山線が東西）を 12/6 に読み、本番の文と全て一致＝変更なし（泉区は 11/14 済）。
- **キャプチャ（12/6）**: 個別に日付を出す16社（migxl・on・kireiyu・seifu・nac-duskin・four-l・osouji-labo・r-cleaning・cleancrew・r-maid・casy・yourmystar・onehitter・heart-cleaning・minimaid・meetsmore）を撮り直し captured_at 2026-12-06。🚨 撮影は /tmp の cap.mjs 改変版（偽 UA を外し `--use-mock-keychain`・計測ドメインを Network.setBlockedURLs で遮断）。**おそうじ本舗は UA 偽装なしだと CloudFront 403（2回）＝取得不可・回避していない**。本舗は共通日付（capture-date.ts の SHARED_DATE_SLUGS＝11社の最大日）に入っているため、共通11社は撮り直さず 11/1 のまま（1社でも更新すると本舗の 11/1 画像に新しい日付が付く）。110番は公式ドメイン未確認のため対象外。目視で全枚ブロック画面・ポップアップなし。out: 計測リンク href 750→750・precheck 全項目OK。
- ⚠️ リポの cap.mjs / cap-click.mjs はまだ偽 UA を付ける。本舗を含む共通11社の扱い（UA の扱い・本舗だけ別日付にするか）は判断待ち。

### 2026-12-07 0:00 受け皿強化: 110番・キャットハンド・町のハウスクリーニング屋さん・お掃除マスター（11/27 更新分の10日明け・aa30d6fa）
- 公式 12/7 生HTML（UA 指定なし・2.5〜3秒間隔）: 110番 hoycambiomibombilla.com（トップ・/price/・/flow/・/faq/・/comparison/。/company/ は robots Disallow）／キャットハンド smile-cathand.com（robots.txt 200 に回復＝11/29 の 403 解消。トップ・/plan/・/kodawari/single/・/faq/・/flow/）／machino-housecleaning.com（トップ・/faq/・/service/air-conditioner/・/company/）／osoji-master.info（トップ・/service/・/question/）＝料金・エリア等の既存記載は4社とも食い違いなし。110番の「東証上場企業運営」表示は 12/7 も残る
- 追加（partners.ts の当該4社のみ）: 110番＝extraTables 2（合いにくいケースと代わりのページ／相談前に整理すること）・FAQ 2／cathand＝一人暮らし応援・単身特別プラン（prices 末尾）・家事代行5社比較（MINIMAID_KAJI_COMPARE の行を流用）・FAQ 5／machino＝利用の流れ表・facts 3（2台目は同日割引・立会い精算は本人・画像のみの表示）・fitFor に合いにくい条件・FAQ 2／osoujimaster＝FAQ 3。machino・osoujimaster の「同じメニューの公式料金」比較は新しい keyPriceCompare（KEY_PRICES と peers の confirmedAt から生成・ファイル末尾で extraTables に追加。KEY_PRICES には足していない＝他社ページの comparePeers 不変）
- 波及させないため据え置き: confirmedAt（タイトル【11月確認】）・prices 先頭/note・cancel・guarantee・reviewPoints。quickAnswerCheckedAt のみ 12/7。sitemap lastmod 4頁のみ 2026-12-07
- out: 4頁以外（/review/・/scene/moving-aircon/・guide-detail 4本・/services/aircon/・TOP・他 review 4頁）は本番と本文一致。計測リンク href/1x1 は4頁とも前後同数。precheck 全項目OK。push 00:14 → 本番 00:17 ?cb= で4頁とも build と一致・sitemap 4件 12-07。Indexing は親がまとめて送信
- 差分メモ: workspace/growth/ukezara-serp/2026-12-07/cleaning.md

### 2026-12-10 朝ルーチン: キャプチャの既定案A（12/6 宣言）＝おそうじ本舗だけ個別日付・共通10社を撮り直し（860800f4）
- **capture-date.ts**: SHARED_DATE_SLUGS から osoujihonpo を外した（10社）。`CAPTURE_DATE_JA`（エリア216頁・StoreShotNote のまとめ注記で使用）は本舗の日付が違うとき「2026年12月10日、おそうじ本舗は2026年11月1日」と併記。1社分の出典（TOP の大手ブランド3枠・services の COMPANIES 行・/company/[id]/）は新しい `captureDateJaFor(slug or 画像パス)` で各社の captured_at。エリア頁のファイルは触っていない（別セッションの回復作業と重ならないように）
- **撮影（12/10 09:29〜09:31）**: /tmp/cl1210/cap.mjs＝リポの cap.mjs から `--user-agent` と `Network.setUserAgentOverride` を外し、`--use-mock-keychain --password-store=basic`・計測ドメイン（felmat/a8/moshimo/rentracks/afi-b 等）を Network.setBlockedURLs で遮断。共通10社（kajitaku・osoujikakumei・duskin・tokyogas・bears・sanikleen・osoji-master・azuma・kurashi-saison・edion）は全社取得・目視でブロック画面/ポップアップなし。duskin・sanikleen・osoji-master は webp が前回とバイト一致（見た目の変化なし）。captured_at は10社とも 2026-12-10
- 本舗は撮っていない（既定案どおり 11/1 のまま）。参考：12/10 09:29 に curl（既定 UA）で https://www.osoujihonpo.com/ が 200（12/6 は CloudFront 403）＝次の月次で偽 UA なしの撮影を試せる
- out: 計測リンク 1,890→1,890・precheck 全項目OK・noindex 3,523。sitemap は変えていない（画像の日付だけの変更）。リポの cap.mjs / cap-click.mjs の偽 UA は未修正（月次の手順変更は別途）
- 点検 C3（/review/minimaid/「1時間あたりに直した料金（当サイト計算）」）: 公式料金表 12/10 の 8,712・13,035・10,428・18,810・16,830・20,790 円と一致し、割り算も正しい（4,356・5,214・5,214・6,270・5,610・6,930）＝計算方法の明示で体験の主張ではない＝誤検知（変更なし）

### 2026-12-11 朝ルーチン: アールクリーニング エアコン特別価格の期限 12/10→12/20 を全掲載箇所に反映・2台目以降 10,280→9,680円に是正／既定案A（12/7 分）sitemap-noindex.xml を送信（8dd66b5f）
- **公式（12/11 10:1x 生HTML・UA 指定なし）**: /air-conditioner/ ＝「12/20 までの受付！通常価格 19,350円が特別価格 9,800円（税込10,780円）」・2台目以降 8,800円（税込9,680円）/台・お掃除機能付き 通常24,750→特別17,000円（税込18,700円）・12月限定 室外機 4,510円（通常8,800）・ドレンホース 2,530円・防虫キャップ 1,650円。トップ＝各メニューを「今だけ感謝価格」で通常価格と併記（埋込 21,780・浴室 19,800・キッチン 18,700・レンジフード 17,600・トイレ/洗面 12,100・フロア 24,640〜・窓 13,200・ベランダ 18,700）。「価格凍結宣言 12月10日まで」の表示は無し。/in-air-conditioner/（1・2方向 通常29,980／4方向 32,780）・新春早割 2027（11/16 掲載・内容同じ）
- **直した所**: coverage.tsv アール216行（条件の 12/10→12/20・checked_at 2026-12-11）→ gen-area-coverage.py（RCLEAN_FREEZE を「12月20日までの受付の特別価格…12月21日以降は公式で」に）・prices-B.tsv 2行 → gen-service-prices.py、partners.ts の AIRCON_MULTI_COMPARE（アール行＝特別価格 10,780・2台目以降 9,680・2台/3台 20,460/30,140・お掃除機能付き 18,700 で2台目以降は記載なし、注記）・/review/r-cleaning/（エアコン料金行・埋込/キッチン/ベランダの注記・オプション行・facts・FAQ 2問・checkBefore・quickAnswer〔quickAnswerCheckedAt 12/11〕・meta・reviewPoints）・KEY_PRICES。confirmedAt は 12/1 のまま（まとめ割・PayPay 等は 12/11 未再確認＝本文に「12月1日の確認時」と明記）
- **既定案A（12/7 分・12/10 宣言）**: public/sitemap-noindex.xml＝out の noindex 店舗 3,442 URL（lastmod 2026-12-01）。sitemap.xml・robots.txt には載せていない（precheck は sitemap.xml だけを見る）。GSC sc-domain に送信＝12/11 01:27Z 取得・submitted 3,442・errors 0。sitemap.xml も再送。Indexing API 3本（areas/kawasaki・kanagawa・tokyo＝落ちる前の表示上位・今回の変更頁）。saitama 等は未送信。**インデックスから消えたのを URL 検査で確かめたら（目安 2〜4週）sitemap-noindex.xml を外して GSC から削除する**。店舗を外した/戻したら ni リストを作り直す
- out: 旧表記（12/10までの受付・価格凍結宣言・2台目以降10,280）0件・新表記 224頁・計測リンクは変更頁で本番と同数・precheck 全項目OK・sitemap lastmod 224頁 12-11。本番 10:27 ?cb= で確認

### 2026-12-13 朝ルーチン: 点検 C3（/review/minimaid/「1時間あたりに直した料金（当サイト計算）」）を公式料金表で再確認＝誤検知・計算の確認日を 12/13 に
- 公式 https://www.minimaid.co.jp/service/price/（12/13 09:1x・curl 既定UA・200）で、カジュアル2時間 8,712・お試し2時間 10,428・プレミア2時間30分 13,035・エグゼクティブ3時間 18,810・お気軽スポット3時間 月1 16,830／3回 18,414／1回 20,790・交通費990・割増 264/528 円を確認＝12/10 から変更なし。割り算 4,356・5,214・5,214・6,270・5,610・6,930 も一致。料金表の他の掲載値（ハウスクリーニング 12,100/20,900/27,500/16,500/6,600/18,500・ミニメイドサービス 28,116/29,304/32,472/21,120/33,000/26,400・整理ing 6,050/3,300・お料理 15,246/2,178）も全て一致
- 変更: partners.ts の当サイト計算の注記を「2026年12月13日確認の料金表から計算。料金表の各金額は12月10日から変更なし」に（confirmedAt・quickAnswerCheckedAt は FAQ・打ち合わせ等を再確認していないため 12/10 のまま）。precheck 全項目OK・計測リンク（/review/minimaid/）2→2

### 2026-12-14 朝ルーチン: アールクリーニングのまとめ割・PayPay を公式で再確認（まとめ割は表示なしが続く・PayPayスクラッチくじは掲載継続）／GSC 日別 12/13 まで追記
- **公式（12/14 09:2x・curl 既定UA）**: トップに「PayPayスクラッチくじ開催中！1等は全額還元（2026年11月20日〜12月27日）」バナー＝お知らせ news/detail.php?slug=paypay_scratch_202611（2026.11.10 掲載）：対象は 11/20 以降に作業したエアコンクリーニングの代金を作業完了後に本人確認済み PayPay 残高・PayPay クレジットで払う（200円以上ごと）。まとめ割は トップ・/sitemap/ とも「まとめ割」「500円引」0件（12/11・12/12 に続き表示なし）。支払い方法（/process-request/：現金・カード6ブランド・PayPay ほか QR 8種・一部対象外あり／/qa/）・エアコン「12/20 までの受付」特別価格 10,780・2台目以降 9,680 は 12/11 と同じ
- **直した所**: partners.ts の r-cleaning facts（PayPay 行に掲載日・エアコンクリーニング対象・12/14 も掲載）・FAQ「いまキャンペーンや割引はありますか？」（PayPay は 12/14 も掲載・まとめ割は 12/14 も表示なし）・まとめ割の price note と quickAnswer に 12/14 を追記。confirmedAt は 12/11 のまま（全ページは再確認していない）
- out: precheck 全項目OK・計測リンク（/review/r-cleaning/）4→4（本番と同数）。ビルドは共通ロック下（09:19:12→09:19:54）。GSC 日別は workspace/growth/cleaning-gsc-drop-20261207.md に 12/14 追記（本番は不変）

### 2026-12-15 朝ルーチン: 点検 C3（/review/pinay/ 申込みの流れ）を公式で再確認＝誤検知・流れ欄に確認ページと 12/15 を明記／GSC 日別 12/14 まで追記
- **公式（12/15 09:1x・curl 既定UA・200）**: /price/regularplan/・/price/firstplan/ の「ご利用の流れ」＝問い合わせ→担当コンシェルジュ（日本人）から電話/メールで提供可能な曜日・時間を連絡→「コンシェルジュと担当スタッフの２名でお伺いし、初回お試しプランを体験いただきます」（お試しなしで定期契約も可）→契約・サービス開始。/faq/「原則開始ご希望日の前日までにお申し込み」・プライムアウトレット「スタッフの定期サービスの合間の空き時間を利用し限定スケジュールで販売」「スタッフの指名はできかねます」・/price/outlet/ 予約カレンダー→クレジットカード決済（電話予約不可）＝本番の文と全て一致。C3 は公式の利用手順の要約で当サイトの体験の主張ではない＝誤検知。⚠️ トップの「家事代行サービス依頼の流れ」は HTML コメントアウトされていて表示されない（出典は定期プラン・初回お試しプランの頁）
- 変更: partners.ts の pinay flow 末尾に「各ページ『ご利用の流れ』とよくあるご質問の記載で、12/15 の確認でも同じ内容」を追記（confirmedAt は 12/14 のまま）。料金（4,290〜・5,000・5,170・1,650〜・510・29,920・60,071 等）も 12/15 の公式と一致。precheck 全項目OK・計測リンク（/review/pinay/）12→12
- thin-audit の 🚨 は URL 数の急減ではなく GSC 表示の急落（11/22〜・既知）。sitemap は 430→432（review +2）で 12/11 の noindex 分は sitemap.xml に元々含まれない。sitemap-noindex.xml は残す

### 2026-12-17 朝ルーチン: 🚨アールクリーニング エアコン特別価格が下がった（1台目 10,780→9,680円・2台目以降 9,680→9,350円）を全掲載箇所に反映・室外機 4,500→4,510円（prices-B）／点検 C3 /review/minimaid/ は誤検知／GSC 日別 12/16 まで追記
- **公式（12/17 09:2x 生HTML・curl 既定UA・200）**: /air-conditioner/「12/20 までの受付！通常価格19,350円(税込)が特別価格 8,800円(税込9,680円)」・1台目 9,680円・2台目以降 8,500円(税込9,350円)/台・お掃除機能付き 通常24,750→特別17,000円(税込18,700円)・12月限定 室外機 4,510円(税込)。トップの「今だけ感謝価格」もノーマルエアコン 9,680円・埋込 21,780・レンジフード 17,600・キッチン 18,700・浴室 19,800・トイレ/洗面台 12,100（quickAnswerCheckedAt 12/17）
- 直した所: coverage.tsv アール216行（aircon・条件・checked_at 2026-12-17）→ gen-area-coverage.py（RCLEAN_FREEZE の確認日 12/17）、prices-B.tsv 3行（aircon_wall・aircon_auto の確認日／aircon_outdoor 4,500→4,510）→ gen-service-prices.py（aircon_wall の最安 9,800→9,680）、partners.ts の AIRCON_MULTI_COMPARE（2台/3台 19,030/28,380）・/review/r-cleaning/（料金行・note・FAQ・checkBefore・quickAnswer・meta・表）・KEY_PRICES。12/11 の旧値は「12月11日の確認時は…」として履歴に残した。エリア表は価格順のため70エリアで並びが変わる
- out: アールの旧値 0 件・新値 221 頁＋guide-detail 4本（計 225 頁の sitemap lastmod 12-17）。precheck 全項目OK・計測リンク（r-cleaning 2・services/aircon 27 ほか）本番と同数
- 点検 C3 /review/minimaid/（当サイト計算）＝公式料金表 12/17 と全値一致・割り算も一致＝誤検知（変更なし）。GSC 日別は workspace/growth/cleaning-gsc-drop-20261207.md に 12/16 まで追記（7日 141 表示・51.3位・戻りなし）

### 2026-12-18 朝ルーチン: GSC 日別 12/17 まで追記（戻りなし）／🆕 もしも「おそうじニコッと」提携承認（12/17）を受けて公式サイトの料金・対応エリアを再確認＝/review/osouji-nikotto/（12/14 A8 で掲載済み）の値と一致（サイトは不変）
- GSC 日別は workspace/growth/cleaning-gsc-drop-20261207.md に追記（12/16 15 表示・53.8位、7日 12/10-16 135・1・53.4位＝前週比 −17%）。観測〜12/23・sitemap-noindex.xml は残す・アールは 12/21 以降
- **おそうじニコッと公式（osoujinikotto.site・12/18 09:1x・curl 既定UA・200）**: トップ・/service/nikotto-plan/＝ニコッとプラン 25,100円（税別）/27,610円・サンキュープラン 39,000円/42,900円・追加料金なし・出張費/見積もり無料／単品 /service/ エアコン 11,000円〜（お掃除機能付き +5,500・業務用 27,500/33,000/27,500）・浴室 16,500円〜（オプション6種）・キッチン/トイレ/洗面所 11,000円〜（税込）／/area/＝47都道府県すべて掲載・/faq/「全国の加盟店がそれぞれの地域を担当」／/tokushoho/＝NIKOTTO株式会社（旧 Sun-Light-Group）・追加料金なし・施工前キャンセル原則無料・支払いはサービス提供後に現地＝partners.ts と全て一致。/for-business/ の掲載基準（実在と事業内容・所在地・事業内容の公開・特商法表記）も満たす。特設ページ osoujinikottolivelife.com は今日は応答なし（HTTP 000）で未確認。キッチンのオプション「キッチン収納内部・表面 3,300円」が partners.ts の note に無い（記載漏れ・今日は観測期間のため未追加）。/service/nikotto-plan/ の「業界最安値に挑戦中」は裏付けが無いので引用しない。もしものリンクコードはログインが要るため未設置（A8 のリンクのまま）

### 2026-12-19 朝ルーチン: GSC 日別 12/18 まで追記（戻りなし）／アールメイド公式は 09:2x も 503（受け皿の申し送りは据え置き）／点検 C3 /review/pinay/ は誤検知（サイトは不変）
- GSC: 12/17 7 表示・50.0位（前週同曜日 12/10 と同数）、7日 12/11-17 135・1・54.7位（前週 150 比 −10%）。workspace/growth/cleaning-gsc-drop-20261207.md に追記。観測〜12/23・sitemap-noindex.xml は残す
- アールメイド: r-maid.com→www.r-maid.com が HTTP 503「ただいまメンテナンス中です」（0:00 受け皿に続き 12/19 09:2x も）。/review/r-maid/ のシニアサポート 2時間 9,020円 vs 9,680円 等は照合不可＝据え置き
- 点検 C3 /review/pinay/「コンシェルジュと担当スタッフの2名が訪問し初回お試しプランを体験」＝公式 /price/firstplan/「ご利用の流れ」（12/19・curl 既定UA・200）の「コンシェルジュと担当スタッフの２名でお伺いし、初回お試しプランを体験いただきます」の要約。「定期サービスの合間の空き時間を使った」も公式 /faq/ の文どおり＝誤検知（変更なし）

### 2026-12-20 朝ルーチン: GSC 日別 12/19 まで追記（戻りなし）／アールメイド公式が復旧（200）＝受け皿の🚨候補 シニアサポート 2時間は公式と一致（サイトは不変）
- GSC: 12/18 16 表示・55.8位（前週同曜日 12/11 の 26 比 −38%）、7日 12/12-18 125・1・56.4位（前週 148 比 −16%）。workspace/growth/cleaning-gsc-drop-20261207.md に追記。観測〜12/23・sitemap-noindex.xml は残す
- **アールメイド公式（www.r-maid.com・12/20 09:3x・curl 既定UA・200）**: /service/senior/＝毎週 2時間（1回￥9,020）×4＋移動費 40,480円・3時間 12,870・4時間 17,160／月2回 2時間（1回8,580円）19,360円＝partners.ts と一致（12/18 受け皿の「9,020 vs 9,680」は競合間の食い違い。公式 /service/ 一覧のシニア欄は「2時間 7,800円＋交通費1,000円＋税＝9,680円」でベーシックと同じ表示＝公式内で一覧と個別頁が食い違う。自ページは個別頁の値のまま）。/service/basic/（8,580・10,725・12,870・17,160・38,720/47,300/55,880/73,040・月2回 19,360/23,650/27,940・鍵預かり 1,100）・/service/ 一覧（ベーシック 9,680・プレミアム 14,520・まるっと 16,940・オフィス 9,020・片付け 19,250）も一致
- 受け皿の申し送りのうち公式で確かめられたもの: 「作り置き」＝/service/ の献立サービス「４～５日分のお料理をまとめてお作りし、冷凍・冷蔵保存で作り置き」・/faq「冷凍は2週間を目安・冷蔵は当日〜3日以内」（自ページに未記載＝次の受け皿で追加可）。公式に無いもの: 「ちょこっと水回りお手伝いコース」・自費介護（/faq は「介護やベビーシッターなどの専門的知識が必要な作業」はお受けできないと記載）・最低契約期間（6ヶ月）・年末年始のお知らせ・外注なし＝書かない。観測期間のため今日は頁を変えていない

### 2026-12-22 朝ルーチン: GSC 日別 12/21 まで追記（戻りなし）／点検 C3 /review/pinay/ は誤検知（サイトは不変）
- GSC: 12/20 13 表示・53.7位（前週同曜日 12/13 の 25 比 −48%）、7日 12/14-20 116・1・52.8位（前週 134 比 −13%）。workspace/growth/cleaning-gsc-drop-20261207.md に追記。観測〜12/23・sitemap-noindex.xml は残す
- 点検 C3 /review/pinay/「コンシェルジュと担当スタッフの2名が訪問し初回お試しプランを体験」「定期サービスの合間の空き時間を使った」＝公式 pinay.jp /price/firstplan/・/faq/（12/22 09:4x・curl 既定UA・200）の申込みの流れと FAQ の要約（体験するのは利用者）＝誤検知（変更なし）

### 2026-12-23 朝ルーチン: GSC 観測の最終日（本番は変更なし）
- GSC: 12/21 33 表示・54.7位、7日 12/15-21 117・1・48.9位（前週 143 比 −18%）＝表示は戻っていない。URL 検査（12/7 と同条件の24本）: noindex 店舗 12本中5本が再クロールされ5本とも除外済み（12/7 は 0本）・作り直しエリア 12本中9本が再クロール（12/7 は 2本）。未クロールは kanagawa・saitama・hyogo（10月のまま）
- 無作為の抜き取り: noindex 店舗 50本中17本が除外済み／エリア 25本中15本が未登録で、15本とも作り直し後のクロールなし。12/5 以降に読まれた6本はすべて登録
- 詳細と A/B（A 1/13 まで観測延長＋未クロールのエリアに Indexing 1日10本〔推〕／B 未登録エリアを noindex）は workspace/growth/cleaning-gsc-drop-20261207.md。sitemap-noindex.xml は残す
- thin-audit の 🚨 は急落判定の継続。12/24 から平均の窓が 11/22 以降だけになり消える見込み（回復ではない）

### 2026-12-24 朝ルーチン: /review/osouji-nikotto/ キッチンのオプション「収納内部・表面 3,300円」を追記／点検2件は誤検知／アールクリーニングの期限を確認
- **おそうじニコッと公式（osoujinikotto.site・12/24 09:2x・200）**: /service/kitchen-cleaning/＝壁面 3,300・天板 1,100・収納内部・表面 3,300・魚焼きグリル 5,500・床面 3,300〜（広さによる）。他メニュー（エアコン・浴室・トイレ・洗面所・2プラン）と特商法の金額も partners.ts と一致。⚠️ 特設ページは osoujinikottolivelife.com（www なし）だと名前解決できず、**www.osoujinikottolivelife.com は 200**（12/18 の「応答なし」はこのため）
- 点検: /provider/honpo-21429/ C5＝「公式クチコミ 0件（2026-11-07 時点）」を件数・確認日・出典つきで本文に掲載。/review/minimaid/ C3＝公式の時間別料金を時間で割った値で計算の元も明記 → どちらも誤検知
- アールクリーニング（r-cleaning.com/air-conditioner/ 12/24）＝「12月31日までの受付」9,680円・2台目 9,350円・お掃除機能付き 18,700円（税込）。金額は同じで期限だけ延長。「12月20日までの受付」の一括置換の対象は app/data/areaCoverage.json（216件＝エリア216頁）と app/data/servicePrices.json（2件＝guide-detail 3頁）。partners.ts の記述は履歴として日付つき＝置換しない

### 2026-12-24 12:00 成長ルーチン: /brand/osoujihonpo/・/review/pinay/・/review/osouji-nikotto/ の受け皿強化＋/company/4/ 東京ガスの訂正（すべて公式 12/24 確認）
- おそうじ本舗: 年末年始の電話窓口（12/26 17時 最終受付〜1/4 9時再開・/info/news/2026-1217-01/）、大掃除キャンペーンの表（HONPO_YEAREND_SETS・オフピーク割は 2027-01-31 の作業まで＝**2/1 以降は節ごと外す。歳末感謝クーポンの行は 12/25 で期限切れ＝12/26 に外す**）、その他メニューの通常価格表、FAQ 5問。標準料金6行は公式と一致。ハブだけ確認日を HONPO_HUB_CHECKED に分離（BRAND_PRICES.honpo.checkedAt は店舗ページに出るため据え置き）。店舗数・title・description は不変
- ピナイ: 年末年始休業（12/29〜1/3）と年始のキャンセル期限、10/1 料金改定の新旧、お試し無料キャンペーン（**1/7 受付まで＝1/8 に quickAnswer・prices・FAQ から外す**）、自治体制度、作り置き FAQ
- おそうじニコッと: 「2〜4箇所どれでも 27,610円」と単品との比較、加盟店7店の対応時間、本店クーポン。年末年始は公式に記載なし。A8→もしものリンクは不変
- 東京ガス: 対応エリアから茨城を除く（公式一覧は東京・神奈川・埼玉・千葉・群馬）、作業の年末年始は 12/30〜1/4（窓口は 12/29〜1/4）、電話注文は NP後払いも可。/services/kitchen/ のカードも同じ値に。エリア頁も同日に訂正（app/areas の東京ガスのブロックだけ機械置換・238ファイル各1件、画面が変わったのは36頁）。根拠: kaji.tokyo-gas.co.jp/housecleaning/guide/area/ と /housecleaning/ のよくあるご質問

### 2026-12-24 22時台（nightwatch）: ユアマイスター「おまかせマイスター」の料金改定を反映（12/24 13:00 改定・A8 の広告主メール＋公式 yourmystar.jp/cleaning/aircon/・/setmenu/ で確認）
- 壁掛け通常 11,800→9,800・掃除機能付き 17,800→16,800・2台目 8,800→7,800・埋め込み 22,300→23,800・吊り 27,500→28,800・2点セット 26,800→19,800・3点 30,800・4点 41,800・プレミアム 12,800/19,800/25,800/38,800/51,800・防カビコート 3,000
- 変更: areaCoverage.json 216件（エリア216頁）・servicePrices.json 3件・partners.ts（/review/yourmystar/）。出店者の相場欄は未再確認＝不変

### 2026-12-25 朝 ①朝ルーチン: アールクリーニング エアコン特別価格の受付期限 12/20→12/31 をエリア216頁・料金表・口コミ頁の FAQ に反映（既定案）
- **公式（12/25 09:16・curl 既定UA・200）**: /air-conditioner/「12/31までの受付!」「12月31日までの受付なら今だけ特別価格」1台目 税込9,680円・2台目以降 9,350円・お掃除機能付き 18,700円（通常 19,350／24,750円）＝金額は不変。/bathroom/ 19,800・/kittin/ 18,700・/area/ の対象エリアとエリア外 3,000円〜 も一致
- 変更: areaCoverage.json 216件（本文・条件・checkedAt 12/25）・servicePrices.json 2件・coverage.tsv・prices-B.tsv・gen-area-coverage.py（RCLEAN_FREEZE）・partners.ts は FAQ の現在値1か所のみ（「12月20日までの受付」の誤記→12月31日。履歴の記述は残した）。sitemap lastmod 220件（エリア216・/review/r-cleaning/・guide-detail の aircon-cleaning-spray/water-leak/not-cooling。servicePrices.json の行が出るのはこの3頁で、/services/aircon/ には出ない）
- **1/1 以降に再見直し**（特別価格の期限切れ）。計測リンク数は前後同じ・precheck 全項目OK

### 2026-12-26 朝 ①朝ルーチン: /scene/year-end-package/（料金の確認日 10/13 で最古）を公式で照合・年末年始の休業と1月の割引を追加
- **公式（12/26 09:19〜09:21・curl 既定UA・200）**: kajitaku.com /house-cleaning/・/generalcleaning-set/・/set-2a/・/set-5b/・/guide/law（34,800・61,600・79,800円＝一致。作業日は「最短3日後以降」と「5日後以降」が併存）／osoujihonpo.com お知らせ 12/17・/campaign/yearend-oosouji/（オフピーク割 1/6〜1/31・2,200円引き）／osoujikakumei.jp /news/archives/208（12/30〜1/3 休業）
- 「11月上旬〜12月下旬は予約が取りづらいと公式に記載」は、確認した上記ページに記載が見つからず、この頁から外した。**同じ根拠の partners.ts カジタク peakSeason（/review/kajitaku/・/guide-detail/cleaning-timing/）は未変更＝出典ページの確認が残り**
- 🔁 **10時台に訂正**: この記載は公式 /guide/terms-service（サービス利用規約 第三項「繁忙期（6月下旬~7月下旬、11月上旬～12月下旬）は予約が大変取りづらくなっております」）に実在した。朝の削除は誤り＝出典名を添えて戻した。partners.ts の peakSeason は正しいので変更なし。**カジタクの照合では /guide/terms-service も読む**
- **期限**: 1/4 以降に年末年始の表と FAQ「年末年始も〜」を外す・1/31 を過ぎたらオフピーク割の節を外す
- precheck 全項目OK・計測リンク（felmat）2→2・sitemap lastmod はこの1件のみ

### 2026-12-27 朝 ①朝ルーチン: 観測を 1/13 まで延長（既定案A）・未登録エリア10頁へ Indexing 通知・/price/ を公式で照合
- **GSC 観測は 2027-01-13 まで延長**（12/26 宣言の既定案）。判定は 1/13：7日表示 230 以上なら継続、未満なら未登録エリア頁の統合・noindex を検討。**未登録エリア頁へ1日10本まで Indexing 通知**（「当日直した頁だけ」の例外）。観測メモと送信リストは workspace/growth/cleaning-gsc-drop-20261207.md
- 今日の10本（すべて 200）: saitama-omiya・yokohama-naka・tokyo-meguro・tokyo-suginami・osaka-chuo・osaka-miyakojima・chiba-wakaba・tokyo-shinjuku・tokyo-minato・sapporo-shiroishi（落ちる前の表示が多い順。本番200・index 可・canonical 自己参照・sitemap 掲載を確認してから送信）
- **/price/（確認日 11/24 で料金ページの最古）を公式で照合（12/27 09:2x・curl 既定UA・200）**: 本舗 aircon/wall・kitchen/fan・kitchen/kitchen・water/bathroom・water/toilet／ダスキン sm000010・070・080・090・100・180／革命 /price/＝早見表・セット・カビ取りの全値が一致。追記＝ダスキンの受付下限 11,000円（トイレ 10,340円は単独では届かない）
- /price/ の下段「サービス別料金相場」（PRICE_DATA）とその注記（繁忙期の値上げ・セット割 10〜20%ほか）は出典なし＝判断待ちとして報告
- precheck 全項目OK・計測リンク不変・sitemap lastmod はこの1件のみ

### 2026-12-28 朝 ①朝ルーチン：フォーエルのエアコン旧料金をエリア109頁で一括訂正（12/27 宣言の既定案）
- **公式（12/28 09:17・curl 既定UA・200・robots 許可）**: ac.html＝「キャンペーン料金」1台目 12,000円・2台目以降 10,000円／台、お掃除機能付き 18,000円・16,000円／台（期限の記載なし・税込）。b.html・kt.html・area.html も本文と一致。エリア109頁の対応可否・駐車場代の区分（東京・神奈川だけ客負担）を area.html の市区町村一覧と機械照合＝食い違い0
- 直した所: scripts/citydata/coverage.tsv 109行 → gen-area-coverage.py で areaCoverage.json を再生成（条件文と確認日 12/28 だけが変わる）・sitemap lastmod 109件。/review/on/・/review/seifu/ の共用表と servicePrices.json（guide-detail 3頁）は 12/24 までに新料金へ直っていた＝変更なし
- 旧値の残り: /review/four-l/ と /scene/moving-aircon/ の「12月14日の確認時は1台目11,000円…」だけ（日付つきの履歴）
- 🚨 **生成元の TSV が JSON より古かった**: 12/24 のユアマイスター改定が JSON だけに入り、coverage.tsv（216行）と svcprice/prices-B.tsv（3行）は旧値のまま＝再生成すると 9,800円→11,800円 に戻る状態だった。TSV を JSON に合わせた。**料金は TSV を直してから再生成する**（JSON だけを直さない）
- precheck 全項目OK・計測リンク不変

### 2026-12-29 朝 ①朝ルーチン：/review/minimaid/ と /review/heart-cleaning/ の公式と違う値だけを訂正
- **公式（12/29 09:17〜09:18・curl 既定UA・200・robots 許可）**: minimaid.co.jp /houseclean/（旧 /service/housecleaning/ から転送）＝キッチン 18,150円～・諸経費（交通費、資材代など）1,100円・対応エリア18都府県／/houseclean/aircon/＝製造から10年以上は故障時の補償の対象外／/service/price/＝キッチン 18,500円・「対象エリアは東京です」のまま（公式内で食い違うため両方を書いた）。heart-clean.jp のトップのバナー画像＝「〜2027.1/31(日)まで」（12/29 から延長）・壁掛け 10,780円は不変
- 直した所: partners.ts（quickAnswer・description・prices・areaNote・guarantee・facts・unconfirmed・reviewPoints・FAQ）・prices-A.tsv のキッチン行 → gen-service-prices.py で再生成（gas-stove-cleaning・sink-water-stains の表に出る）。頁全体の確認日 12/20 は動かしていない（照合したのは該当箇所だけ）
- 残り（12/30 0:00 の回）: 新料金表・ハートクリーニングの京都/岐阜の注記・prices-A.tsv の洗面台/トイレ/カーペット/床ワックスの注記（いずれも新しい公式ページと合わない）。**2/1 に感謝キャンペーンの期限を見直す**
- precheck 全項目OK・計測リンク不変

### 2026-12-30 朝 ①朝ルーチン：各社の公式料金表（31頁）の確認日を行ごとの表示に変更
- 見出しと説明文に一番新しい1社の確認日（例：12/29）が出て、全社をその日に確認したように読めた → `ServicePriceTable.tsx` の見出しから日付を外し、表の「確認日・出典」の列に行ごとの日付を表示。対象はサービス詳細10頁とガイド21頁。料金の値は変えていない
- ミニメイドの13行は 12/30 0:00 の回で値を直したのに checked_at が 12/5 のままだった。公式（12/30 09:18・curl 既定UA・200・robots 許可：/service/price/・/houseclean/・/houseclean/aircon/・/houseclean/bath/）と全額一致を確認し 12/30 に。**prices-*.tsv の値を直すときは同じ行の checked_at も直す**（行ごとに画面へ出る）
- エリア頁の「対応エリアに含まれていない社（◯日確認）」は一番古い日付（min）を使っており、同じ問題はない
- precheck 全項目OK・計測リンク不変・sitemap lastmod 31件

### 2026-12-31 朝 ①朝ルーチン：/price/ の出典のない相場の幅と「セットで10〜20%安い」を、各社の公式料金の集計に差し替え（12/30 宣言の既定案）
- **仕組み**: `app/data/priceRanges.ts` が servicePrices.json からビルド時に最安・中央値・最高・社数を出す（18社）。料金を直すときは従来どおり scripts/svcprice の TSV → gen-service-prices.py。集計から外すもの＝相場表示（ミツモア・ユアマイスター）・特別価格（「特別価格／感謝価格／期間限定価格」と書かれた行）・税込か不明・空室限定・加算額の行。アールクリーニングの期限つき価格は元から入らないので 1/1 の差し替えで幅は動かない
- **公式照合（12/31 09:18〜09:21・curl 既定UA・200・robots 許可）**: 13社は集計に使う全額が一致＝`RECHECKED_COMPANIES`（この頁だけの確認日。servicePrices.json の確認日は他の頁に出るため動かしていない）。おそうじLabo はレンジフード（公式トップは「9,800円〜」のみ）を確認できず 12/5 のまま。東京ガス（robots.txt が 503）・ベアーズ（料金が HTML に無い）・ナックダスキン・クリーンクルー（開いていない）も 12/5 のまま
- セット料金は8社・19通りを単品合計と比較（`SET_ROWS`・差 7.4〜22.2%）。集計できない「ガスコンロ単独」「浴室＋洗面所」等の幅は載せない
- ✅ 同日 10時台に訂正: guide-detail 3頁（aircon-water-leak・aircon-not-cooling・aircon-cleaning-spray）の「お掃除機能付き 最安 6,600円」は「あなたの町」の**加算額**を最安に数えた誤り → `ServicePriceTable.tsx` の aircon_auto は /price/ と同じ `PRICE_RANGES` を使う（15社・最安 17,380・中央値 20,900・最高 26,400円）。gen-service-prices.py も `+` 始まりの行を集計対象から外した
- ⚠️ 未修正: 同じ旧相場は TOP・layout・ランキング3頁・/faq/・エリア頁に残る（1/13 の判定後に判断）
- precheck 全項目OK・計測リンク不変・sitemap lastmod は /price/ の1件

### 2027-01-01 朝 ①朝ルーチン：確認日 12/5 のままだった おそうじLabo・ベアーズの公式料金を照合（観測中のため公式と違う値の訂正だけ）
- **公式照合（1/1 09:17〜09:22・curl 既定UA・200・robots 許可）**: osojilabo.com のトップ（水回り・在室/空室の詳細を含む）・/tokushohou/＝料金12行が全額一致。レンジフード 15,000円・プロペラ 9,800円もトップの「詳細」の HTML で確認できた（12/31 の未確認を解消）。ベアーズは各サービスのページ＋ページが読み込んでいる公式 API（`/api/v1/houseclean/plans/<種類>`・`/api/v1/kurashi/plans/cleaning/<種類>`）＝20行の金額が一致
- **直した所**: ベアーズ「居住中の全体清掃」の区分「最小区分・約300分／面積表記は確認できず」→ 公式の「20㎡以下 マンション1R／1K（約360分）」、戸建 90㎡以下 220,275円を追記（/services-detail/whole-house/・/guide-detail/rental-move-out-cleaning/）。2社32行の確認日を 2027-01-01 に（/price/ の確認日の一覧も連動）
- エリア表（coverage.tsv）の2社は料金は同じ値。対応市区町村の頁は開いていないため確認日 12/3・12/5 のまま
- partners.ts の「12/31」を全件確認: 残っているのは過去の確認日・終了済みと書いた特典・毎年の年末年始割増（ミニメイド 12/31〜1/3）だけ＝訂正なし。年末年始の休業の文は 1/4 以降に外す
- 気づき: ベアーズの注記「料金は公式API（/api/v1/…/plans）からJS描画され…」は作業メモの書き方のまま公開されている＝観測後（1/13 以降）に読者向けの文へ

### 2027-01-02 朝 ①朝ルーチン：確認日が最も古い2社（お掃除マスター・あなたの町のハウスクリーニング屋さん）を公式で照合（観測中のため公式と違う値の訂正だけ）
- **公式照合（1/2 09:21〜09:23・curl 既定UA・200・robots 許可または robots.txt なし）**: osoji-master.info のトップ・サービスご案内・よくある質問（/question/index.html）・会社概要、machino-housecleaning.com のトップ・サービス一覧・各サービス10頁・水回りセット・よくある質問・当社について＝料金表の全額と partners.ts の金額が一致（あなたの町の引っ越し特集ページ 16,000円・68,950円だけは今日開いていない＝未確認）
- **直した所**: 料金表 38行の確認日を 12/5 → 1/2。お掃除マスターの窓・サッシの行に「網戸の掃除も料金に含む（FAQ）」を追記。prices-B.tsv の同社の網戸・室外機（床据え置き型は対応）・天吊りエアコン（機種による）は「該当メニューなし」と書いていたが FAQ に記載あり＝訂正（金額が無いため画面の表には出ない）
- partners.ts の confirmedAt は動かしていない（title の年月が変わるため 1/13 以降）
- ⚠️ **未修正（判断待ち）**: エリア表（coverage.tsv 216行）のお掃除マスター「作業時の出張費は記載なし」は公式トップの FAQ「出張料はいただいておりません」「見積金額がすべての金額込み」と食い違う

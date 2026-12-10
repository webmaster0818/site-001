// 業者・店舗のキャプチャの「〇〇時点」表記（2026-11-01）。
// 毎月1日に scripts/capture-partners/run.sh で撮り直すと partner-captures.json の captured_at が更新される。
// 表記を各ページに手で書いていたため、11/1 の撮り直し後も「2026年10月16日時点」のまま残った → ここから出す。
import caps from './partner-captures.json';

// この日付をまとめて表示するのは、エリア・会社・services の業者枠（CompanyShot の BY_NAME）と店舗カード（本舗・ダスキン・革命）の画像だけ。
// 提携業者の紹介枠（PartnerCards・services の提携行）は各社の captured_at を個別に出すので、ここでは数えない
// （2026-11-18 クリーンクルー・アールメイドを 11/18 に追加撮影した際、他社の 11/1 撮影分まで「11/18時点」になるのを防ぐ）。
// 2026-12-10: おそうじ本舗は UA 偽装なしの撮影が CloudFront 403 で撮り直せない日があるため、共通日付から外して本舗だけ個別の日付を出す
// （12/6 宣言の既定案 A。共通10社を撮り直しても、本舗の古い画像に新しい日付が付かないようにする）。
const SHARED_DATE_SLUGS = new Set([
  'osoujikakumei', 'kajitaku', 'bears', 'duskin', 'tokyogas',
  'sanikleen', 'osoji-master', 'azuma', 'kurashi-saison', 'edion',
]);
const HONPO_SLUG = 'osoujihonpo';

const list = caps as { slug: string; captured_at?: string }[];
const jp = (d: string) => {
  if (!d) return '';
  const [y, m, dd] = d.split('-').map((x) => parseInt(x, 10));
  return `${y}年${m}月${dd}日`;
};
const latest = list
  .filter((c) => SHARED_DATE_SLUGS.has(c.slug))
  .map((c) => c.captured_at || '')
  .sort()
  .pop() || '';
const honpo = list.find((c) => c.slug === HONPO_SLUG)?.captured_at || '';

/** 共通10社の撮影日（本舗を除く） */
export const SHARED_CAPTURE_DATE_JA = jp(latest);
/** おそうじ本舗の撮影日 */
export const HONPO_CAPTURE_DATE_JA = jp(honpo);
/**
 * 複数社の画像をまとめて説明する注記用（「（{CAPTURE_DATE_JA}時点）」の形で使われる）。
 * 本舗の撮影日が共通10社と違うときは「2026年12月10日、おそうじ本舗は2026年11月1日」と併記する。
 */
export const CAPTURE_DATE_JA = !honpo || honpo === latest
  ? SHARED_CAPTURE_DATE_JA
  : `${SHARED_CAPTURE_DATE_JA}、おそうじ本舗は${HONPO_CAPTURE_DATE_JA}`;
/** 1社分の画像の撮影日（slug または画像パス /images/partners/<slug>.webp から引く） */
export function captureDateJaFor(slugOrPath: string): string {
  const slug = slugOrPath.replace(/^.*\//, '').replace(/\.(webp|png|jpg)$/, '');
  const c = list.find((x) => x.slug === slug);
  return c?.captured_at ? jp(c.captured_at) : SHARED_CAPTURE_DATE_JA;
}

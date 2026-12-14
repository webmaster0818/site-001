/* eslint-disable @next/next/no-img-element */
// おそうじ本舗（株式会社HITOWAライフパートナー）の A8.net アフィリエイトリンク（2026-12-14 A8 管理画面で websiteId 030 クリーンナビとして発行）。
// リンク文言・URL・計測ピクセルは A8 提供コードのまま使用すること（改変不可）。rel は提供コードの nofollow に sponsored・noopener を追加。

const TEXT = {
  href: "https://px.a8.net/svt/ejp?a8mat=4BGO4M+3VXIBE+5NTI+5YJRM",
  label: "おそうじ本舗",
  pixel: "https://www11.a8.net/0.gif?a8mat=4BGO4M+3VXIBE+5NTI+5YJRM",
};

const BANNER = {
  href: "https://px.a8.net/svt/ejp?a8mat=4BGO4M+3VXIBE+5NTI+66WOX",
  img: "https://www21.a8.net/svt/bgt?aid=261118246235&wid=030&eno=01&mid=s00000026415001040000&mc=1",
  pixel: "https://www15.a8.net/0.gif?a8mat=4BGO4M+3VXIBE+5NTI+66WOX",
};

export default function HonpoAffiliateCTA({ banner = false }: { banner?: boolean }) {
  return (
    <div className="my-6 rounded-xl border border-amber-200 bg-amber-50 p-5 text-center">
      <p className="text-sm mb-3">申し込み・見積もり依頼は公式サイトから：</p>
      <a
        href={TEXT.href}
        rel="sponsored nofollow noopener"
        target="_blank"
        className="inline-block rounded-lg bg-amber-600 px-6 py-3 text-sm md:text-base font-bold text-white hover:bg-amber-700 transition"
      >
        {TEXT.label}
      </a>
      <img width={1} height={1} src={TEXT.pixel} alt="" />
      {banner && (
        <div className="mt-4 flex justify-center">
          <a href={BANNER.href} rel="sponsored nofollow noopener" target="_blank">
            <img width={300} height={250} alt="おそうじ本舗" src={BANNER.img} className="mx-auto" />
          </a>
          <img width={1} height={1} src={BANNER.pixel} alt="" />
        </div>
      )}
      <p className="mt-2 text-[11px] text-gray-500">PR・おそうじ本舗の公式サイトへ移動します。広告の有無は当サイトの掲載内容・評価に影響しません。</p>
    </div>
  );
}

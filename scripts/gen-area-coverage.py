# -*- coding: utf-8 -*-
"""エリアページの「この地域で依頼できる業者（各社公式で確認）」表と「この地域の店舗データ（当サイト集計）」の元データを作る。

入力（scripts/citydata/、回復プラン 2026-12-03 の調査結果をコピーしたもの）
  coverage.tsv       : エリア × 社の対応可否・出張費・公式料金・条件・出典URL・確認日
  store-summary.tsv  : エリアの掲載店舗の集計（providers.json から計算・おそうじ本舗の営業時間/定休日/公式評価）
  company-slugs.tsv  : 社名 → 当サイトの slug（/review/{slug}/）
出力
  app/data/areaCoverage.json  : { slug: {label, rows[], outOfArea[], stores} }。AreaCoverageTable.tsx が読む

バッチの追加は BATCHES に slug を足し、coverage.tsv / store-summary.tsv に同じ slug の行を足してから再実行する。
表示の決まり（2026-12-03 回復プラン step3）
  - ハウスクリーニング110番は公式ドメインの確認が済むまで載せない
  - ○ の根拠が「店舗がある」だけ（おそうじ本舗）は「店舗あり」、出店者の掲載数（ユアマイスター・ミツモア）は「掲載あり」、
    「全国対応」の一文だけ（CaSy の都道府県ページ）は「全国対応の記載」と書き分ける
  - ナックダスキンの × は「支店一覧に載っていない」だけなので「要問い合わせ」。アールクリーニングの × は公式が
    エリア外も出張料金で受けると書いているので「要問い合わせ」（出張料金の注記つき）
  - それ以外の × は表に載せず、表の下に社名だけ並べる
  - 並び順: ○ → 店舗あり・掲載あり・全国対応の記載 → ○一部 → 要問い合わせ。同じ区分の中は壁掛けエアコン1台の公式料金（税込）の安い順
"""
import csv, json, re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "scripts" / "citydata"
OUT = ROOT / "app" / "data" / "areaCoverage.json"

BATCHES = {
    "2026-12-03": [l.split("\t")[1] for l in (SRC / "targets.tsv").read_text(encoding="utf-8").strip().split("\n")[1:]],
    # 2026-12-05: 残りのエリア（targets2.tsv・列は slug label kind ...）
    "2026-12-05": [l.split("\t")[0] for l in (SRC / "targets2.tsv").read_text(encoding="utf-8").strip().split("\n")[1:]],
}

EXCLUDE = {"housecleaning110"}
REVIEW = {"bears", "casy", "cathand", "cleancrew", "duskin", "four-l", "heart-cleaning", "kajitaku", "kireiyu",
          "machino-housecleaning", "meetsmore", "migxl", "minimaid", "nac-duskin", "on", "onehitter", "osouji-labo",
          "osoujikakumei", "osoujimaster", "r-cleaning", "r-maid", "seifu", "yourmystar"}
HREF_EXTRA = {"osoujihonpo": "/brand/osoujihonpo/"}

# 2027-01-01 公式生HTML（/air-conditioner/）で「1/10までの受付」・金額不変を確認。1/11 以降に再確認する
# 2026-12-25 公式生HTML（/air-conditioner/）で「12/31までの受付」・金額不変を確認。1/1 以降に再確認する
# 2026-12-11 公式生HTML（/air-conditioner/・トップ）で再確認。12/3 の「価格凍結宣言 12月10日まで」は表示が無くなり、エアコンの特別価格の受付期限が 12/10→12/20 に延びた
RCLEAN_FREEZE = "エアコンの料金は公式に「1月10日までの受付」の特別価格として記載されています（通常価格19,350円（税込）・2027年1月1日確認）。1月11日以降の料金は公式サイトでご確認ください。"
RCLEAN_OUT = "公式の対象エリア一覧にこの地域の記載はありませんが、公式に「上記エリア外の方も出張料金（3,000円～）で承ります」と記載があります。"
ONEHIT_DEC = "公式に「5月〜7月・12月は、全メニュー一律で1台・1箇所あたり3,300円が加算」と記載があります（2026年12月3日確認）。12月の作業は壁掛けエアコン14,080円・浴室21,780円・キッチン21,780円（いずれも税込・当サイト計算）です。"
NAC_UNK = "公式の支店一覧（各支店の「主な営業地域」）にこの地域の記載がありません。対象外との記載もないため、公式窓口への確認が必要です。"

TIER = {"○": 0, "店舗あり": 1, "掲載あり": 1, "全国対応の記載": 1, "○一部": 2, "要問い合わせ": 3}


def price_key(s):
    """壁掛けエアコン1台の税込額（比較できる表記のときだけ）。相場・税込/税抜の表記なし・対象外は None"""
    if not s or s.startswith(("相場", "対象外", "不明", "店舗により")) or "表記なし" in s:
        return None
    m = re.search(r"税込\s*([\d,]+)円", s)          # 9,800円(税込10,780円)
    if m:
        return int(m.group(1).replace(",", ""))
    m = re.search(r"([\d,]+)円〜?（税込）", s)         # 15,180円→感謝価格10,780円（税込） は後ろの額・15,400円〜（税込）
    if m:
        return int(m.group(1).replace(",", ""))
    return None


def fee_text(s):
    s = s.strip()
    if s == "不明":
        return "公式に記載なし"
    m = re.match(r"不明（(.*)）$", s)
    if m:
        inner = m.group(1)
        return inner if "記載なし" in inner or "記載" in inner else f"公式に記載なし（{inner}）"
    if s.startswith("不明（"):
        return "公式に記載なし" + s[2:]
    if s.startswith("不明"):
        return "公式に記載なし" + s[2:]
    return s


def price_text(s):
    s = s.strip()
    if s == "対象外":
        return "メニューなし"
    if s.startswith("対象外（本掲載はエアコンクリーニングのカテゴリ）"):
        return "対象外（エアコンクリーニングのみの掲載）"
    if s.startswith("不明（"):
        return "公式に料金の記載なし"
    return s


def main():
    slug_of = {}
    for line in (SRC / "company-slugs.tsv").read_text(encoding="utf-8").strip().split("\n"):
        sl, name = line.split("\t")
        slug_of[name] = sl
    cov = list(csv.DictReader(open(SRC / "coverage.tsv", encoding="utf-8"), delimiter="\t"))
    stores = {r["city"]: r for r in csv.DictReader(open(SRC / "store-summary.tsv", encoding="utf-8"), delimiter="\t")}
    targets = {l.split("\t")[1]: l.split("\t") for l in (SRC / "targets.tsv").read_text(encoding="utf-8").strip().split("\n")[1:]}
    for l in (SRC / "targets2.tsv").read_text(encoding="utf-8").strip().split("\n")[1:]:
        f = l.split("\t")
        targets.setdefault(f[0], ["", f[0], f[1], f[2]])
    slugs = [s for b in BATCHES.values() for s in b]

    out = {}
    for area in slugs:
        rows, outside = [], []
        for r in [x for x in cov if x["city"] == area]:
            sl = slug_of[r["company"]]
            if sl in EXCLUDE:
                continue
            serves = r["serves"]
            cond = r["conditions"].strip()
            note = None
            if serves == "×":
                if sl == "nac-duskin":
                    serves, note = "要問い合わせ", NAC_UNK
                elif sl == "r-cleaning":
                    serves, note = "要問い合わせ", RCLEAN_OUT
                else:
                    outside.append({"company": r["company"], "slug": sl})
                    continue
            if serves == "○(一部)":
                serves = "○一部"
            if serves == "○":
                if sl == "osoujihonpo":
                    serves = "店舗あり"
                elif sl in ("yourmystar", "meetsmore"):
                    serves = "掲載あり"
                elif sl == "casy" and "全国47都道府県" in cond:
                    serves = "全国対応の記載"
            aircon = r["aircon"].strip()
            sort_price = price_key(aircon)
            if "単独利用の料金記載なし" in cond:   # ミガクる: エアコンは空室清掃とセットのオプション価格のみ
                sort_price = None
            extra = []
            if sl == "r-cleaning":
                extra.append(RCLEAN_FREEZE)
                fee = fee_text(r["fee"]) if r["serves"] != "×" else "エリア外は出張料金3,000円〜（公式）"
            else:
                fee = fee_text(r["fee"])
            dec = {}
            if sl == "onehitter":
                extra.append(ONEHIT_DEC)
                sort_price = 14080
                dec = {"aircon": "（12月は14,080円）", "bath": "（12月は21,780円）", "kitchen": "（12月は21,780円）"}
            rows.append({
                "company": r["company"],
                "slug": sl,
                "href": f"/review/{sl}/" if sl in REVIEW else HREF_EXTRA.get(sl),
                "status": serves,
                "statusNote": note,
                "fee": fee,
                "aircon": price_text(aircon) + dec.get("aircon", ""),
                "bath": price_text(r["bath"]) + dec.get("bath", ""),
                "kitchen": price_text(r["kitchen"]) + dec.get("kitchen", ""),
                "conditions": cond,
                "extra": extra,
                "sources": [u.strip() for u in r["source_url"].split("|") if u.strip()],
                "checkedAt": r["checked_at"],
                "sortPrice": sort_price,
            })
        rows.sort(key=lambda x: (TIER[x["status"]], x["sortPrice"] is None, x["sortPrice"] or 0, x["company"]))
        st = stores.get(area)
        out[area] = {
            "label": targets[area][2] if area in targets else area,
            "kind": targets[area][3] if area in targets else "",
            "checkedAt": min([x["checkedAt"] for x in rows] or ["2026-12-03"]),
            "rows": rows,
            "outOfArea": outside,
            "stores": {k: st[k] for k in st} if st else None,
        }
    OUT.write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"{len(out)} areas, rows {sum(len(v['rows']) for v in out.values())}, outside {sum(len(v['outOfArea']) for v in out.values())}")


if __name__ == "__main__":
    main()

# -*- coding: utf-8 -*-
"""サービス別「各社の公式料金」表の元データを作る（回復プラン step3 第3弾・2026-12-05）。

入力: scripts/svcprice/prices-A.tsv・prices-B.tsv（各社公式の料金ページを 2026-12-05 に確認した結果）
  列: company service offered price unit_condition notes source_url checked_at
出力: app/data/servicePrices.json  { service: { rows[], stats|null, companies, checkedAt } }
  - rows は offered=yes で、料金欄に金額か「相場」「見積」の記載があるものだけ。並びは税込額の安い順（比べられない行は後ろ）
  - stats（最安・中央値・最高）は、単位がそろうサービス（STAT_SERVICES）で、税込額が読める・単位指定（帖/㎡/枚/m/セット）が無い・
    相場（マッチング型）でない行が3社以上あるときだけ出す。1社が複数区分を出すときは安い方1つで数える
  - ServicePriceTable.tsx が読む
"""
import csv, json, re, statistics
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "scripts" / "svcprice"
OUT = ROOT / "app" / "data" / "servicePrices.json"

SLUG = {}
for line in (ROOT / "scripts/citydata/company-slugs.tsv").read_text(encoding="utf-8").strip().split("\n"):
    s, n = line.split("\t")
    SLUG[n] = s
REVIEW = {"bears", "casy", "cathand", "cleancrew", "duskin", "four-l", "heart-cleaning", "kajitaku", "kireiyu",
          "machino-housecleaning", "meetsmore", "migxl", "minimaid", "nac-duskin", "on", "onehitter", "osouji-labo",
          "osoujikakumei", "osoujimaster", "r-cleaning", "r-maid", "seifu"}
HREF_EXTRA = {"osoujihonpo": "/brand/osoujihonpo/"}
DISPLAY = {"ミツモア（エアコンクリーニング）": "ミツモア"}
EXCLUDE = {"housecleaning110"}
STAT_SERVICES = {"aircon_wall", "aircon_auto", "bath", "kitchen", "rangehood", "toilet", "washroom"}
UNIT_WORDS = ("帖", "畳", "㎡", "m²", "枚", "セット", "/m", "1m", "坪")


def tax_in(price: str):
    """税込の額（円）。読めなければ None"""
    p = price.replace("，", ",")
    m = re.search(r"税込\s*([\d,]+)\s*円", p)
    if m:
        return int(m.group(1).replace(",", ""))
    m = re.search(r"([\d,]+)\s*円?\s*〜?\s*[（(]\s*税込", p)
    if m:
        return int(m.group(1).replace(",", ""))
    m = re.search(r"([\d,]+)\s*[（(]税込[）)]", p)
    if m:
        return int(m.group(1).replace(",", ""))
    return None


def usable(price: str) -> bool:
    if not price.strip():
        return False
    return bool(re.search(r"\d", price)) or any(w in price for w in ("見積", "相場"))


rows = []
for f in ("prices-A.tsv", "prices-B.tsv"):
    rows += list(csv.DictReader(open(SRC / f, encoding="utf-8"), delimiter="\t"))

out = {}
for r in rows:
    if r["offered"] != "yes" or not usable(r["price"]):
        continue
    slug = SLUG.get(r["company"])
    if slug in EXCLUDE:
        continue
    href = f"/review/{slug}/" if slug in REVIEW else HREF_EXTRA.get(slug)
    svc = out.setdefault(r["service"], {"rows": []})
    v = tax_in(r["price"])
    is_market = "相場" in r["price"]
    unit = r["unit_condition"].strip()
    comparable = (v is not None and not is_market and not any(w in (unit + r["price"]) for w in UNIT_WORDS)
                  and not (r["service"] in STAT_SERVICES and r["price"].strip().startswith(("+", "＋")))  # 他の料金への加算額は総額ではない
                  and "単独" not in r["price"] and "セット" not in r["notes"][:20])
    svc["rows"].append({
        "company": DISPLAY.get(r["company"], r["company"]),
        "href": href,
        "price": r["price"].strip(),
        "unit": unit,
        "notes": r["notes"].strip(),
        "sources": [u.strip() for u in r["source_url"].split("|") if u.strip()],
        "checkedAt": r["checked_at"],
        "taxIn": v if comparable else None,
        "market": is_market,
    })

for k, svc in out.items():
    svc["rows"].sort(key=lambda x: (x["market"], x["taxIn"] is None, x["taxIn"] or 0))
    svc["companies"] = len({x["company"] for x in svc["rows"] if not x["market"]})
    svc["checkedAt"] = max(x["checkedAt"] for x in svc["rows"])
    svc["stats"] = None
    if k in STAT_SERVICES:
        best = {}
        for x in svc["rows"]:
            if x["taxIn"] is not None:
                best[x["company"]] = min(best.get(x["company"], 10**9), x["taxIn"])
        vals = sorted(best.values())
        if len(vals) >= 3:
            svc["stats"] = {"n": len(vals), "min": vals[0], "median": int(statistics.median(vals)), "max": vals[-1]}

OUT.write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
for k, v in sorted(out.items()):
    print(k, "rows", len(v["rows"]), "companies", v["companies"], "stats", v["stats"])

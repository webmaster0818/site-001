# -*- coding: utf-8 -*-
"""回復プラン step3: 対象エリアの page.tsx から 11社の「おすすめ業者比較」表・「おすすめ業者詳細／各業者の詳細」・出典のない「料金相場」節を外し、
最初に外した位置に <AreaCoverageTable slug=... /> を入れる。対象は areaCoverage.json の slug のうち app/areas/<slug>/page.tsx がある頁。
（[pref] 動的ルートの県は page.tsx 側で AreaCoverageTable を呼ぶ）"""
import json, re, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
areas = json.load(open(ROOT / "app/data/areaCoverage.json", encoding="utf-8"))
PAT = re.compile(r"(おすすめ業者比較|おすすめハウスクリーニング業者 比較一覧|^おすすめ業者$|おすすめ業者詳細|各業者の詳細|料金相場)$")

def h2_text(src, i):
    j = src.index("</h2>", i)
    t = re.sub(r"<[^>]+>|\{[^}]*\}", "", src[src.index(">", i) + 1:j])
    return t.strip()

def section_bounds(src, pos):
    start = src.rfind("<section", 0, pos)
    depth, k = 0, start
    for m in re.finditer(r"<section\b|</section>", src[start:]):
        depth += 1 if m.group(0) == "<section" else -1
        if depth == 0:
            end = start + m.end()
            break
    # 直前の JSX コメント行も消す
    ls = src.rfind("\n", 0, start) + 1
    prev_end = ls - 1
    prev_start = src.rfind("\n", 0, prev_end) + 1
    prev = src[prev_start:prev_end].strip()
    if prev.startswith("{/*") and prev.endswith("*/}"):
        ls = prev_start
    return ls, end

done = []
for slug in areas:
    p = ROOT / "app/areas" / slug / "page.tsx"
    if not p.exists():
        continue
    src = p.read_text(encoding="utf-8")
    if "AreaCoverageTable" in src:
        continue
    removed = []
    while True:
        hit = None
        for m in re.finditer(r"<h2\b", src):
            t = h2_text(src, m.start())
            if PAT.search(t):
                hit = (m.start(), t)
                break
        if not hit:
            break
        a, b = section_bounds(src, hit[0])
        marker = "" if removed else f'\n <AreaCoverageTable slug="{slug}" />\n'
        src = src[:a] + marker + src[b:]
        removed.append(hit[1])
    if not removed:
        print("NO SECTION", slug); continue
    src = src.replace('import AreaProvidersLead from "../../components/AreaProvidersLead";',
                      'import AreaProvidersLead from "../../components/AreaProvidersLead";\nimport AreaCoverageTable from "../../components/AreaCoverageTable";', 1)
    assert "import AreaCoverageTable" in src, slug
    p.write_text(src, encoding="utf-8")
    done.append(slug)
    print(slug, removed)
print(len(done))

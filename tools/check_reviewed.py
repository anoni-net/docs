#!/usr/bin/env python3
"""列出太久沒有核對的頁面，並檢查 front matter 的 reviewed 寫得對不對。

操作步驟會隨軟體改版失效，而頁面本身看不出來。頁面在 front matter 寫
reviewed.date（YYYY-MM）與 reviewed.scope，標題下方就會顯示「選單名稱 2026 年 11 月
核對」。這支找出超過期限的，給維護者安排重新核對。讀者看到的只有日期，不會看到
過期的提示。

    python3 tools/check_reviewed.py               # 檢查寫法，並列出超過 6 個月的
    python3 tools/check_reviewed.py --validate    # 只檢查寫法，PR 用這個
    python3 tools/check_reviewed.py --months 4 --today 2027-05-01

檢查的寫法有三項：日期是 YYYY-MM 而且不在未來、scope 有寫、內文出現同一個月份。
最後一項是因為內文另外寫著依據哪些官方說明核對，只改其中一邊，標題下方的日期就會
跟內文對不起來。

結束碼 1 代表有超過期限的頁面，2 代表寫法有錯。每月由
.github/workflows/reviewed-dates.yml 執行一次，有超過期限的就開或更新一張 issue。
純標準庫，無外部相依。
"""

from __future__ import annotations

import argparse
import datetime as dt
import re
import sys
from dataclasses import dataclass
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LANGS = ("zh-TW", "zh-CN", "en")
MONTHS = ("January", "February", "March", "April", "May", "June", "July",
          "August", "September", "October", "November", "December")


@dataclass(frozen=True)
class Page:
    path: str  # 相對於 docs/，例如 zh-TW/tools/signal-guide.md
    year: int
    month: int
    scope: str

    def age(self, today: dt.date) -> int:
        return (today.year - self.year) * 12 + today.month - self.month


def read_reviewed(text: str) -> tuple[dict[str, str] | None, str]:
    """回傳 reviewed 的欄位與內文。沒有寫 reviewed 時第一個值是 None。"""
    match = re.match(r"---\n(.*?)\n---\n(.*)", text, re.S)
    if not match:
        return None, text
    front, body = match.groups()
    block = re.search(r"^reviewed:(.*)\n((?:[ \t]+.*(?:\n|$))*)", front + "\n", re.M)
    if not block:
        return None, body
    fields = {}
    for line in block.group(2).splitlines():
        key, _, value = line.strip().partition(":")
        fields[key] = value.strip().strip("\"'")
    return fields, body


def scan(docs: Path, today: dt.date) -> tuple[list[Page], list[str]]:
    pages, errors = [], []
    for lang in LANGS:
        for file in sorted((docs / lang).rglob("*.md")):
            fields, body = read_reviewed(file.read_text(encoding="utf-8"))
            if fields is None:
                continue
            path = file.relative_to(docs).as_posix()
            date = re.fullmatch(r"(\d{4})-(0[1-9]|1[0-2])", fields.get("date", ""))
            if not date:
                errors.append(f"{path}：date 要寫成 YYYY-MM，現在是「{fields.get('date', '')}」")
                continue
            if not fields.get("scope"):
                errors.append(f"{path}：缺 scope，要寫出核對了哪一部分")
                continue
            page = Page(path, int(date[1]), int(date[2]), fields["scope"])
            if page.age(today) < 0:
                errors.append(f"{path}：date {date[0]} 在未來")
                continue
            written = (f"{MONTHS[page.month - 1]} {page.year}" if lang == "en"
                       else f"{page.year} 年 {page.month} 月")
            if written not in body:
                errors.append(f"{path}：內文沒有「{written}」，標題下方與內文的核對日期要一起改")
                continue
            pages.append(page)
    return pages, errors


def report(pages: list[Page], today: dt.date, months: int) -> str:
    """同一頁的三個語系合成一列，日期最舊的排前面。"""
    groups: dict[str, list[Page]] = {}
    for page in pages:
        if page.age(today) >= months:
            groups.setdefault(page.path.split("/", 1)[1], []).append(page)
    if not groups:
        return ""
    lines = [
        f"下列頁面標示的核對日期已經滿 {months} 個月，操作步驟可能跟現在的版本不同。", "",
        "| 頁面 | 核對的範圍 | 語系與日期 |", "|---|---|---|",
    ]
    for slug, items in sorted(groups.items(), key=lambda g: (-max(p.age(today) for p in g[1]), g[0])):
        dates = "、".join(f"{p.path.split('/', 1)[0]} {p.year}-{p.month:02d}" for p in items)
        lines.append(f"| `{slug}` | {items[0].scope} | {dates} |")
    lines += ["", "核對之後更新該頁 front matter 的 `reviewed`，以及內文寫的核對日期與依據。"
              "只核對了一部分時，`scope` 寫實際核對的範圍。做法見 `docs/VISUAL_GUIDE.md` 的「頁面資訊」。"]
    return "\n".join(lines) + "\n"


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--docs", type=Path, default=ROOT / "docs")
    parser.add_argument("--months", type=int, default=6)
    parser.add_argument("--today", type=dt.date.fromisoformat, default=dt.date.today())
    parser.add_argument("--validate", action="store_true", help="只檢查寫法，不看期限")
    parser.add_argument("--output", type=Path, help="把清單另外寫成檔案")
    args = parser.parse_args(argv)

    pages, errors = scan(args.docs, args.today)
    if errors:
        print("reviewed 的寫法有錯：")
        print("\n".join(f"  {e}" for e in errors))
        return 2
    print(f"{len(pages)} 頁有核對日期，寫法都正確。")
    if args.validate:
        return 0
    text = report(pages, args.today, args.months)
    if not text:
        print(f"沒有滿 {args.months} 個月的頁面。")
        return 0
    print(text)
    if args.output:
        args.output.write_text(text, encoding="utf-8")
    return 1


if __name__ == "__main__":
    sys.exit(main())

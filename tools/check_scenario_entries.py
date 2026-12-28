#!/usr/bin/env python3
"""檢查每一篇場景頁都列進三個入口：處境對照表、首頁與側邊欄。

場景頁的完整清單只有 scenarios/index.md 的對照表一份（anoni-net/docs#777），首頁的
短連結與 nav 是另外兩個入口。新增一頁卻漏掉其中一處時，建置照樣是綠的：頁面建得出來、
網址打得開，讀者只是從那個入口找不到它。

只解析 Markdown 與 mkdocs*.yml 的原始檔，不需要建置產物。頁面之間的連結（相關閱讀、
內文提到）不算入口，連到錨點（activist.md#選舉觀察）算有列到該頁。

用法：
    python3 tools/check_scenario_entries.py
"""

import pathlib
import re
import sys

DOCS = pathlib.Path(__file__).resolve().parent.parent / "docs"
CONFIGS = {"zh-TW": "mkdocs.yml", "zh-CN": "mkdocs_cn.yml", "en": "mkdocs_en.yml"}

RE_IGNORED = re.compile(r"\A---\n.*?\n---\n|<!--.*?-->|^```.*?^```", re.S | re.M)
# index.md 裡寫 ./x.md 或 x.md，首頁寫 ./scenarios/x.md 或 scenarios/x.md
RE_FROM_INDEX = re.compile(r"\]\((?:\./)?([\w-]+)\.md(?:#[^)]*)?\)")
RE_FROM_HOME = re.compile(r"\]\((?:\./)?scenarios/([\w-]+)\.md(?:#[^)]*)?\)")
# nav 的一行。redirect_maps 的鍵帶引號與冒號，註解以 # 開頭，兩者都不會命中。
RE_NAV = re.compile(r"^\s*- (?:[^#\n]*:\s*)?scenarios/([\w-]+)\.md\s*$", re.M)


def linked(path: pathlib.Path, pattern: re.Pattern) -> set[str]:
    if not path.is_file():
        return set()
    return set(pattern.findall(RE_IGNORED.sub("", path.read_text(encoding="utf-8"))))


def check(docs: pathlib.Path) -> list[str]:
    errors = []
    for lang, config in CONFIGS.items():
        section = docs / lang / "scenarios"
        pages = {p.stem for p in section.glob("*.md")} - {"index"}
        if not pages:
            errors.append(f"{lang}：scenarios/ 底下沒有任何頁面，路徑可能改過，這支檢查要跟著改")
            continue
        nav = docs / config
        entries = {
            f"docs/{lang}/scenarios/index.md 的對照表": linked(section / "index.md", RE_FROM_INDEX),
            f"docs/{lang}/index.md 的首頁連結": linked(docs / lang / "index.md", RE_FROM_HOME),
            f"docs/{config} 的 nav": set(RE_NAV.findall(nav.read_text(encoding="utf-8")))
            if nav.is_file()
            else set(),
        }
        for where, found in entries.items():
            errors += [f"scenarios/{page}.md 沒有列進 {where}" for page in sorted(pages - found)]
    return errors


def main() -> int:
    errors = check(DOCS)
    for error in errors:
        print(f"error: {error}")
    if errors:
        print("\n新增情境之前先看貢獻者百科：多數情況在對照表加一列即可，不必另開一頁。")
        return 1
    print("場景頁都列進對照表、首頁與 nav")
    return 0


if __name__ == "__main__":
    sys.exit(main())

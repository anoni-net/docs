#!/usr/bin/env python3
"""meta 標籤的值插進 content="..." 時必須經過 Jinja 的 `| e` 跳脫。

標題或描述含英文雙引號時，原樣寫進屬性會在第一個 " 結束屬性（#661）。這支檢查
模板原始碼（不渲染頁面）：

- docs/overrides*/ 底下每個 .html，content="..." 裡的每個 {{ }} 都要帶 `| e`，
  除非是 NON_TEXT 列出的值（圖片尺寸、卡片型態、網址與版本號，不是使用者寫的文字）。
- docs/layouts/anoni.yml 的 &meta_title、&meta_description 區塊，每個 {{ }} 都要帶 `| e`。

用法：
    python3 tools/test_meta_attr_escape.py
"""

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TEMPLATE_GLOB = "docs/overrides*/**/*.html"
LAYOUT = "docs/layouts/anoni.yml"

ATTR_RE = re.compile(r'content="([^"]*)"')
EXPR_RE = re.compile(r"\{\{(.*?)\}\}")
ESCAPED_RE = re.compile(r"\|\s*e\b")
# 不是使用者寫的文字，不需要跳脫
NON_TEXT = {
    "og_image",
    "og_image_type",
    "og_image_width",
    "og_image_height",
    "twitter_card",
    "mkdocs_version",
    "page.canonical_url",
    "page.url",
    "config.extra.onion_base",
}


def check_expr(path, lineno, body, bad):
    expr = body.strip()
    if expr in NON_TEXT or ESCAPED_RE.search(body):
        return
    bad.append(f"{path.relative_to(ROOT)}:{lineno}: {{{{{expr}}}}}")


def unescaped_in_attrs(path):
    bad = []
    for lineno, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
        for attr in ATTR_RE.finditer(line):
            for expr in EXPR_RE.finditer(attr.group(1)):
                check_expr(path, lineno, expr.group(1), bad)
    return bad


def unescaped_in_layout(path):
    bad = []
    lines = path.read_text(encoding="utf-8").splitlines()
    start = next(i for i, l in enumerate(lines) if "&meta_title" in l and l.lstrip().startswith("-"))
    end = next(i for i, l in enumerate(lines) if i > start and l.lstrip().startswith("# 頁面圖示"))
    for lineno in range(start, end):
        for expr in EXPR_RE.finditer(lines[lineno]):
            check_expr(path, lineno + 1, expr.group(1), bad)
    return bad


def main():
    templates = sorted(ROOT.glob(TEMPLATE_GLOB))
    if not templates:
        print(f"no templates matched {TEMPLATE_GLOB}")
        return 1
    bad = []
    for path in templates:
        bad += unescaped_in_attrs(path)
    bad += unescaped_in_layout(ROOT / LAYOUT)
    if bad:
        print("unescaped meta interpolation (needs `| e`):")
        for item in bad:
            print("  " + item)
        return 1
    print("all meta interpolations are escaped")
    return 0


if __name__ == "__main__":
    sys.exit(main())

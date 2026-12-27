#!/usr/bin/env python3
"""語言切換器：目前語系不出現在選單上，但仍留在 DOM 裡。

=== 為什麼需要這支 ===

選單不列出目前語系，最直覺的寫法是在 {% for %} 裡跳過那一筆。那樣寫畫面上看起來
一模一樣，壞掉的是看不見的兩件事：

  - overrides/base.html 的語言偏好 JS 從這份清單認出「目前這一頁是哪個語系」
    （比對 link.pathname 與 location.pathname）。認不出來的話首頁的偏好轉址整條
    失效，讀者選過的語言從此沒有作用
  - 底部的語言選擇卡片也是從同一份清單長出來的。少了目前語系那一顆按鈕，讀者
    就沒有辦法把「我要讀正體中文」這個偏好存下來，卡片每次都會再問一次

所以正確的做法是照樣渲染，只在目前語系那一項加 hidden。這支測試守的就是這個分界。

順便驗 current_lang 有沒有寫錯。值對不上任何一筆 alternate 的 lang 時不會有錯誤
訊息，只是三個語系的選單都恢復成列出自己，那種壞法沒有人會注意到。

一併守 default_lang，也就是「建在根路徑、網址上沒有語系區段的那一個語系」。
base.html 原本取 extra.alternate 的第一筆，而 mkdocs_en.yml 把 English 排第一是為了
選單版面，兩件事被綁在一起之後，en 建置出來的 DEFAULT_LANG 成了 en，偏好為 zh-TW
的讀者打開 /docs/en/ 首頁會被轉走。三份設定各自寫明同一個值，這支測試盯著它們一致，
而且那個語系的 link 真的是站台根。

最後守只有部分語系的頁面。hreflang 與語言選單預設每一頁三個語系都有，對面沒有檔案時兩者
都指到 404，mkdocs 不會提到。這種頁面要在 front matter 寫 `languages: [zh-TW]`，樣板才會
略過沒有的語系。

不碰網路，不需要建置產物，零外部相依。

用法：
  python3 tools/test_lang_switcher.py
"""

from __future__ import annotations

import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
PARTIAL = ROOT / "docs" / "overrides" / "partials" / "alternate.html"
HREFLANG = ROOT / "docs" / "overrides" / "partials" / "hreflang_alternate_links.html"
BASE = ROOT / "docs" / "overrides" / "base.html"
CONFIGS = [
    ROOT / "docs" / "mkdocs.yml",
    ROOT / "docs" / "mkdocs_cn.yml",
    ROOT / "docs" / "mkdocs_en.yml",
]

LANG_DIRS = ("zh-TW", "zh-CN", "en")

failures: list[str] = []


def fail(message: str) -> None:
    failures.append(message)


def alternate_entries(text: str) -> list[tuple[str, str]]:
    """取出 extra.alternate 底下每一筆的 (lang, link)，順序照原檔。"""
    block = re.search(r"\n  alternate:\n((?:    .*\n|\n)*)", text)
    if not block:
        return []
    entries: list[tuple[str, str]] = []
    link = None
    for line in block.group(1).splitlines():
        found_link = re.match(r"^\s+link:\s*(\S+)\s*$", line)
        if found_link:
            link = found_link.group(1)
            continue
        found_lang = re.match(r"^\s+lang:\s*(\S+)\s*$", line)
        if found_lang and link is not None:
            entries.append((found_lang.group(1), link))
            link = None
    return entries


def alternate_langs(text: str) -> list[str]:
    """只要 lang，順序照原檔。"""
    return [lang for lang, _ in alternate_entries(text)]


def test_menu_renders_every_language() -> None:
    """迴圈裡不准跳過任何一筆，每一筆都要有自己的 <li> 與帶 hreflang 的連結。"""
    text = PARTIAL.read_text(encoding="utf-8")
    body = re.search(r"\{%\s*for\s+alt\s+in\s+config\.extra\.alternate\s*%\}(.*?)\{%\s*endfor\s*%\}", text, re.S)
    if not body:
        fail(f"{PARTIAL.name}: 找不到跑 config.extra.alternate 的迴圈")
        return
    inner = body.group(1)

    items = re.findall(r'<li class="md-select__item"', inner)
    if len(items) != 1:
        fail(f"{PARTIAL.name}: 迴圈裡應該只有一個 md-select__item，實際有 {len(items)} 個")

    head, _, _ = inner.partition("<li class=\"md-select__item\"")
    if re.search(r"\{%\s*(if|for)\b", head):
        fail(
            f"{PARTIAL.name}: <li> 前面出現了條件式，目前語系會整筆消失。"
            " 要藏起來請在 <li> 上加 hidden，不要跳過那一筆，理由見本檔檔頭。"
        )

    if 'hreflang="{{ alt.lang }}"' not in inner:
        fail(f"{PARTIAL.name}: 連結沒有帶 hreflang=\"{{{{ alt.lang }}}}\"，JS 靠它認語系")


def test_current_language_is_hidden() -> None:
    """目前語系那一項要帶 hidden，判斷條件讀 config.extra.current_lang。"""
    text = PARTIAL.read_text(encoding="utf-8")
    marker = re.search(
        r'<li class="md-select__item"\{%\s*if\s+alt\.lang\s*==\s*config\.extra\.current_lang\s*%\}\s*hidden\{%\s*endif\s*%\}>',
        text,
    )
    if not marker:
        fail(
            f"{PARTIAL.name}: 目前語系那一項沒有加 hidden。"
            " 少了它選單會列出讀者已經在讀的語言，選了會回到原地。"
        )


def test_current_lang_matches_an_alternate() -> None:
    """三份設定各自的 current_lang 都要對得上自己 alternate 裡的一筆 lang。"""
    for path in CONFIGS:
        text = path.read_text(encoding="utf-8")
        found = re.search(r"^  current_lang:\s*(\S+)\s*$", text, re.M)
        if not found:
            fail(f"{path.name}: extra 底下缺 current_lang，這一份的選單會列出自己")
            continue
        langs = alternate_langs(text)
        if not langs:
            fail(f"{path.name}: 讀不到 extra.alternate 的 lang 清單")
            continue
        if found.group(1) not in langs:
            fail(
                f"{path.name}: current_lang 是 {found.group(1)}，"
                f" 對不上 alternate 的任何一筆（{', '.join(langs)}）"
            )


def test_every_language_is_current_somewhere() -> None:
    """三份設定合起來要蓋到全部語系，漏掉的那一個永遠看得到自己。"""
    declared = set()
    langs: set[str] = set()
    for path in CONFIGS:
        text = path.read_text(encoding="utf-8")
        found = re.search(r"^  current_lang:\s*(\S+)\s*$", text, re.M)
        if found:
            declared.add(found.group(1))
        langs.update(alternate_langs(text))
    missing = langs - declared
    if missing:
        fail(f"沒有任何一份設定把這些語系標成 current_lang：{', '.join(sorted(missing))}")


def test_default_lang_is_the_same_everywhere() -> None:
    """default_lang 講的是這個部署長什麼樣，三份設定要填同一個值。"""
    seen: dict[str, str] = {}
    for path in CONFIGS:
        text = path.read_text(encoding="utf-8")
        found = re.search(r"^  default_lang:\s*(\S+)\s*$", text, re.M)
        if not found:
            fail(f"{path.name}: extra 底下缺 default_lang，首頁的偏好轉址會判錯語系")
            continue
        seen[path.name] = found.group(1)
    if len(set(seen.values())) > 1:
        detail = "、".join(f"{k} 是 {v}" for k, v in seen.items())
        fail(f"三份設定的 default_lang 對不起來（{detail}）")


def test_default_lang_sits_at_the_site_root() -> None:
    """default_lang 那一筆的 link 要是站台根，也就是其餘語系 link 的共同前綴。"""
    for path in CONFIGS:
        text = path.read_text(encoding="utf-8")
        found = re.search(r"^  default_lang:\s*(\S+)\s*$", text, re.M)
        if not found:
            continue
        entries = alternate_entries(text)
        target = [link for lang, link in entries if lang == found.group(1)]
        if not target:
            fail(
                f"{path.name}: default_lang 是 {found.group(1)}，"
                f" 對不上 alternate 的任何一筆（{', '.join(lang for lang, _ in entries)}）"
            )
            continue
        others = [link for lang, link in entries if lang != found.group(1)]
        strays = [link for link in others if not link.startswith(target[0])]
        if strays:
            fail(
                f"{path.name}: default_lang 指向 {target[0]}，"
                f" 但 {', '.join(strays)} 不在它底下，那就不是站台根"
            )


def test_base_html_reads_default_lang() -> None:
    """base.html 的 DEFAULT_LANG 要讀設定，不要回頭去取 alternate 的第一筆。"""
    text = BASE.read_text(encoding="utf-8")
    found = re.search(r"var DEFAULT_LANG = \{\{(.*?)\}\};", text, re.S)
    if not found:
        fail(f"{BASE.name}: 找不到 DEFAULT_LANG 的賦值")
        return
    expr = found.group(1)
    if "config.extra.default_lang" not in expr:
        fail(f"{BASE.name}: DEFAULT_LANG 沒有讀 config.extra.default_lang")
    if "alternate" in expr:
        fail(
            f"{BASE.name}: DEFAULT_LANG 又跟 extra.alternate 的順序綁在一起了。"
            " 選單順序是版面決定，根路徑是誰是部署決定，理由見本檔檔頭。"
        )


def test_hreflang_is_absolute() -> None:
    """hreflang 要是完整網址並帶 x-default。2026-12 之前輸出的是 /docs/ 開頭的路徑。"""
    text = HREFLANG.read_text(encoding="utf-8")
    if "config.site_url" not in text:
        fail(f"{HREFLANG.name}: 主機沒有取自 config.site_url，hreflang 會變成相對路徑")
    if 'hreflang="x-default"' not in text:
        fail(f"{HREFLANG.name}: 沒有 x-default")


def declared_languages(text: str) -> list[str] | None:
    """front matter 的 `languages: [..]`，沒寫回傳 None。"""
    front = re.match(r"---\n(.*?)\n---\n", text, re.S)
    found = front and re.search(r"^languages:\s*\[(.*?)\]\s*$", front.group(1), re.M)
    return [lang.strip() for lang in found.group(1).split(",")] if found else None


def test_partial_translations_declare_languages() -> None:
    """languages 要跟實際有檔案的語系一致，三個語系都有的頁面不必寫。"""
    docs = ROOT / "docs"
    pages = {
        lang: {p.relative_to(docs / lang).as_posix() for p in (docs / lang).rglob("*.md")}
        for lang in LANG_DIRS
    }
    for name in sorted(set().union(*pages.values())):
        have = [lang for lang in LANG_DIRS if name in pages[lang]]
        for lang in have:
            declared = declared_languages((docs / lang / name).read_text(encoding="utf-8"))
            if declared is None and len(have) == len(LANG_DIRS):
                continue
            if sorted(declared or []) != sorted(have):
                fail(
                    f"{lang}/{name}: 只有 {', '.join(have)} 有這一頁，"
                    f"front matter 要寫 languages: [{', '.join(have)}]"
                    if len(have) < len(LANG_DIRS)
                    else f"{lang}/{name}: 三個語系都有這一頁，languages 可以拿掉"
                )


def main() -> int:
    for fn in [
        test_menu_renders_every_language,
        test_current_language_is_hidden,
        test_current_lang_matches_an_alternate,
        test_every_language_is_current_somewhere,
        test_default_lang_is_the_same_everywhere,
        test_default_lang_sits_at_the_site_root,
        test_base_html_reads_default_lang,
        test_hreflang_is_absolute,
        test_partial_translations_declare_languages,
    ]:
        fn()
    if failures:
        print(f"FAILED ({len(failures)})")
        for f in failures:
            print("  " + f)
        return 1
    print("lang switcher tests passed")
    return 0


if __name__ == "__main__":
    sys.exit(main())

"""產生 `offline-index.json`：這個語系有哪些頁面、屬於哪個章節、多大。

離線內容管理頁（`offline.md`）用它列出可勾選的清單，讀者自己決定要把哪些頁面
留在裝置上。沒有這份索引的話，管理頁就只能顯示 service worker 那三份硬編清單，
而那些清單刻意排除了身分敏感的頁面，讀者反而拿不到那幾頁。

排除的判準寫在 `docs/zh-TW/sw.js` 的 `CORE_PAGES_ZH` 上方：指導單一受威脅身分的
頁面不進預設下載，因為 Cache Storage 裡躺著那些頁面本身就是指向性證據。這份索引
不重複那條判準，它列出全部頁面，「預設下載了哪些」由 service worker 回答，管理頁
把兩邊疊起來呈現。網站不替讀者決定，讀者自己知情選擇。

三語系是三次獨立的 mkdocs 執行，各自產出自己那一份，寫進各自的 site_dir 根目錄。

`paths` 是起步路徑各自連到哪些頁面。`start/index.md` 上的路徑下載按鈕靠它知道「存下
這條路徑」實際要送哪些網址。清單從起步區自己的 Markdown 連結解析，起步區改了連結這裡
就跟著變，不另外維護一份會脫節的名單。路徑有兩種寫法：

- 獨立的起步頁（`start/everyone.md`），整頁是一條路徑，敏感提醒看該頁 frontmatter 的
  `offline_caution: true`
- 起步索引頁裡的一個 `##` 小節。公民團體、新聞媒體、獨立記者三條 2026-12 併進
  `start/index.md`（toomore/anoni-net-ws#544），索引頁 frontmatter 的 `offline_paths`
  列出哪幾個小節是路徑（`id` 對到小標的 `{#id}`）與各自的 `caution`。清單只取該小節
  到下一個 `##` 之間的連結，路徑的網址是 `start/#<id>`，標題是小標的文字

兩種的清單都以起步頁自己（索引頁或獨立頁）排第一，讀者離線時才有地方看這條路徑的說明。

`bytes` 是渲染後 HTML 的位元組數，不含圖片與 CSS/JS。頁面自己引用的圖與程式列在
`assets`，大小在 `assetBytes` 與全域的 `assets` 表，讀者勾一頁時兩者一起下載，管理頁
去重之後加總，顯示的就是實際會增加的量。每一頁都載入的那批不算在個別頁面頭上，
寫在 `shell` 交給 service worker 預快取。
"""

import json
import logging
import posixpath
import re
from collections import Counter
from pathlib import Path

log = logging.getLogger("mkdocs.hooks.offline_index")

# 頁面自己引用的資產。存離線副本時只抓 HTML 的話，讀者離線打開會缺圖，而互動類的
# 頁面（小工具）連跑都跑不起來，它的程式與資料就在這裡面。
#
# 抓 <img>、<script>、<use> 與 <link>。theme 自己那批帶雜湊檔名的 CSS 與 JS 由
# _ASSET_SKIP_PREFIXES 濾掉，它們寫在 sw.js 的 SHELL_ASSETS 裡。
_ASSET_PATTERNS = (
    re.compile(r'<img[^>]+src="([^"]+)"'),
    re.compile(r'<script[^>]+src="([^"]+)"'),
    # 導覽列圖示的 sprite（hooks/nav_icon_sprite.py）。每一頁都引用，會落進 shell。
    # 只收指向別的檔案的，#開頭的是同一份文件裡的參照，沒有東西要下載。
    re.compile(r'<use[^>]+href="([^"#]+)#'),
)
_ASSET_SKIP_PREFIXES = ("assets/javascripts/", "assets/stylesheets/")

# <link> 的 rel 只收這兩種。同一個標籤也用在 canonical、alternate 與 preconnect，
# 那些指的是頁面或第三方主機，存進離線副本沒有用。
#
# 2026-09-04 補上。站台自己的 stylesheets/extra.css 每一頁都載入，而它既不在
# SHELL_ASSETS 也不在頁面資產裡，兩邊都以為對方負責。那一份是 render-blocking 的，
# 離線時取不到的話讀者看到的是一片空白，其他資產缺了頂多是破圖。
_LINK_PATTERN = re.compile(r"<link[^>]*>")
_LINK_REL = re.compile(r'rel="([^"]+)"')
_LINK_HREF = re.compile(r'href="([^"]+)"')
_LINK_RELS = frozenset(("stylesheet", "manifest"))

# 頁面用得到但沒寫在 HTML 標籤裡的東西（例如小工具在 JS 裡 fetch 的字典），
# 由該頁的 frontmatter 自己宣告：
#
#     ---
#     offline_assets:
#       - utils/asian-diceware-7776.txt
#     ---
_ASSET_META_KEY = "offline_assets"


def _page_assets(html, url, meta):
    """這一頁引用到的站內資產，回相對於該語系建置根目錄的路徑。"""
    found = set()

    def take(raw):
        if raw.startswith(("http://", "https://", "//", "data:")):
            return
        path = posixpath.normpath(posixpath.join(url, raw)).lstrip("/")
        if path.startswith(_ASSET_SKIP_PREFIXES):
            return
        found.add(path)

    for pattern in _ASSET_PATTERNS:
        for raw in pattern.findall(html):
            take(raw)
    for tag in _LINK_PATTERN.findall(html):
        rel = _LINK_REL.search(tag)
        href = _LINK_HREF.search(tag)
        if not rel or not href:
            continue
        if not (set(rel.group(1).split()) & _LINK_RELS):
            continue
        take(href.group(1))
    for declared in (meta or {}).get(_ASSET_META_KEY, []) or []:
        found.add(str(declared).lstrip("/"))
    return sorted(found)

OUTPUT_NAME = "offline-index.json"

# 不列進管理頁的頁面。管理頁自己、離線落腳頁與 404 沒有離線留存的意義，
# 前兩者由 service worker 的預快取直接負責，讀者不必也不該自己去勾。
SKIP_URLS = {"offline/", "not-stored/", "404.html", "tags/"}

# blog plugin 生成的聚合頁：分頁、年份彙整、分類索引。內容都在個別文章裡，
# 讓讀者勾這些只會下載到一堆重複的摘要。
SKIP_SEGMENTS = ("/page/", "/archive/", "/category/")

# 起步頁的目錄與 Markdown 站內連結的形狀：](../a/b.md#anchor) 與 ](./a.md)。
# 圖片 ![](../assets/x.png) 也會被抓到，_link_url 看副檔名把非 .md 的丟掉。
_START_DIR = "start/"
RE_MD_LINK = re.compile(r"\]\((\.{1,2}/[^)\s]+)\)")
_CAUTION_META_KEY = "offline_caution"
# 起步索引頁 frontmatter 裡宣告「哪幾個 ## 小節是一條路徑」的欄位
_SECTIONS_META_KEY = "offline_paths"
RE_H2 = re.compile(r"^##(?!#)\s+(.*?)\s*$")
RE_ATTR_ID = re.compile(r"\{[^}]*#([^\s}]+)[^}]*\}\s*$")
RE_EMOJI = re.compile(r":[a-z0-9_+-]+:", re.IGNORECASE)

# 收集在模組層級。mkdocs 一次執行只建一個語系，三語系是三個 process，不會互相污染。
_pages = []
# 起步路徑各自連到哪些頁面，url -> {"pages": [...], "caution": bool, "title": str | None}
_paths = {}
# nav 上每一頁的 url，照側邊欄順序。paths 照它排，跟起步索引頁上五張卡的順序一致。
_nav_urls = []
# nav 樹走過一遍得到的章節順序。管理頁照這個排，讀者在側邊欄看到什麼順序，
# 在這裡就看到什麼順序。
_order = []


def _nav_path(page):
    """這一頁在 nav 上的章節路徑，由外而內。不在 nav 裡的頁面回空 list。"""
    node = getattr(page, "parent", None)
    path = []
    while node is not None:
        title = getattr(node, "title", None)
        if title:
            path.append(title)
        node = getattr(node, "parent", None)
    path.reverse()
    return path


def _nav_titles(page):
    """回傳 (頂層章節, 第二層章節)。

    nav 最深有三層（指南 > 工具 > 連線層：Tor 工具家族）。管理頁只取到第二層，
    第三層的頁面併回它所屬的第二層章節。全展開會變成三十組，其中好幾組只有兩三頁，
    那份清單比現在更難看起。取兩層之後對得上側邊欄折起來時的樣子。
    """
    path = _nav_path(page)
    if not path:
        return None, None
    return path[0], (path[1] if len(path) > 1 else path[0])


def _key(group, section):
    return (group or "") + "|" + (section or "")


def on_nav(nav, config, **kwargs):
    """記下 nav 的章節順序。

    不能靠頁面被處理的先後：mkdocs 是照檔案路徑的字母序跑 on_post_page，那個順序
    跟讀者在側邊欄看到的完全對不上（「進階」會排在「概念」前面，零星的單頁散在
    中間）。這裡走一次 nav 樹，拿到的才是側邊欄的順序。
    """
    _order.clear()
    _nav_urls.clear()

    def walk(items, path):
        for item in items:
            if getattr(item, "is_section", False):
                walk(item.children, path + [item.title])
            elif getattr(item, "is_page", False):
                key = _key(path[0] if path else None, path[1] if len(path) > 1 else (path[0] if path else None))
                if key not in _order:
                    _order.append(key)
                url = getattr(item, "url", None)
                if url is not None:
                    _nav_urls.append(url)

    walk(nav.items, [])


def _src_uri(page):
    """這一頁的原始檔路徑（相對 docs_dir）。沒有 file 物件時從 url 推回去。"""
    file = getattr(page, "file", None)
    src = getattr(file, "src_uri", None) if file is not None else None
    if src:
        return src
    return page.url.rstrip("/") + ".md"


def _link_url(src_dir, link):
    """Markdown 的相對連結換成建置後的網址，非 .md 的回 None。

    照 use_directory_urls 的規則：a/b.md 是 a/b/，a/index.md 是 a/。錨點去掉，
    存離線副本抓的是整頁。
    """
    target = link.split("#", 1)[0]
    if not target.endswith(".md"):
        return None
    path = posixpath.normpath(posixpath.join(src_dir, target)).lstrip("/")
    if path == "index.md":
        return ""
    if path.endswith("/index.md"):
        return posixpath.dirname(path) + "/"
    return path[:-3] + "/"


def _collect(src_dir, own_url, markdown):
    """一段 Markdown 連到的頁面，起步頁自己排第一。

    連到其他起步頁的連結不列（那是另一條路徑的入口），頁內錨點的 `](#id)` 本來就不在
    RE_MD_LINK 的範圍。連到的頁面存不存在、有沒有進索引，等 on_post_build 對照 _pages 再篩。
    """
    pages = [own_url]
    for link in RE_MD_LINK.findall(markdown):
        url = _link_url(src_dir, link)
        if url is None or url.startswith(_START_DIR) or url in pages:
            continue
        pages.append(url)
    return pages


def _h2_sections(markdown):
    """切出每個帶 {#id} 的 ## 小節，回傳 {id: (標題, 內文)}。跳過 code fence 裡的 #。"""
    sections = {}
    current = None
    in_fence = False
    for line in markdown.split("\n"):
        if line.lstrip().startswith("```"):
            in_fence = not in_fence
        heading = None if in_fence else RE_H2.match(line)
        if heading or (not in_fence and line.startswith("# ")):
            current = None
            attr = RE_ATTR_ID.search(heading.group(1)) if heading else None
            if attr:
                title = RE_EMOJI.sub("", heading.group(1)[: attr.start()]).strip()
                current = attr.group(1)
                sections[current] = (title, [])
            continue
        if current is not None:
            sections[current][1].append(line)
    return {key: (title, "\n".join(lines)) for key, (title, lines) in sections.items()}


def _index_paths(page, src_dir, markdown, meta):
    """起步索引頁 frontmatter 的 offline_paths 宣告的那幾個 ## 小節，各記成一條路徑。

    宣告了卻找不到小節、或小節裡一個站內連結都沒有，用 warning 讓 strict 建置紅。
    這兩種的症狀都是按鈕少一顆或存下去只有索引頁，而建置照樣綠。
    """
    declared = meta.get(_SECTIONS_META_KEY) or []
    if not declared:
        return
    sections = _h2_sections(markdown)
    for item in declared:
        key = item.get("id") if isinstance(item, dict) else None
        if not key or key not in sections:
            log.warning("offline_index: %s 的 %s 宣告了 %r，找不到帶這個 id 的 ## 小節", page.url, _SECTIONS_META_KEY, key)
            continue
        title, body = sections[key]
        pages = _collect(src_dir, page.url, body)
        if len(pages) < 2:
            log.warning("offline_index: %s#%s 這條路徑沒有連到任何站內頁面", page.url, key)
        _paths[f"{page.url}#{key}"] = {
            "pages": pages,
            "caution": bool(item.get("caution")),
            "title": title,
        }


def on_page_markdown(markdown, page, config, files=None, **kwargs):
    """起步區的頁面，記下各條路徑連到哪些頁面。

    start/ 底下 index.md 以外的頁面整頁是一條路徑。index.md 本身不算一條，只有它
    frontmatter 的 offline_paths 宣告的小節各算一條，見 _index_paths。
    """
    src = _src_uri(page)
    if not src.startswith(_START_DIR):
        return markdown
    src_dir = posixpath.dirname(src)
    meta = getattr(page, "meta", None) or {}
    if src == _START_DIR + "index.md":
        _index_paths(page, src_dir, markdown, meta)
        return markdown
    _paths[page.url] = {
        "pages": _collect(src_dir, page.url, markdown),
        "caution": bool(meta.get(_CAUTION_META_KEY)),
        "title": None,
    }
    return markdown


def on_post_page(output, page, config, **kwargs):
    url = page.url
    if url in SKIP_URLS:
        return output
    if any(segment in "/" + url for segment in SKIP_SEGMENTS):
        return output
    group, section = _nav_titles(page)
    _pages.append(
        {
            "url": url,
            "title": page.title,
            "group": group,
            "section": section,
            "bytes": len(output.encode("utf-8")),
            # 資產等 on_post_build 再從寫出來的 HTML 解析，理由見 _collect_assets
            "meta": dict(getattr(page, "meta", None) or {}),
        }
    )
    return output


def _collect_assets(site_dir):
    """從建置產物解析每一頁引用的資產。

    不在 on_post_page 做，因為那時看到的還不是最終的 HTML。material 的 privacy
    外掛會把外部圖片下載到本地再改寫網址，而它跑在這支之後，所以那個階段看到的
    `assets/external/...` 還是原本的 https://github.com/... ，會被當成外部網址濾掉。
    實測有兩張圖就是這樣漏掉的。改讀寫出來的檔案，看到的跟讀者拿到的是同一份。
    """
    for entry in _pages:
        target = site_dir / entry["url"] / "index.html"
        try:
            html = target.read_text(encoding="utf-8")
        except OSError:
            entry["assets"] = []
            continue
        entry["assets"] = _page_assets(html, entry["url"], entry["meta"])


def on_post_build(config, **kwargs):
    if not _pages:
        log.warning("offline_index: 沒有收集到任何頁面，不產生 %s", OUTPUT_NAME)
        return

    site_dir = Path(config["site_dir"])
    _collect_assets(site_dir)

    # 每頁都載入的東西不算在個別頁面頭上。目前是 mkdocs-charts-plugin 那組 Vega：
    # 每頁 808 KB，而真正畫圖表的只有三篇。那種東西跟頁面內容無關，讀者勾一頁就
    # 揹一份不合理。門檻取一半，只有真的全站共用才會落進來。
    #
    # 它們改寫進索引的 shell 欄位交給 service worker 預快取。2026-09-04 之前這裡
    # 只是把它們丟掉，而 SHELL_ASSETS 那份手寫清單也沒收，於是每一頁都要的
    # stylesheets/extra.css 從來沒有進過任何一個快取。讀者按了「全部存到裝置」，
    # 227 頁的 HTML 一頁不缺，離線打開卻是白的。
    counts = Counter()
    for entry in _pages:
        counts.update(entry["assets"])
    shared = {path for path, n in counts.items() if n > len(_pages) / 2}
    if shared:
        log.info(
            "offline_index: %d 個資產每頁都載入，改列進 shell 交給預快取（%s）",
            len(shared),
            "、".join(sorted(shared)),
        )

    def asset_size(path):
        try:
            return (site_dir / path).stat().st_size
        except OSError:
            # 建置產物裡找不到就當 0。少算大小總比讓整份索引產不出來好，
            # 真的漏了會在 check_precache.mjs 那邊現形。
            return 0

    # 依 nav 的章節分組。用 (頂層, 所屬章節) 當依據而不是 URL 的第一段：網站的
    # 「關於我們」底下是 about/、contact.md 與 help/ 三個不同目錄，照 URL 分會變成
    # 三組各一頁，散在清單裡不知道從何看起，而在側邊欄上它們本來就是同一節。
    groups = {}
    for entry in _pages:
        key = _key(entry["group"], entry["section"])
        group = groups.setdefault(
            key,
            {
                "key": key,
                "group": entry["group"] or "",
                "title": entry["section"] or "",
                "pages": [],
            },
        )
        assets = [path for path in entry["assets"] if path not in shared]
        group["pages"].append(
            {
                "url": entry["url"],
                "title": entry["title"],
                "bytes": entry["bytes"],
                "assets": assets,
                # 這一頁自己的資產加起來多大。同一張圖被多頁引用時各頁都會算一次，
                # 實際存下來只有一份，去重是管理頁的事（它才知道讀者勾了哪些）。
                "assetBytes": sum(asset_size(path) for path in assets),
            }
        )

    # nav 走過的先排。nav 上沒有的插回同一個頂層章節的尾巴，不要一律丟到最後：
    # blog 外掛的文章結構在 on_nav 之後才建，一律附在後面的話「近期公告」會離它的
    # 「資訊更新」隔著整個社群，讀者不會知道那兩者是同一節。
    ordered = [groups.pop(key) for key in _order if key in groups]
    for group in groups.values():
        at = len(ordered)
        for index, existing in enumerate(ordered):
            if existing["group"] == group["group"]:
                at = index + 1
        ordered.insert(at, group)

    sections = []
    for group in ordered:
        sections.append(
            {
                "key": group["key"],
                # nav 上的名稱優先。整份索引就是側邊欄的投影，名稱不一致的話
                # 讀者得自己在兩邊之間對照。
                "title": group["title"] or group["group"] or group["pages"][0]["title"],
                "group": group["group"],
                "bytes": sum(page["bytes"] for page in group["pages"]),
                # 章節的資產大小去重，同一張圖在這一章出現幾次都只算一次
                "assetBytes": sum(
                    asset_size(path)
                    for path in {
                        asset for page in group["pages"] for asset in page["assets"]
                    }
                ),
                "pages": group["pages"],
            }
        )

    every_asset = {
        asset
        for section in sections
        for page in section["pages"]
        for asset in page["assets"]
    }
    # 起步路徑。只留真的進了索引的頁面（連到 offline.md 那種被排除的就不送）。
    # 獨立起步頁的標題用頁面自己的標題，索引頁小節的標題用小標的文字。順序照 nav，
    # 索引頁的幾個小節跟著索引頁的位置、照頁內的先後，跟索引頁上的卡片順序一致。
    known = {entry["url"]: entry for entry in _pages}

    def nav_position(url):
        base = url.split("#", 1)[0]
        return _nav_urls.index(base) if base in _nav_urls else len(_nav_urls)

    ordered_paths = sorted(_paths, key=nav_position)
    paths = []
    for url in ordered_paths:
        entry = _paths[url]
        paths.append(
            {
                "url": url,
                "title": entry.get("title") or (known[url]["title"] if url in known else url),
                "pages": [page for page in entry["pages"] if page in known],
                "caution": entry["caution"],
            }
        )

    index = {
        "lang": config["theme"]["language"],
        # 每頁都載入的那批樣式、腳本與 manifest。service worker 把它當 app shell
        # 的一部分預快取，跟著讀者當下的語系走。清單由建置算出來，sw.js 不再需要
        # 手寫一份，頁面改了引用什麼這裡就跟著變。
        "shell": sorted(shared),
        # 每個資產多大。管理頁要算的是「勾這幾頁實際會下載多少」，資產要先去重才
        # 知道，所以給一張全域的表。只有每頁的合計是不夠的：同一張圖被三頁引用時，
        # 管理頁沒有辦法從合計裡把它拆出來，只能估，而估出來會差到兩倍以上。
        "assets": {path: asset_size(path) for path in sorted(every_asset)},
        "sections": sections,
        "paths": paths,
    }
    target = Path(config["site_dir"]) / OUTPUT_NAME
    target.write_text(
        json.dumps(index, ensure_ascii=False, separators=(",", ":")), encoding="utf-8"
    )
    total = sum(len(section["pages"]) for section in sections)
    log.info(
        "offline_index: %s 收錄 %d 頁、%d 個章節、%d 個資產（去重後 %.1f MB）",
        OUTPUT_NAME,
        total,
        len(sections),
        len(every_asset),
        sum(asset_size(path) for path in every_asset) / 1024 / 1024,
    )
    if paths:
        log.info(
            "offline_index: %d 條起步路徑，各連到 %s 頁",
            len(paths),
            "、".join(str(len(path["pages"])) for path in paths),
        )
    _pages.clear()
    _paths.clear()

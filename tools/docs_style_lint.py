#!/usr/bin/env python3
"""anoni.net/docs 編輯標準掃描器（Tier 1）。

把社群首頁「寫作風格規範」（https://anoni.net/join/writing-style/）裡可機器判斷的硬規則做成檢查，輸出 file:line 與
規則代碼。語意層的規則（去 AI 味、安全配方、操作者帳號、三段對稱）需 AI 或人工
複審，不在此掃描，清單見 tools/README.md。

用法：
    python3 tools/docs_style_lint.py <檔案或目錄> [...]
    python3 tools/docs_style_lint.py --no-warn <path>     # 只看 error
    python3 tools/docs_style_lint.py --format json <path>

掃描前會剝除 fenced code、inline code、HTML 註解、Markdown 連結的 URL 與裸 URL，
避免在程式碼與網址上誤判。front matter 不套用內文標點規則，只做欄位檢查。em-dash
規則對下列情況放行：表格空資料格佔位（| — |）、引用的連結標題（[原文標題](url)，
照錄來源原文）、以及 docs/en 英文檔（破折號在英文是正常排版）。

exit code：有任一 error 回 1，否則回 0（warn 不影響 exit code）。
"""
from __future__ import annotations

import argparse
import subprocess
import json
import re
import sys
from pathlib import Path

# 嚴重度
ERROR = "error"
WARN = "warn"

# (代碼, 嚴重度, 已編譯 regex, 訊息)。regex 跑在「已剝除程式碼/URL」的內文上。
PROSE_RULES = [
    ("em-dash", ERROR, re.compile(r"—"),
     "禁用破折號「—」，改用冒號、逗號或拆成兩句"),
    ("semicolon", ERROR, re.compile(r"；"),
     "避免分號「；」，改用「。」或拆句"),
    ("fullwidth-slash", ERROR, re.compile(r"／"),
     "不使用全形「／」，並列用「、」，需斜線用半形 /"),
    # 中文句子裡的半形逗號，中英混排時最容易誤打。只認兩側都是漢字的情況，英文、
    # 數字與程式碼裡的半形逗號不會命中（code span 已在 strip_noise 剝掉）
    ("halfwidth-comma", WARN, re.compile(r"[\u4e00-\u9fff],(?=[\u4e00-\u9fff])"),
     "中文句子裡的逗號用全形「，」"),
    ("bushi-ershi", ERROR, re.compile(r"不是[^。！？\n]{0,40}?而是"),
     "禁用「不是…而是…」句型，改用正向直述"),
    ("buzhi-ershi", ERROR, re.compile(r"不再只是[^。！？\n]{0,40}?而是"),
     "禁用「不再只是…而是…」句型，改用正向直述"),
    # 同一個句型把「而」省掉，靠逗號銜接。上面兩條只認字面的「而是」，這個變體
    # 整個漏掉，全站累積了 16 處，其中幾處還是翻譯版本比 zh-TW 落後留下來的。
    ("bushi-doushi", ERROR, re.compile(r"不是[^。！？\n]{0,30}?，\s*(?:是|就是)[^。！？\n]"),
     "禁用「不是…，是…」句型（「不是…而是…」省略「而」的寫法），改用正向直述"),
    ("quote-juxtapose", ERROR, re.compile(r"」「"),
     "並列引號之間要加「、」（「甲」、「乙」）"),
    # 定義句型，偶有正當用法（指的是），列為 warn
    ("definition-phrasing", WARN, re.compile(r"(談的是|指的是|涵蓋的是)"),
     "避免「談的是/指的是/涵蓋的是」，直接把定義說完整"),
    # 機器欄位名直接出現在內文，提醒人性化（附原文）
    ("machine-field", WARN, re.compile(r"\bweb_connectivity\b"),
     "機器欄位名請人性化並附原文，例：網路連線測試（Web Connectivity）"),
    # 段落開頭的粗體整句，是 AI 寫作的典型模式，屬「精簡與去 AI 味」那一節。
    # 只攔「粗體內容自成一句、以句號收尾」的形式，例：**位置。** 後面接內文。
    # 粗體詞當句子成分（**對照日**用同樣的參數）與清單標籤（**資料來源**：…）不在
    # 此限，兩者都不帶句號，regex 因此以「。」為判準。改法要看語境（並列的升成小
    # 標題，單獨一段改寫成正常句子），機器不宜代勞，列 warn。
    # 前面那一段可選的清單符號是後來補的。原本只錨在行首，清單項目前面的「- 」
    # 會把整條規則擋掉，而並列項目正是最常寫成粗體整句的地方。全站掃出來 386 處，
    # 其中 344 處在清單裡，等於這條規則有九成的時間是沒有作用的。
    ("bold-lead-sentence", WARN, re.compile(r"^\s*(?:[-*+]\s+|\d+\.\s+)?\*\*[^*\n]+(?:。\*\*|\*\*。(?=\s*\S))"),
     "段落開頭不要用粗體整句，並列項目改成「**標籤**：內文」或升成小標題"),
    # 規範的「結論。說明」句型，也就是段落先用一句話下判斷、句號收尾，才開始解釋。
    # 下面三條只認段落開頭，清單項目、標題與表格不算。lead-count 與 setup-colon 的
    # 寫法很固定，誤報少。lead-short 用長度猜，大約一半是正當的短句（例如操作步驟），
    # 只提醒。
    ("lead-count", WARN, re.compile(
        r"^\s*(?![-*+#|>]|\d+\.\s)[^，。：！？\n]{0,16}(?:(?<!所)有|[分成為为])(?:[二兩两三四五六七八九十幾几]|\d+)\s*"
        r"(?:件|個|个|項|项|點|点|種|种|類|类|層|层|步|條|条)[^，。：！？\n]{0,16}。(?=\s*\S)"),
     "段落不要用「有兩件事…。」這種報數句開頭，直接寫第一件事，或併進後面的句子"),
    # 冒號結尾的同一種句子。只認「有」加泛稱的量詞，「有兩個選項：」與「分兩類：」放行
    ("lead-count", WARN, re.compile(
        r"^\s*(?![-*+#|>]|\d+\.\s)[^，。：！？\n]{0,16}(?<!所)有(?:[二兩两三四五六七八九十幾几]|\d+)\s*"
        r"(?:件|項|项|點|点|類|类)[^，。：！？\n]{0,16}："),
     "段落不要用「有三類東西…：」這種報數句開頭，直接寫出是哪些"),
    ("setup-colon", WARN, re.compile(
        r"^\s*(?![-*+#|>]|\d+\.\s)[^，。：！？\n]{0,16}(?:的是：(?=\s*\S)|很(?:簡單|简单|具體|具体|清楚|日常|明確|明确)：)"),
     "不用「評語：展開」的鋪墊，把評語刪掉，直接寫具體的事"),
    ("lead-short", WARN, re.compile(
        r"^\s*(?![-*+#|>!?]|\d+\.\s)[^，。：、！？\[（「\n]{4,18}。(?=\s*\S)"),
     "段落以短句加句號開頭，像是先下結論再解釋的話，用逗號併進後面的句子"),
    ("source-lead", WARN, re.compile(
        r"^\s*(?![-*+#|>]|\d+\.\s)(?:\d{4} 年(?: ?\d+ 月)?(?: ?\d+ 日)?[^，。\n]{0,24}(?:報告|报告|公告|報導|报导|报道)"
        r"|(?:根據|根据|依據|依据|依)[^，。\n]{2,30}(?:報告|报告|報導|报导|报道|評估|评估|調查|调查)，)"),
     "段落不用日期與出處開頭，先寫這件事對讀者的影響，出處放後面或參考資料"),
    # 「V 得 + 結果」表示能不能做到，改用「可以」、「能」加動詞。表示程度的
    # 「V 得 + 補語」（解釋得清楚）不必改，所以只列結果補語。
    ("ability-de", WARN, re.compile(
        r"(?:看|認|认|找|查|連|连|收|聯絡|联络|联系|搜|買|买|讀|读|抓|辨識|识别|分辨|掃|扫|裝|装|開|开|做|抽)得(?:到|出|起|完|成)"
        r"|(?:擋|挡|守|撐|撑)得住"),
     "表示能不能做到的「V 得 + 結果」改用「可以」、「能」加動詞（找得到改成可以找到）"),
    ("long-sentence", WARN, re.compile(r"[^。！？：\n|]*(?:，[^。！？：，\n|]*){5}"),
     "一句話接了四個以上的逗號分句，拆成兩句"),
]

# 「談好六件事」、「要約定的六件事」這種報數，說了數量卻沒有說內容。段落、標題、條列、
# 表格與 front matter 的標題與摘要都算，不限段落開頭。#780 就是把 lead-count 沒有涵蓋的
# 位置全部用了一遍。「是兩件事」表示兩者不同，不是報數，放行。
COUNT_THINGS_RE = re.compile(r"(?<!是)(?<!不同的)(?:[二兩两三四五六七八九十幾几]|\d+)\s*件(?:大|小)?事")
COUNT_THINGS_MSG = "不用「六件事」這種報數，直接寫出是哪些事，標題改用內容的名稱"
FM_TEXT_RE = re.compile(r"^(?:title|description|summary)\s*:")

# docs/en 的規則集。英文版的編輯標準見 https://anoni.net/en/join/writing-style/
#（原始檔在 anoni-net/www），跟中文那套是兩組獨立規則，不是翻譯：破折號與分號在英文
# 是正常標點，「不是…而是…」「這」堆疊這類判準在英文不存在。
#
# 這裡只實作能用純模式判斷的兩條。擬人化（文件說話、軟體「看到」）與翻漏（zh-TW
# 具名資訊在 en 被換成上位詞）都要理解語意，不適合寫成 regex，前者靠人工 review，
# 後者的判準寫在社群首頁的 https://anoni.net/join/i18n/（原始檔在 anoni-net/www）。
PROSE_RULES_EN = [
    # 中文那條以「。」為判準，英文版換成句點。清單標籤（**Data source**: …）與
    # 句子成分（the **control day** uses …）都不帶句點，不會命中。
    ("bold-lead-sentence", WARN, re.compile(r"^(?:[-*+]\s+|\d+\.\s+)?\*\*[^*\n]+\.\*\*"),
     "段落開頭不要用粗體整句，並列項目改成「**標籤**：內文」或升成小標題"),
    # 機器欄位名，中英通用
    ("machine-field", WARN, re.compile(r"\bweb_connectivity\b"),
     "機器欄位名請人性化並附原文，例：Web Connectivity"),
]

# 標題的「主題：說明」冒號句構。中英兩組寫作風格規範都有這條規則，三個語系都掃。
#
# 2026-08 起先只掃 docs/en。當時 zh 有 194 處既有命中，而規範寫著「既有文章不必
# 回頭改寫」，全面報警跟那個但書對不上。2026-12 文件站部落格下架，規範的豁免條文
# 一併刪掉，zh 從那時起一起掃。既有的命中仍列在 GRANDFATHERED，理由見那裡。
#
# 照錄外部來源原始標題時是例外（翻譯文章的連結文字），機器判斷不出來，列 warn。
#
# 站上幾乎每個標題都以 Material 圖示開頭（# :material-lock-outline: 標題），那對
# 冒號在語法上不是句構的一部分，檢查前要先剝掉，否則整站的標題都會誤報。
HEADING_RE = re.compile(r"^#{1,6}\s+(.*)$")
MD_ICON_RE = re.compile(r":[a-z0-9_-]+:")
# 冒號後要有內容才算，「## Note:」這種行尾冒號不命中。
# 半形冒號要求後面有空白，避免命中 a:b 這類非句構寫法；全形冒號本身就帶字距，
# 中文標題「標題：說明」不會有空白。
TITLE_COLON_BODY_RE = re.compile(r"\S:\s+\S|\S：\s*\S")
# 編號式標題不算冒號句構：Workshop 1: …、Step 2: …、第 3 天：…、步驟一：…、
# Option A: …。那是列舉的序號，不是拿冒號代替一句完整的話。判準是冒號前只有一個
# 詞加一個序號，序號可以是阿拉伯數字、中文數字，或單一個大寫拉丁字母。
NUMBERED_HEADING_RE = re.compile(
    r"^\s*\S{1,12}\s*(?:\d+|[一二三四五六七八九十百]+|[A-Z])\s*[天週周章節节部步篇講讲場场題题]?\s*[:：]")


def has_title_colon(clean: str) -> bool:
    """標題行剝掉 Material 圖示後，是否仍是「主題：說明」的冒號句構。"""
    m = HEADING_RE.match(clean)
    if not m:
        return False
    heading = MD_ICON_RE.sub("", m.group(1))
    if NUMBERED_HEADING_RE.match(heading):
        return False
    return bool(TITLE_COLON_BODY_RE.search(heading))

# 句首 AI 套語（套用在剝除後、每行去掉清單/引言標記後的開頭）
AI_OPENERS = ["值得注意的是", "總的來說", "綜上所述"]
AI_OPENER_RE = re.compile(r"^[\s>*\-+]*(" + "|".join(AI_OPENERS) + r")")

# 英文的對應套語，同樣列在百科的 Paragraph voice 一節
AI_OPENERS_EN = ["It is worth noting that", "In conclusion", "All in all"]
AI_OPENER_EN_RE = re.compile(r"^[\s>*\-+]*(" + "|".join(AI_OPENERS_EN) + r")", re.I)

# 「這／这」密集重複。貢獻者百科已有「避免『這…』開頭」，但沒有密度標準，實際校稿
# 時反覆處理的是同一句裡連著出現的指代堆疊，例：
#
#     這件事說明有人在賣這個概念，不等於這套技術已經在大規模運作
#
# 判定分兩種，命中任一就報：同一句 3 次以上，或相鄰兩個之間隔不到 ZHE_GAP + 1 個字。
# 距離門檻取 8，是對全站 429 篇試跑校準出來的，再放寬會開始收進正當用法（相隔十幾
# 個字的兩個「這」指涉不同對象，讀起來不重複）。改法要看語境（換成它指的名詞、拆句、
# 或整句重寫），機器不宜代勞，列 warn。
ZHE_RE = re.compile(r"[這这]")
# 「那」套同一組門檻。兩個字分別計數，「這份文件提到那個結論」各一次，不算堆疊。
NA_RE = re.compile(r"[那]")
DEMONSTRATIVE_RULES = (
    ("zhe-repeat", ZHE_RE, "這"),
    ("na-repeat", NA_RE, "那"),
)
ZHE_GAP = 8
# 句子單位。表格的 | 也算分隔，同一列不同格是獨立內容，不該互相累計。
ZHE_SPLIT = re.compile(r"[。！？|]")

# 口語「講」，扣掉常見正當詞。繁簡兩種寫法都收。
#
# 原本只比對正體「講」，zh-CN 完全不受檢查。實測 zh-CN 全站 86 個「讲」裡
# 83 個是正當複合詞，欠債很少，但規則本身的缺口會讓新寫的簡中內容一路漏掉。
# 「合講／合讲」（共同演講）與「講演／讲演」也是正當用法，一併收進例外清單。
JIANG_RE = re.compile(r"[講讲]")
JIANG_ALLOW = re.compile(
    r"(演講|講座|講師|講者|講習|講義|講堂|講稿|講話|講求|講究|講評|宣講|主講|開講|聽講|合講|講評|講演"
    r"|演讲|讲座|讲师|讲者|讲习|讲义|讲堂|讲稿|讲话|讲求|讲究|讲评|宣讲|主讲|开讲|听讲|合讲|讲演)"
)

# 兩岸用詞差異（貢獻者百科「用詞跟著臺灣走」）。跟口語詞用同一套比對，一起跑。
#
# 最後一個欄位是「簡體版也掃」。預設 False，因為這組規則的用意是「zh-TW 不要用中國
# 慣用詞」，zh-CN 本來就該用那些詞，對簡體版報「硬件要改成硬體」是反過來的。
#
# 原本這裡沒有這個欄位，靠的是 regex 多半用正體專有字形（「網絡」「服務器」「緩存」
# 「軟件」的第一個字簡體都不同形），簡體檔案碰巧不會命中。但「硬件」「端口」「兼容」
# 三個詞簡繁同形，zh-CN 全站因此吃到 137 個誤報。靠字形巧合擋不住，改成明講。
REGIONAL_RULES = [
    # 「站台」是少數兩岸都不慣用的：臺灣用「網站」，簡體那邊用「网站」，所以兩版都掃
    ("regional-term-site", re.compile(r"站台"), None,
     "「站台」是中國慣用詞，臺灣用「網站」（指這個站自己時也可以寫「文件站」）", True),
    ("regional-term-ecc", re.compile(r"糾錯"), None,
     "「糾錯」是中國慣用詞，臺灣用「容錯度」（error correction 的等級）", False),
    # 中國法律與新加坡法案的正式譯名照錄，那不是用詞選擇
    # 例外比對的視窗是命中處前後各兩字，「安全法」的「法」落在視窗外，所以只取「安全」
    ("regional-term-network", re.compile(r"網絡"), re.compile(r"(安全|謠言|法案)"),
     "「網絡」是中國慣用詞，臺灣用「網路」（照錄法案或機構的正式名稱時不在此限）", False),
    ("regional-term-server", re.compile(r"服務器"), None,
     "「服務器」是中國慣用詞，臺灣用「伺服器」", False),
    ("regional-term-port", re.compile(r"端口"), None,
     "「端口」是中國慣用詞，臺灣用「連接埠」或直接寫 port", False),
    ("regional-term-compat", re.compile(r"兼容"), None,
     "「兼容」是中國慣用詞，臺灣用「相容」", False),
    ("regional-term-cache", re.compile(r"緩存"), None,
     "「緩存」是中國慣用詞，臺灣用「快取」", False),
    ("regional-term-hardware", re.compile(r"硬件"), None,
     "「硬件」是中國慣用詞，臺灣用「硬體」", False),
    ("regional-term-software", re.compile(r"軟件"), None,
     "「軟件」是中國慣用詞，臺灣用「軟體」", False),
    # 「安全網關」出現在照錄的合約與產品名稱裡（interseclab 報告引用北京供應商的合同），
    # 那是原文照錄，不是用詞選擇。例外視窗跟「網絡」那條一樣是命中處前後各兩字。
    ("regional-term-gateway", re.compile(r"網關"), re.compile(r"安全"),
     "「網關」是中國慣用詞，臺灣用「閘道」（照錄合約或產品名稱時不在此限）", False),
    # 只攔「志願者」。「志願服務」是臺灣的法律用語（志願服務法），不在這條的範圍
    ("regional-term-volunteer", re.compile(r"志願者"), None,
     "「志願者」是中國慣用詞，臺灣用「志工」", False),
]

# 只掃簡體版的用詞。REGIONAL_RULES 是「正體版不要用中國慣用詞」，這一組反過來，
# 是簡體版要用簡體讀者慣用的說法。
#
# 「社群」在簡體讀者看來比較像聊天群組，指 community 時簡體慣用「社区」（开源社区、
# Tor 社区），指社交平台時用「社交」（社交媒体、社交平台、社交分享卡）。2026-10-13
# 兩站的簡體版統一改成「社区」之前，社群與社区混用，各約 3 比 1。
#
# 小標後面的 { #… } 不掃。改字時為了不讓外部連結失效，舊錨點用這個寫法留下來，
# 錨點裡的「社群」是刻意保留的。
ATTR_ANCHOR_RE = re.compile(r"\{[^}]*#[^}]*\}")
SIMPLIFIED_RULES = [
    ("simplified-term-community", re.compile(r"社群"), None,
     "簡體版指 community 用「社区」，指社交平台用「社交」（社交媒体、社交平台）"),
    # Tor Browser 的簡體介面一律寫「网桥」（设置 > 连接 > 网桥、请求网桥），讀者照著文件找按鈕，
    # 用詞要對得上。2026-10-14 兩站統一（toomore/anoni-net-ws#411）。Matrix 與 IRC 這類協定互通
    # 不是 Tor bridge，改寫成「互通」，不要寫「桥接」
    ("simplified-term-bridge", re.compile(r"桥接"), None,
     "簡體版的 Tor bridge 用「网桥」，跟 Tor Browser 簡體介面一致"),
]

# 掃過一遍全站之後刻意沒有收進來的詞，記在這裡免得有人以為是漏掉的：
#
#   數據、崩潰、優化   臺灣完全通用，「資料」「當機」「最佳化」只是另一種說法
#   信息               站上出現的都是中國公司與機構的正式名稱（積至（海南）信息技術）
#   比特               站上出現的都是「比特幣」
#   登錄               臺灣的「登錄」是登記、註冊的意思，跟 login 無關，誤判率太高
#   進程               既指 process 也指進度，站上兩種都有
#   智能               「智能合約」與「智慧合約」臺灣都通行
#   用戶               臺灣的電信與服務業講「用戶」是正常的（中華電信的用戶、用戶條款），
#                      「用戶端」更是標準譯法。只有指軟體 user 時才該寫「使用者」，
#                      機器分不出來

# 會讓 onion 建置的驗證步驟中止上傳的字串。
#
# build_docs.yml 的 Verify onion output 會 grep 產物裡有沒有 aa.anoni.net，有就整格
# 失敗。replace_sitename_anoni_onion.sh 只刪掉 overrides 裡的分析區塊，內文寫到的
# 字串它不管。2026-08-21 踩過一次：clearnet 那格上傳成功而 onion 那格中止，站上兩個
# 版本的內容一整段時間不一致，直到補完才推得上去。
#
# 而且 onion 版根本不載入分析，「你會看到這個請求」那種敘述在那個版本本來就不成立。
# 要在文章裡提到的話，用「anoni.net 底下的子網域」這種寫法。
#
# 這一條是 error：它不是文風問題，是推不上去。
DEPLOY_RULES = [
    ("onion-unsafe-host", re.compile(r"aa\.anoni\.net"),
     "內文寫出分析端點的主機名，onion 建置的驗證會中止上傳。改用「anoni.net 底下的子網域」"),
]

# 連到 anoni.net 其他網站的連結要在新分頁開啟（貢獻者百科「跨檔連結規則」）。
# 社群首頁、新聞導讀與 API 跟文件站同網域，但不是同一個網站，讀者點了之後
# 文件站的側欄與搜尋都不見了。2026-10-10 全站補齊 611 條，之後靠這條維持。
# 只掃文件站三語系的內容：README 這類說明檔在 GitHub 上看，那裡不認得
# {target="_blank"}，加了反而會照字面顯示出來。
ANONI_SITE_LINK_RE = re.compile(
    r'\[(?:[^\[\]]|\[[^\]]*\])*\]\(https://anoni\.net(?!/docs(?:[/#)]))[^)\s]*\)(\{[^}]*\})?')
SITE_DOC_RE = re.compile(r"/docs/(zh-TW|zh-CN|en)/")


def check_anoni_site_links(i: int, raw: str, clean: str):
    findings = []
    for m in ANONI_SITE_LINK_RE.finditer(raw):
        # strip_noise 把 inline code 換成空白，落在裡面的是在講寫法的例子
        if not clean[m.start()].strip():
            continue
        if m.group(1) and "target=" in m.group(1):
            continue
        findings.append((i, WARN, "anoni-link-new-tab",
                         "連到 anoni.net 其他網站（/docs/ 以外）的連結加上 {target=\"_blank\"}，"
                         "已有屬性時寫進同一組大括號", raw[m.start(): m.start() + 40]))
    return findings


# 其餘口語詞（貢獻者百科「口語字改書面語」）。比對方式與 JIANG 相同：
# 取命中處前後各 2 字的視窗去對例外清單，避開正當複合詞。繁簡兩種寫法都收。
# 全部列為 warn，因為替換詞要看語境（跑 → 執行／架設／運作／營運），不宜機器直接改。
COLLOQUIAL_RULES = [
    ("colloquial-run", re.compile(r"跑"),
     re.compile(r"(跑步|奔跑|跑道|賽跑|长跑|長跑|赛跑|跑很慢)"),
     "口語「跑」請依語境改書面語（執行、架設、運作、營運）"),
    ("colloquial-get", re.compile(r"拿到"), None,
     "「拿到」改書面語（取得）"),
    # 例外字集原本繁簡混雜且不對稱（有「曉」「捨」卻沒有「晓」「舍」），
    # 簡中的「晓得先」「舍得先」會誤報。兩套都補齊。
    ("colloquial-must", re.compile(r"(?<![值取懂覺記使獲曉捨觉记获晓舍])得(先|靠)"), None,
     "口語「得先／得靠」改書面語（需先、需仰賴）"),
    ("colloquial-hands-on", re.compile(r"動手|动手"), None,
     "「動手」改書面語（實際操作、著手、實作）"),
    ("filler-transition", re.compile(r"(換句話說|换句话说|其實(?![施質力現體效作驗例況用行政])|其实(?![施质力现体效作验例况用行政]))"), None,
     "填充轉折請刪除或改寫（貢獻者百科「去 AI 味」一節）"),
    # 「怎樣」的替換要看文法：當副詞（怎樣做）用「如何」，當修飾語（怎樣的 X）
    # 用「什麼樣的」。「長怎樣」在臺灣是固定說法，改「長如何」不成話，要整句改寫。
    ("colloquial-zenyang", re.compile(r"怎樣|怎样"), None,
     "「怎樣」改書面語：副詞用「如何」，修飾語（怎樣的 X）用「什麼樣的」，「長怎樣」整句改寫"),
    ("colloquial-word", re.compile(
        r"(踩到|找上門|找上门|省事|省力|照舊|照旧|差不多|沒空|没空|搞|弄壞|弄坏|弄錯|弄错|掛了|挂了"
        r"|吃得下|吃不下|吃下|說不過去|说不过去|灌爆|起手式|三件套)"),
     None, "口語詞請改書面語"),
    # 「個人身分參與就行」這類句尾的「就行」改「即可」。「就行動」、「就行政程序」是
    # 「就」接上另一個詞，放行
    ("colloquial-jiuxing", re.compile(r"就行(?![動动為为政程銷销走李駛驶業业人列軍军星])"), None,
     "口語「就行」改書面語（即可）"),
]

# inline 關閉指令：<!-- docs-style-lint: disable --> / enable / disable-line
LINT_DIRECTIVE = re.compile(r"<!--\s*docs-style-lint:\s*(disable|enable|disable-line)\s*-->")

# 規則文件本身會引用被禁的句型當例子，預設略過（可用 --include-rule-docs 強制掃）
# 給了 --changed-since 時只在作者動過的行上報的規則。沒有給時照舊全掃，本機想看全貌
# 仍然看得到。
#
# title-colon 放在這裡，是因為改標題會換掉小標的錨點，站內外指向那一段的連結會失效
# （check_url_contract.py 會擋下錨點被移除的 PR）。既有的冒號標題留到作者動到那一行、
# 能同時處理錨點時再改，CI 不在每個 PR 上把整份檔案的舊命中都列出來。
#
# 不放進來的規則是那些「既有內容也該修」的：破折號、分號、不是…而是、AI 開頭語，
# 掃到就是該改。
#
# 段落開頭的規則、「V 得」與長句也在這裡。全站既有的命中有數百處，一次改完不實際，先守住新寫的內容。
GRANDFATHERED = {"title-colon", "count-things", "bold-lead-sentence", "lead-count", "setup-colon", "lead-short",
                 "source-lead", "ability-de", "long-sentence"}

# 給了 --changed-since 時，作者動過的行上命中這些規則就升成 error，會擋下 PR。
# 只列提醒沒有用：#778 送審時 AI 工具看到 0 error 就當作合乎規範，段落開頭的問題
# 全部留給維護者用眼睛找。照錄他人說法這類正當情況用 disable-line 放行。
STRICT_ON_CHANGED = {"count-things", "bold-lead-sentence", "lead-count", "setup-colon", "source-lead", "ability-de"}

# 只看段落開頭的規則。UI 字串本來就是短句，不套用。
PARAGRAPH_ONLY = {"lead-count", "setup-colon", "lead-short", "source-lead"}

HUNK_RE = re.compile(r"^@@ -\d+(?:,\d+)? \+(\d+)(?:,(\d+))? @@", re.M)


def changed_lines(ref: str, path: Path):
    """回傳這個檔案相對 ref 有變更的行號集合。

    取不到 diff 時回 None，呼叫端會退回「全部都報」。寧可多報也不要安靜地
    吃掉 finding，這個函式失敗最糟的壞法是讓 linter 看起來變乾淨了。
    """
    try:
        r = subprocess.run(["git", "diff", "-U0", "--no-color", ref, "--", str(path)],
                           capture_output=True, text=True, timeout=20)
    except (OSError, subprocess.SubprocessError):
        return None
    if r.returncode != 0:
        return None
    if not r.stdout.strip():
        # 還沒 git add 的新檔案，git diff 看不到，輸出跟「沒有改動」一樣是空的。
        # 不分開的話新檔案的命中會全部被豁免，本機顯示 0 error，到 CI 才變紅。
        t = subprocess.run(["git", "ls-files", "--error-unmatch", "--", str(path)],
                           capture_output=True, text=True, timeout=20)
        if t.returncode != 0:
            try:
                return set(range(1, len(path.read_text(encoding="utf-8").splitlines()) + 1))
            except (OSError, UnicodeDecodeError):
                return None
    lines = set()
    for m in HUNK_RE.finditer(r.stdout):
        start, count = int(m.group(1)), int(m.group(2) or 1)
        lines.update(range(start, start + count))
    return lines


RULE_DOCS = {
    # anoni-net/www 的 pages/<語系>/join/writing-style.md，寫作風格規範的原始檔
    "writing-style.md",
    # 貢獻者百科，2026-12 搬到 anoni-net/www 的 pages/<語系>/join/contributor-handbook.md
    # （toomore/anoni-net-ws#544）。依檔名比對，社群首頁的 CI 掃 www 時照樣豁免
    "contributor-handbook.md",
    "docs-writing-style.md",
    "BECOME_ANONI.md",
    "BECOME_ANONI.zh-CN.md",
    # www 的 pages/<語系>/join/become-anoni.md，照錄上面兩份 BECOME_ANONI
    "become-anoni.md",
}


def split_front_matter(text: str):
    """回傳 (front_matter_lines, body_start_lineno, fm_dict)。沒有 front matter 回 ([],0,{})。"""
    lines = text.splitlines()
    if not lines or lines[0].strip() != "---":
        return [], 0, {}
    for i in range(1, len(lines)):
        if lines[i].strip() in ("---", "..."):
            fm = {}
            for ln in lines[1:i]:
                m = re.match(r"^([A-Za-z0-9_\-]+)\s*:", ln)
                if m:
                    fm[m.group(1)] = ln.split(":", 1)[1].strip()
            return lines[1:i], i + 1, fm
    return [], 0, {}


def strip_noise(line: str, state: dict) -> str:
    """把程式碼、URL、註解換成等長空白，保留行號與其餘字元位置。"""
    # 多行 fenced code
    fence = re.match(r"^\s*(```|~~~)", line)
    if state.get("in_fence"):
        if fence:
            state["in_fence"] = False
        return " " * len(line)
    if fence:
        state["in_fence"] = True
        return " " * len(line)
    # 多行 HTML 註解
    out = line
    if state.get("in_comment"):
        end = out.find("-->")
        if end == -1:
            return " " * len(out)
        out = " " * (end + 3) + out[end + 3:]
        state["in_comment"] = False

    def blank(m):
        return " " * len(m.group(0))

    # 單行 HTML 註解 / 未閉合註解
    out = re.sub(r"<!--.*?-->", blank, out)
    if "<!--" in out:
        idx = out.index("<!--")
        state["in_comment"] = True
        out = out[:idx] + " " * (len(out) - idx)
    # 小標合併之後留下的舊錨點，id 是舊標題的文字，讀者看不到
    out = re.sub(r"<span class=\"moved-anchor\"[^>]*></span>", blank, out)
    # 小標自訂的錨點，多半是改標題之後保留的舊文字，讀者一樣看不到
    out = re.sub(r"(?<=\s)\{\s*#[^{}]*\}\s*$", blank, out)
    # inline code
    out = re.sub(r"`[^`]*`", blank, out)
    # Markdown 連結的 URL 部分：[text](url) → 保留 [text]，URL 換空白
    out = re.sub(r"(\]\()([^)]*)(\))", lambda m: m.group(1) + " " * len(m.group(2)) + m.group(3), out)
    # 裸 URL
    out = re.sub(r"https?://\S+", blank, out)
    return out


def in_empty_table_cell(clean: str, pos: int) -> bool:
    """clean 行中 pos 位置的破折號，是否為「整格只有一個破折號」的表格空資料格。

    表格用 `| — |` 表示該格無資料是正當寫法，不該套用 em-dash 插入語規則。判定條件：
    位置左右最近的 `|` 之間、去空白後剛好只有一個破折號。其餘情況（插入語、與文字
    混在同一格）仍會被標記。
    """
    left = clean.rfind("|", 0, pos)
    right = clean.find("|", pos)
    if left == -1 or right == -1:
        return False
    return clean[left + 1:right].strip() == "—"


def in_link_text(clean: str, pos: int) -> bool:
    """clean 行中 pos 位置的破折號，是否落在 Markdown 連結文字 [text](url) 的 text 內。

    引用外部資料時，連結文字常是來源的原始標題，標題本身的破折號屬照錄，不該套用
    插入語規則（例：`[Developer mode — apps...](url)`）。判定條件：pos 左右最近的
    `[` `]` 之間沒有其他中括號，且 `]` 後緊接 `(`（行內連結，而非一般方括號）。
    """
    left = clean.rfind("[", 0, pos)
    right = clean.find("]", pos)
    if left == -1 or right == -1:
        return False
    if "]" in clean[left + 1:pos] or "[" in clean[pos:right]:
        return False
    return right + 1 < len(clean) and clean[right + 1] == "("


def iter_sentences(clean: str):
    """把一行切成句子單位，回傳 (該句在行內的起始位移, 句子文字)。

    strip_noise 保持長度不變，所以位移可以直接拿去索引原始行，用來取 snippet。
    """
    start = 0
    for m in ZHE_SPLIT.finditer(clean):
        yield start, clean[start:m.start()]
        start = m.end()
    yield start, clean[start:]


def check_zhe_repeat(raw: str, clean: str, rx: re.Pattern = ZHE_RE, word: str = "這"):
    """回傳該行所有指示詞密集重複的 (訊息, snippet)，一個句子單位最多報一次。

    rx 與 word 決定掃哪個字，「這」與「那」各掃一輪，彼此不累計。
    """
    out = []
    for off, sent in iter_sentences(clean):
        pos = [m.start() for m in rx.finditer(sent)]
        if len(pos) >= 3:
            reason = f"同一句出現 {len(pos)} 次"
        elif any(b - a <= ZHE_GAP for a, b in zip(pos, pos[1:])):
            reason = f"相鄰兩個相隔不到 {ZHE_GAP + 1} 個字"
        else:
            continue
        snippet = raw[off + pos[0]: off + pos[-1] + 6].strip()
        out.append((f"「{word}」密集重複（{reason}），改成它指的名詞或拆句重寫", snippet[:40]))
    return out


def is_english_doc(path: Path) -> bool:
    """en 文件套 PROSE_RULES_EN，中文那組規則不適用。

    英文的編輯標準是獨立的一套（見 https://anoni.net/en/join/writing-style/），
    破折號與分號在英文是正常標點，中文的句型與指代判準在英文不存在。CI 從 2026-08
    起同時掃 docs/en。
    """
    return "/en/" in path.as_posix()


def is_simplified_doc(path: Path) -> bool:
    """zh-CN 文件不套兩岸用詞規則（標成「簡體版也掃」的那幾條除外）。

    那組規則的判準是「臺灣用什麼」，對簡體版沒有意義。
    """
    return "/zh-CN/" in path.as_posix()


# 小工具區的 UI 字串。九支 js 各有一個 STRINGS 物件，三個語系並列：
#
#     const STRINGS = {
#       "zh-TW": { key: "值", ... },
#       zh: { ... },
#       en: { ... },
#     };
#
# 語系 key 的寫法固定（"zh-TW" 帶引號，zh 與 en 不帶），縮排也固定，所以不需要
# 真的解析 JS。巢狀物件（例如 qrread.js 的 cantOpenHint）要能穿過去，語系不變。
JS_STRINGS_START_RE = re.compile(r"^\s*const STRINGS = \{\s*$")
# 語系 key 不強制獨佔一行。`zh: {` 與 `zh: { a: "x" },` 都要認得，不然短的區塊
# 寫成一行就會整段被跳過，而那種寫法完全合法。
JS_LOCALE_KEY_RE = re.compile(r'(?:^|[{,])\s*(?:"([a-zA-Z-]+)"|([a-zA-Z-]+))\s*:\s*\{')
# key: "值"。單引號也要認：內容本身含雙引號時 JS 那邊會改用單引號包，
# threatmodel.js 的英文版就有兩條這樣寫，只認雙引號會整條漏掉。
# 值裡的跳脫字元要吃掉，不然遇到 \" 會提早結束。用 finditer，一行可能有多筆。
JS_ENTRY_RE = re.compile(
    r'(?:^|[{,])\s*(?:"[\w-]+"|[\w$]+)\s*:\s*'
    r'(?:"((?:[^"\\]|\\.)*)"|\'((?:[^\'\\]|\\.)*)\')'
)

# STRINGS 裡的語系 key 對到規則集。zh 是 zh-CN 版的 key，見各支 js 的 pickLang。
JS_LOCALES = {"zh-TW": ("zh", False), "zh": ("zh", True), "zh-CN": ("zh", True), "en": ("en", False)}


def extract_js_strings(text: str):
    """從 JS 的 STRINGS 物件抽出 (行號, 語系, 字串內容)。

    只認 STRINGS 這一個物件。JS 檔裡其他地方的字串是 CSS、選擇器、格式代號那類
    不是給人讀的東西，掃它們只會製造雜訊。
    """
    out = []
    lines = text.splitlines()
    i = 0
    while i < len(lines) and not JS_STRINGS_START_RE.match(lines[i]):
        i += 1
    if i >= len(lines):
        return out
    depth = 1  # 已經進到 STRINGS 的大括號裡
    locale = None
    locale_depth = None
    i += 1
    while i < len(lines) and depth > 0:
        raw = lines[i]
        if locale is None and depth == 1:
            for m in JS_LOCALE_KEY_RE.finditer(raw):
                name = m.group(1) or m.group(2)
                if name in JS_LOCALES:
                    locale = name
                    locale_depth = depth
                    break
        if locale is not None:
            for m in JS_ENTRY_RE.finditer(raw):
                # 空字串也照抽。過濾留給 lint_line，它本來就會對空內容直接返回，
                # 抽取這一層忠實一點，帳才對得起來。
                value = m.group(1) if m.group(1) is not None else m.group(2)
                out.append((i + 1, locale, value))
        depth += raw.count("{") - raw.count("}")
        if locale is not None and depth <= locale_depth:
            locale = None
            locale_depth = None
        i += 1
    return out


def lint_js_file(path: Path):
    """掃 JS 裡的 UI 字串。

    這些字串是讀者在小工具頁面上直接看到的按鈕、提示與錯誤訊息，跟 Markdown 正文
    同一套編輯標準，卻一直不在掃描範圍內（walk 只收 .md）。2026-08-22 把
    stripmeta.js 的「吃得下這些：」改成書面語時才發現這個死角，順手抽出來跑一次，
    648 條字串裡有 2 個 error、16 個 warn 從來沒有人看過。

    語系從 STRINGS 的 key 判斷，不是從路徑。同一個檔案裡三個語系並列，用路徑判斷
    會讓 zh-CN 的字串套到正體規則，「最兼容」這種正確用詞就會被誤報。
    """
    findings = []
    try:
        text = path.read_text(encoding="utf-8")
    except (OSError, UnicodeDecodeError) as e:
        return [(0, ERROR, "read-error", str(e), "")]

    # DEPLOY_RULES 掃整份檔案，不只 UI 字串。這幾條管的是「產物裡不可以出現的主機
    # 名」，而 js 的程式碼註解一樣會被複製進 output，onion 建置的 Verify onion output
    # 會因此中止上傳。
    #
    # 2026-08-23 就是這樣壞掉的：leaks.js 的一行註解寫出了分析端點的主機名，leaks.js
    # 被 symlink 進三個語系，產物裡剛好 3 個檔案命中，onion 那格紅燈，clearnet 已經
    # 上傳完成，站台停在半部署狀態。PR 的 lint 沒擋下來，因為當時 js 只掃 STRINGS
    # 裡的字串，看不到註解。
    for i, raw in enumerate(text.splitlines(), start=1):
        for code, rx, msg in DEPLOY_RULES:
            for m in rx.finditer(raw):
                findings.append((i, ERROR, code, msg,
                                 raw[max(0, m.start() - 6): m.start() + 6].strip()))

    for lineno, locale, value in extract_js_strings(text):
        script, simplified = JS_LOCALES[locale]
        english = script == "en"
        # 字串裡的 \n 是換行跳脫，不是內容，換成空白才不會讓規則看到怪東西
        raw = value.replace("\\n", " ")
        clean = strip_noise(raw, {})
        findings.extend(x for x in lint_line(lineno, raw, clean, english, simplified)
                        if x[2] not in PARAGRAPH_ONLY)
    return findings


def lint_line(i: int, raw: str, clean: str, english: bool, simplified: bool):
    """對一行（或一條 UI 字串）套用所有正文規則。

    抽成獨立函式是為了讓 Markdown 與 JS 裡的 UI 字串共用同一套判準。小工具區的
    按鈕、提示與錯誤訊息都是 JS 字串，那些字讀者直接看得到，卻一直沒被規範檢查過，
    見 lint_js_file。

    english 與 simplified 由呼叫端決定。Markdown 看路徑，JS 看那條字串屬於 STRINGS
    裡的哪一個語系。
    """
    findings = []
    if not clean.strip():
        return findings
    for code, sev, rx, msg in (PROSE_RULES_EN if english else PROSE_RULES):
        for m in rx.finditer(clean):
            # em-dash 放行：表格空資料格（| — |）與引用的連結標題（[原文標題](url)）
            if code == "em-dash" and (
                in_empty_table_cell(clean, m.start())
                or in_link_text(clean, m.start())
            ):
                continue
            snippet = raw[max(0, m.start() - 8): m.start() + 12].strip()
            findings.append((i, sev, code, msg, snippet))
    if english:
        if AI_OPENER_EN_RE.search(clean):
            findings.append((i, ERROR, "ai-opener",
                             "避免以 It is worth noting that / In conclusion / All in all 開頭",
                             raw.strip()[:32]))
    elif AI_OPENER_RE.search(clean):
        findings.append((i, ERROR, "ai-opener",
                         "避免以「值得注意的是/總的來說/綜上所述」開頭", raw.strip()[:24]))
    if not english:
        for m in COUNT_THINGS_RE.finditer(ATTR_ANCHOR_RE.sub("", clean)):
            findings.append((i, WARN, "count-things", COUNT_THINGS_MSG, m.group(0)))
    if has_title_colon(clean):
        findings.append((i, WARN, "title-colon",
                         "標題用名詞片語，不用「主題：說明」的冒號句構"
                         "（照錄外部來源原始標題時不在此限）", raw.strip()[:40]))
    for code, rx, word in DEMONSTRATIVE_RULES:
        for msg, snippet in check_zhe_repeat(raw, clean, rx, word):
            findings.append((i, WARN, code, msg, snippet))
    for m in JIANG_RE.finditer(clean):
        around = clean[max(0, m.start() - 1): m.start() + 2]
        if not JIANG_ALLOW.search(around):
            findings.append((i, WARN, "colloquial-jiang",
                             "口語「講」建議改書面語（提到、說明）", raw[max(0, m.start() - 6): m.start() + 6].strip()))
    # 用 raw 而不是 clean：主機名多半寫在 code span 裡，而 strip_noise 會把那些
    # 剝掉，剝完就抓不到了，可是產物裡它照樣在。
    for code, rx, msg in DEPLOY_RULES:
        for m in rx.finditer(raw):
            findings.append((i, ERROR, code, msg,
                             raw[max(0, m.start() - 6): m.start() + 6].strip()))
    def scan_terms(code, rx, allow, msg):
        for m in rx.finditer(clean):
            around = clean[max(0, m.start() - 2): m.end() + 2]
            if allow is not None and allow.search(around):
                continue
            findings.append((i, WARN, code, msg,
                             raw[max(0, m.start() - 6): m.start() + 6].strip()))

    for code, rx, allow, msg in COLLOQUIAL_RULES:
        scan_terms(code, rx, allow, msg)
    for code, rx, allow, msg, both_scripts in REGIONAL_RULES:
        if simplified and not both_scripts:
            continue
        scan_terms(code, rx, allow, msg)
    if simplified:
        no_anchor = ATTR_ANCHOR_RE.sub("", clean)
        for code, rx, allow, msg in SIMPLIFIED_RULES:
            for m in rx.finditer(no_anchor):
                # 連結文字多半照錄外部來源的原始標題（例如正體中文的說明頁），不改
                if in_link_text(no_anchor, m.start()):
                    continue
                findings.append((i, WARN, code, msg,
                                 no_anchor[max(0, m.start() - 6): m.start() + 6].strip()))

    return findings


def lint_file(path: Path):
    findings = []
    try:
        text = path.read_text(encoding="utf-8")
    except (OSError, UnicodeDecodeError) as e:
        findings.append((0, ERROR, "read-error", str(e), ""))
        return findings

    fm_lines, body_start, fm = split_front_matter(text)

    english = is_english_doc(path)
    simplified = is_simplified_doc(path)
    site_doc = SITE_DOC_RE.search(path.as_posix()) is not None
    state = {}
    in_fm = bool(fm_lines)
    fm_end_line = body_start  # 1-based 行號：front matter 結尾的 --- 行
    disabled = False
    for i, raw in enumerate(text.splitlines(), start=1):
        # 略過 front matter 區塊（含起訖 ---）的內文規則
        if in_fm and i <= fm_end_line:
            # 標題與摘要會出現在頁首、搜尋結果與分享卡，報數同樣要擋
            if not english and FM_TEXT_RE.match(raw):
                for m in COUNT_THINGS_RE.finditer(raw):
                    findings.append((i, WARN, "count-things", COUNT_THINGS_MSG, m.group(0)))
            continue
        d = LINT_DIRECTIVE.search(raw)
        if d:
            kind = d.group(1)
            if kind == "disable":
                disabled = True
                continue
            if kind == "enable":
                disabled = False
                continue
            if kind == "disable-line":
                continue
        if disabled:
            continue
        clean = strip_noise(raw, state)
        findings.extend(lint_line(i, raw, clean, english, simplified))
        if site_doc:
            findings.extend(check_anoni_site_links(i, raw, clean))
    return findings


def _safe_read(path: Path) -> str:
    try:
        return path.read_text(encoding="utf-8")
    except (OSError, UnicodeDecodeError):
        return ""


def iter_md(paths):
    for p in paths:
        p = Path(p)
        if p.is_dir():
            yield from sorted(p.rglob("*.md"))
            # 只收有 STRINGS 的那幾支。sw.js 與 vendor 底下的第三方程式沒有 UI 字串。
            yield from sorted(q for q in p.rglob("*.js") if "STRINGS = {" in _safe_read(q))
        elif p.suffix in (".md", ".js"):
            yield p


def main(argv=None):
    ap = argparse.ArgumentParser(description="anoni.net/docs 編輯標準掃描器（Tier 1）")
    ap.add_argument("paths", nargs="+", help="要掃描的 .md／.js 檔或目錄")
    ap.add_argument("--no-warn", action="store_true", help="只顯示 error")
    ap.add_argument("--include-rule-docs", action="store_true",
                    help="連規則文件本身（貢獻者百科等）一起掃")
    ap.add_argument("--changed-since", metavar="REF",
                    help="只在相對 REF 有變更的行上報 GRANDFATHERED 的規則，其中 STRICT_ON_CHANGED 升為 error。"
                         "貢獻者百科寫著既有文章不必回頭改寫，這個選項讓 CI 的 annotation "
                         "只指向作者真的動過的東西")
    ap.add_argument("--format", choices=["text", "json", "github"], default="text",
                    help="github: 輸出 GitHub Actions annotation（::error/::warning）")
    args = ap.parse_args(argv)

    results = {}
    n_err = n_warn = n_files = n_skipped = n_grandfathered = 0
    for f in iter_md(args.paths):
        if not args.include_rule_docs and f.name in RULE_DOCS:
            n_skipped += 1
            continue
        n_files += 1
        items = lint_js_file(f) if f.suffix == ".js" else lint_file(f)
        if args.changed_since and any(x[2] in GRANDFATHERED for x in items):
            touched = changed_lines(args.changed_since, f)
            if touched is not None:
                kept = []
                for it in items:
                    if it[2] in GRANDFATHERED and it[0] not in touched:
                        n_grandfathered += 1
                        continue
                    if it[2] in STRICT_ON_CHANGED:
                        it = (it[0], ERROR, *it[2:])
                    kept.append(it)
                items = kept
        if args.no_warn:
            items = [x for x in items if x[1] == ERROR]
        if not items:
            continue
        results[str(f)] = items
        for _, sev, *_ in items:
            if sev == ERROR:
                n_err += 1
            else:
                n_warn += 1

    if args.format == "json":
        out = {fp: [dict(line=l, severity=s, rule=c, message=m, snippet=sn)
                    for (l, s, c, m, sn) in items]
               for fp, items in results.items()}
        print(json.dumps({"files": out, "errors": n_err, "warnings": n_warn},
                         ensure_ascii=False, indent=2))
    elif args.format == "github":
        # GitHub Actions workflow command，問題會 inline 標在 PR 變更行上
        for fp, items in results.items():
            for (l, sev, code, msg, sn) in sorted(items):
                cmd = "error" if sev == ERROR else "warning"
                text = f"[{code}] {msg}" + (f"  | {sn}" if sn else "")
                text = text.replace("%", "%25").replace("\r", "%0D").replace("\n", "%0A")
                print(f"::{cmd} file={fp},line={l}::{text}")
        gf = f", {n_grandfathered} grandfathered" if n_grandfathered else ""
        print(f"docs-style-lint: {n_err} error, {n_warn} warn, {n_files} files{gf}",
              file=sys.stderr)
    else:
        for fp, items in results.items():
            print(f"\n{fp}")
            for (l, sev, code, msg, sn) in sorted(items):
                tag = "ERROR" if sev == ERROR else "warn "
                extra = f"  | {sn}" if sn else ""
                print(f"  {l:>4}: {tag} [{code}] {msg}{extra}")
        skip_note = f"，略過規則文件 {n_skipped} 個" if n_skipped else ""
        gf_note = f"，既有內容豁免 {n_grandfathered} 件" if n_grandfathered else ""
        print(f"\n總計：{n_err} error、{n_warn} warn，掃描 {n_files} 個檔案{skip_note}{gf_note}")

    return 1 if n_err else 0


if __name__ == "__main__":
    sys.exit(main())

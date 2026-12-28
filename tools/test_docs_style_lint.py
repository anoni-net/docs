#!/usr/bin/env python3
"""docs_style_lint.py 的回歸測試。

這支 linter 是全站寫作規範的守門員，但先前沒有任何測試。實際踩過兩個 bug：

1. `JIANG_RE` 只比對正體「講」，簡體「讲」完全不受檢查，zh-CN 等於沒有這條規則。
2. `colloquial-must` 的 lookbehind 例外字集繁簡不對稱（有「曉」「捨」沒有「晓」「舍」），
   簡中的「晓得先」會誤報。

兩個都是「規則寫了但覆蓋不全」，靠人工抽樣看不出來，只有逐條列出期望行為才會現形。
新增或修改規則時，請一併在這裡補上「應攔」與「不應攔」兩組案例。

執行：

    python3 tools/test_docs_style_lint.py

沒有外部依賴，不需要 pytest。
"""

from __future__ import annotations

import pathlib
import re
import os
import subprocess
import sys
import tempfile

LINT = pathlib.Path(__file__).with_name("docs_style_lint.py")

# (本文, 應該被攔下來嗎, 說明)
CASES: list[tuple[str, bool, str]] = [
    ('<span class="moved-anchor" id="一要談好的六件事"></span>見面的時段寫在紙上', False, "舊錨點的 id 不是內文"),
    ('<span class="moved-anchor" id="見面的時段"></span>要談好六件事', True, "舊錨點後面的內文照樣檢查"),
    ("## 學校可以看到的資料 { #學校看得到的資料 }", False, "小標自訂的錨點不是內文"),
    ("## 學校看得到的資料 { #school }", True, "有自訂錨點的小標，文字照樣檢查"),
    # --- bold-lead-sentence 在清單項目裡（warn）---
    ("- **這是一個完整的句子。** 後面接說明。", True, "中文清單項目裡的粗體整句"),
    ("1. **這是一個完整的句子。** 後面接說明。", True, "中文編號清單裡的粗體整句"),
    ("- **資料來源**：這種標籤形式是允許的。", False, "中文粗體標籤加冒號"),
    ("- **不要即時上傳**。離開現場再處理。", True, "句號放在粗體外面，同樣是粗體整句"),
    ("**對照日**用同樣的參數，結果可以比較。", False, "粗體詞當句子成分"),
    # --- 段落開頭先下結論再解釋（warn，動過的行升 error）---
    ("有兩件事決定了準備的方向。全碟加密可以防止別人讀取。", True, "報數句開頭"),
    ("选字有两个刻意的限制。第一，外来语一律收英文词。", True, "報數句開頭（簡體用字）"),
    ("- 跟每個人談好六件事，再各自抄一份。", True, "報數出現在句中與條列"),
    ("## 約定的六件事", True, "報數出現在標題"),
    ("### 約定的內容 { #一要談好的六件事 }", False, "舊錨點裡的報數不算"),
    ("加密與匿名是兩件事，要分開考慮。", False, "表示兩者不同，不是報數"),
    ("有三類東西容易被誤當成備援：", True, "報數句以冒號結尾"),
    ("點「繼續」之後有兩個選項：", False, "說明畫面上的選項"),
    ("Tor 的節點分兩類：公開的中繼點與隱藏的橋接點。", False, "分類的說明"),
    ("以下三步要照順序做，因為同步還開著就刪除會波及雲端。", False, "報數但沒有先收句"),
    ("Passkey 之外，不是所有兩步驟驗證都有用。簡訊驗證碼會被轉送到正牌網站，硬體金鑰不會。", False, "所有兩步驟不是報數"),
    ("要反覆問的是：這份資料被別人取得之後會傷害到誰。", True, "評語加冒號展開"),
    ("清掉的是：", False, "冒號後面接清單"),
    ("受影響的通常是一群人。你的手機裡有同伴的對話。", True, "短判斷句開頭"),
    ("- 先關機。回到住處再處理。", False, "清單項目不算段落開頭"),
    ("2026 年 9 月 Anthropic 的濫用偵測報告記錄了一批帳號，其中一項與活動有關。", True, "日期與報告開頭"),
    ("2026 年 9 月起出入境查驗可以要求提供電子數據，所以出發前先整理。", False, "日期開頭但不是出處"),
    ("電信業者看得出是同一支手機，所以換卡沒有作用。", True, "V 得加結果"),
    ("這一段解釋得清楚，讀者也回答得很準。", False, "V 得加程度補語"),
    ("先備份，再暫停同步，接著刪除照片，清空垃圾桶，換密碼，最後關機。", True, "五個逗號的長句"),
    # --- em-dash（error）---
    ("這是一段話——插入語——後面接著。", True, "em-dash 雙破折號"),
    ("這是一段話：後面接著。", False, "冒號取代破折號"),
    # --- halfwidth-comma（warn）---
    ("在台灣架設 Tor WebTunnel 橋接,把流量偽裝成 HTTPS。", True, "中文句子裡的半形逗號"),
    ("支援 Linux, macOS 與 Windows。", False, "英文詞之間的半形逗號"),
    ("數量是 1,024 個。", False, "數字的千分位"),

    # --- 不是…而是…（error）---
    ("重點不是速度，而是正確。", True, "不是…而是…"),
    ("重點在於正確。", False, "正向直述"),

    # --- 不是…，是…（error）。同一個句型省掉「而」，靠逗號銜接。
    # 上面那條只認字面的「而是」，這個變體先前整個漏掉，全站累積了 16 處。---
    ("重點不是速度，是正確。", True, "不是…，是…（省略「而」）"),
    ("那不是匿名問題，是隱私被侵犯。", True, "句首帶指示代名詞的變體"),
    ("因為它們不是「設定」，是平台給網站的能力。", True, "被否定的部分帶引號"),
    ("重點不是速度，就是正確。", True, "「就是」也算同一個句型"),
    ("被侵犯的是隱私，跟匿名無關。", False, "改成正向直述不該被攔"),
    ("- 這不是問題。是刻意的設計。", False, "句號隔開的兩句不是同一個句型"),
    ("- 這裡不是重點。真正要看的在下一節，是那張對照表。", False,
     "句號後面另起一句才出現逗號加「是」，比對範圍不該跨過句號"),

    # --- 分號 ---
    ("這個工具吃得下哪些格式。", True, "口語「吃得下」"),
    ("我們自己卻收精確值，說不過去。", True, "口語「說不過去」"),
    ("我们自己却收精确值，说不过去。", True, "簡體的「说不过去」一樣要攔"),
    ("量了只會把平均值灌爆。", True, "誇飾「灌爆」"),
    ("我們自己卻收精確值，前後並不一致。", False, "改成書面語就不該攔"),
    ("排在最前面的四條就吃下八成。", True, "口語「吃下」"),
    ("這個工具支援哪些格式。", False, "改成書面語不該被攔"),

    ("先做這件事；再做那件事。", True, "全形分號斷句"),
    ("- 先做這件事。再做那件事。", False, "改用句號"),

    # --- 全形斜線 ---
    ("讀寫／執行權限", True, "全形斜線"),
    ("讀寫、執行權限", False, "頓號並列"),

    # --- 連續引號之間要有頓號 ---
    ("角色分為「決策者」「被諮詢者」。", True, "連續引號未加頓號"),
    ("角色分為「決策者」、「被諮詢者」。", False, "引號間有頓號"),

    # --- 句首 AI 套語 ---
    ("值得注意的是，這個設計有取捨。", True, "AI 開場語"),
    ("這個設計有取捨。", False, "直接進入重點"),

    # --- 口語「講」：繁簡都要攔，正當複合詞都要放 ---
    ("他在會上講了這件事。", True, "口語 講（正體）"),
    ("他在会上讲了这件事。", True, "口語 讲（簡體，先前完全漏掉）"),
    ("這場演講很精彩。", False, "演講"),
    ("这场演讲很精彩。", False, "演讲"),
    ("主講人是誰。", False, "主講"),
    ("主讲人是谁。", False, "主讲"),
    ("他講座辦得很好。", False, "講座"),
    ("他讲座办得很好。", False, "讲座"),
    ("與某人合講一場議程。", False, "合講（共同演講）"),
    ("与某人合讲一场议程。", False, "合讲"),

    # --- 得先／得靠：例外字集必須繁簡對稱 ---
    ("你得先安裝套件。", True, "得先"),
    ("這件事得靠社群。", True, "得靠"),
    ("社群成員一起維護文件站。", False, "正體版用「社群」，簡體專用的規則不該掃到"),
    ("我不曉得先做哪個。", False, "曉得先（正體）"),
    ("我不晓得先做哪个。", False, "晓得先（簡體，先前誤報）"),
    ("我記得先前提過。", False, "記得先前"),

    # --- 其餘口語詞（繁簡並收）---
    ("我們動手改設定。", True, "動手（正體）"),
    ("我们动手改设定。", True, "动手（簡體）"),
    ("這個工具跑起來很快。", True, "跑（執行軟體）"),
    ("他每天跑步。", False, "跑步"),
    ("我拿到了金鑰。", True, "拿到"),
    ("你想知道它長怎樣。", True, "怎樣"),
    ("你想知道它长怎样。", True, "怎样（簡體）"),
    ("換句話說，結論相同。", True, "填充轉折"),
    ("换句话说，结论相同。", True, "填充轉折（簡體）"),
    ("其實作方式如下。", False, "其+實作，不該被「其實」吃掉"),
    ("這樣比較省事。", True, "省事"),
    ("設定被弄壞了。", True, "弄壞"),
    ("设定被弄坏了。", True, "弄坏（簡體）"),
    ("最低門檻的起手式。", True, "起手式"),
    ("抗審查三件套。", True, "三件套"),
    ("以個人身分參與就行。", True, "就行（句尾）"),
    ("以个人身份参与就行。", True, "就行（簡體）"),
    ("多久沒消息就行動。", False, "就+行動，不是口語的「就行」"),
    ("依法就行政程序提出異議。", False, "就+行政"),

    # --- 「這」密集重複：只攔同句內堆疊，隔得夠遠或跨句都要放行 ---
    ("這件事說明有人在賣這個概念，不等於這套技術可用。", True, "同句 3 次（正體）"),
    ("这件事说明有人在卖这个概念，不等于这套技术可用。", True, "同句 3 次（簡體）"),
    ("這篇文章把這個問題拆成具體設定。", True, "相鄰兩個相隔 5 個字"),
    ("这标志着这个国家进入新阶段。", True, "相鄰兩個相隔 4 個字（簡體）"),
    ("這份報告整理了近三年的觀測資料，接下來說明這些數字怎麼讀。", False, "兩個相隔夠遠"),
    ("- 這是第一句話。這是第二句話。", False, "分屬兩句，不累計"),
    ("| 這個欄位 | 這個說明 |", False, "表格不同格，不累計"),

    # --- 「那」密集重複：與「這」同標準，兩個字分別計數 ---
    ("那份文件寫了那個結論，那套流程也一樣。", True, "那 同句 3 次"),
    ("那篇更新裡那段說明很關鍵。", True, "那 相鄰兩個相隔 5 個字"),
    ("那份報告整理了近三年的觀測資料，接下來說明那些數字怎麼讀。", False, "那 兩個相隔夠遠"),
    ("這份文件提到那個結論。", False, "這與那分別計數，各 1 次"),
    # --- 段落開頭的粗體整句：只攔「自成一句、以句號收尾」的形式 ---
    ("**位置。** OONI 記錄國家與 ASN，不記錄縣市。", True, "粗體整句開頭"),
    ("**第五步，排除誤判。** 兩個當天遇到的例子。", True, "粗體整句開頭（句中帶逗號）"),
    ("**對照日**用同樣的參數，日期換成 8 月 12 日。", False, "粗體詞當句子成分，不帶句號"),
    ("**資料來源**：OONI measurements API。", False, "粗體詞當清單標籤，不帶句號"),
    ("### 位置", False, "改正後的小標題"),
    ("- 量測結果顯示**下載掉到百分之一。**後續段落說明成因。", False, "粗體不在行首"),
    ("- **想開始寫作或翻譯**：申請 Matrix 帳號。", False, "清單項目的粗體標籤"),

    # --- 抑制指示 ---
    ("這是一段話——插入語。 <!-- docs-style-lint: disable-line -->", False, "disable-line 抑制"),
    # onion 建置的驗證會 grep 產物裡的分析端點主機名，出現就中止上傳
    ("你會看到這一頁連了 `aa.anoni.net` 那個端點。", True, "內文寫出分析端點主機名"),
    ("你會看到這一頁連了一個 anoni.net 底下的子網域。", False, "改成描述性的寫法"),

    # 兩岸用詞：error correction 的等級
    ("把糾錯等級調到最高。", True, "「糾錯」是中國慣用詞"),
    ("把容錯度調到最高。", False, "臺灣用「容錯度」"),

    # 兩岸用詞：掃過全站之後只收真的踩到的那幾個
    ("這個網絡很慢。", True, "「網絡」是中國慣用詞"),
    ("這個網路很慢。", False, "臺灣用「網路」"),
    ("代價在《網絡安全法》要求電信實名。", False, "法律正式名稱照錄"),
    ("新加坡防止網絡謠言法案（POFMA）。", False, "法案正式譯名照錄"),
    ("連到那台服務器。", True, "「服務器」是中國慣用詞"),
    ("連到那台伺服器。", False, "臺灣用「伺服器」"),
    ("開放的端口之一。", True, "「端口」是中國慣用詞"),
    ("開放的連接埠之一。", False, "臺灣用「連接埠」"),
    ("跟舊版兼容。", True, "「兼容」是中國慣用詞"),
    ("跟舊版相容。", False, "臺灣用「相容」"),
    ("走本地緩存。", True, "「緩存」是中國慣用詞"),
    ("走本地快取。", False, "臺灣用「快取」"),
    ("改裝現有硬件設施。", True, "「硬件」是中國慣用詞"),
    ("改裝現有硬體設施。", False, "臺灣用「硬體」"),
    ("透過公開網關讀取。", True, "「網關」是中國慣用詞"),
    ("透過公開閘道讀取。", False, "臺灣用「閘道」"),
    ("涉及「安全網關」產品的採購。", False, "照錄合約裡的產品名稱"),
    ("由各地志願者維運。", True, "「志願者」是中國慣用詞"),
    ("由各地志工維運。", False, "臺灣用「志工」"),
    ("依志願服務法登記。", False, "「志願服務」是臺灣的法律用語"),
    # 這幾個臺灣也用，刻意沒收進規則
    ("中華電信的用戶。", False, "電信講「用戶」是臺灣正常用語"),
    ("把學校名稱登錄到官網。", False, "臺灣的「登錄」是登記的意思"),
    ("解讀觀測數據。", False, "「數據」臺灣通用"),

]

BLOCK_CASE = (
    "<!-- docs-style-lint: disable -->\n"
    "這是一段話——插入語。\n"
    "重點不是速度，而是正確。\n"
    "<!-- docs-style-lint: enable -->\n",
    False,
    "disable/enable 區塊抑制",
)

SUMMARY = re.compile(r"總計：(\d+) error、(\d+) warn")


def run_lint(body: str, tmpdir: pathlib.Path, english: bool = False) -> int:
    """回傳 error + warn 的總數。

    english=True 時把檔案寫進含 /en/ 的路徑，linter 會據此改套 PROSE_RULES_EN。
    判斷邏輯在 docs_style_lint.is_english_doc。
    """
    d = tmpdir / "en" if english else tmpdir
    d.mkdir(exist_ok=True)
    f = d / "case.md"
    f.write_text(f"---\ntitle: t\n---\n\n# t\n\n{body}\n", encoding="utf-8")
    out = subprocess.run(
        [sys.executable, str(LINT), str(f)], capture_output=True, text=True
    ).stdout
    m = SUMMARY.search(out)
    if not m:
        raise AssertionError(f"無法解析 linter 輸出：\n{out}")
    return int(m.group(1)) + int(m.group(2))


def run_lint_cn(body: str, tmpdir: pathlib.Path) -> int:
    """把檔案寫進含 /zh-CN/ 的路徑，兩岸用詞規則會據此放行。

    判斷邏輯在 docs_style_lint.is_simplified_doc。
    """
    d = tmpdir / "zh-CN"
    d.mkdir(exist_ok=True)
    f = d / "case.md"
    f.write_text(f"---\ntitle: t\n---\n\n# t\n\n{body}\n", encoding="utf-8")
    out = subprocess.run(
        [sys.executable, str(LINT), str(f)], capture_output=True, text=True
    ).stdout
    m = SUMMARY.search(out)
    if not m:
        raise AssertionError(f"無法解析 linter 輸出：\n{out}")
    return int(m.group(1)) + int(m.group(2))


# zh-CN 的案例。兩岸用詞那組規則的判準是「臺灣用什麼」，對簡體版沒有意義，
# 所以預設不套。例外是兩岸都不慣用的詞（目前只有「站台」）。
#
# 這幾條原本靠 regex 多半用正體專有字形碰巧擋住，簡繁同形的「硬件」「端口」
# 「兼容」漏掉了，zh-CN 全站因此吃到 137 個誤報。
# (本文, 應該被攔下來嗎, 說明)
CN_CASES: list[tuple[str, bool, str]] = [
    ("这台设备的硬件规格。", False, "簡繁同形的「硬件」不該對 zh-CN 誤報"),
    ("把端口设定改掉。", False, "簡繁同形的「端口」不該對 zh-CN 誤報"),
    ("这个格式跟旧版兼容。", False, "簡繁同形的「兼容」不該對 zh-CN 誤報"),
    ("这个站台的说明。", True, "「站台」兩岸都不慣用，簡體版照樣要攔"),
    ("拿到之后就可以用。", True, "口語詞規則兩版都適用，不受這次改動影響"),
    ("那不是我们没查清楚，是那些值本来就是平台的一部分。", True, "不是…，是…在 zh-CN 一樣要攔"),
    ("因为它们是平台给网站的能力，使用者无法单独停用。", False, "zh-CN 的正向直述不該被攔"),
    ("社群成员一起维护这份文档。", True, "簡體版指 community 用「社区」"),
    ("把社群媒体切换成仅限好友。", True, "簡體版指社交平台用「社交」"),
    ("社区成员一起维护这份文档。", False, "「社区」是簡體版的正確用詞"),
    ("## 技术社区的评价 { #技术社群的评价 }", False, "保留的舊錨點不算"),
    ("架设一个 WebTunnel 桥接。", True, "簡體版的 Tor bridge 用「网桥」"),
    ("架设一个 WebTunnel 网桥。", False, "「网桥」跟 Tor Browser 簡體介面一致"),
    ("## WebTunnel 网桥 { #WebTunnel-桥接 }", False, "保留的舊錨點不算"),
    ("把橋接流量偽裝成 HTTPS。", False, "正體字的「橋接」不在簡體規則裡"),
    ("[社群的基本設計說明](https://help.line.me/){target=\"_blank\"} - LINE 支持中心。",
     False, "連結文字照錄外部來源的原始標題，不套簡體用詞"),
]


# docs/en 的案例。跑在含 /en/ 的路徑上，套 PROSE_RULES_EN。
# (本文, 應該被攔下來嗎, 說明)
EN_CASES: list[tuple[str, bool, str]] = [
    # --- bold-lead-sentence 在清單項目裡（warn）---
    # regex 原本只錨在行首，「- 」會把整條規則擋掉，而並列項目正是最常寫成粗體
    # 整句的地方。全站掃出來 386 處，其中 344 處在清單裡。
    ("- **This is a complete sentence.** Then the explanation follows.", True,
     "清單項目裡的粗體整句"),
    ("1. **This is a complete sentence.** Then more text.", True,
     "編號清單裡的粗體整句"),
    ("- **Data source**: the label form is what the handbook allows.", False,
     "粗體標籤加冒號是允許的"),
    ("- The **control day** uses the same parameters.", False,
     "句子中間的粗體不算"),
    # --- bold-lead-sentence 英文版（warn）---
    ("**Even if we wanted to read it, we could not.** The server only holds ciphertext.",
     True, "en 粗體整句開頭"),
    ("**Data source**: the OONI public dataset.", False, "en 清單標籤不帶句點"),
    ("The **control day** uses the same parameters.", False, "en 粗體詞當句子成分"),

    # --- ai-opener 英文版（error）---
    ("It is worth noting that the exit relay sees the destination.",
     True, "en AI 套語開頭"),
    ("The exit relay sees the destination.", False, "en 直述開頭"),

    # --- em-dash 在英文是正常標點，不應攔 ---
    ("The relay — the middle one — sees neither end.", False, "en 破折號屬正常排版"),

    # --- 中文專屬規則不應套到 en ---
    ("The tools are listed here; the comparison follows.", False, "en 半形分號正常"),
]

# title-colon 檢查的是標題行，不是內文，所以獨立成一組，直接把整份文件餵進去。
# (整份文件, 應該被攔下來嗎, 說明)
HEADING_CASES: list[tuple[str, bool, str]] = [
    ("## What it protects: the core design\n\nText.", True, "冒號句構標題"),
    ("## 標題：說明\n\n內文。", True, "全形冒號句構標題"),
    ("## What GrapheneOS protects\n\nText.", False, "完整陳述句標題"),
    ("## :material-lock-outline: What it protects\n\nText.",
     False, "Material 圖示的冒號不算句構"),
    ("### Workshop 1: Circumventing censorship\n\nText.",
     False, "編號式標題是列舉序號"),
    ("### Option A: Nginx and Onionoo\n\nText.",
     False, "單一大寫字母的選項序號也算編號式標題"),
    ("### Optional: turn on the bridge\n\nText.",
     True, "Optional 不是序號，仍是冒號句構"),
    ("## Note:\n\nText.", False, "行尾冒號沒有說明部分"),
]

# title-colon 在 2026-12 起也掃 zh。
# (整份文件, 應該被攔下來嗎, 說明)
ZH_HEADING_CASES: list[tuple[str, bool, str]] = [
    ("## 一對一通訊：Diffie-Hellman 金鑰交換\n\n內文。", True, "zh 的冒號句構標題"),
    ("## 一對一通訊的 Diffie-Hellman 金鑰交換\n\n內文。", False, "zh 的名詞片語標題"),
    ("### 第 3 天：實作\n\n內文。", False, "zh 的編號式標題"),
    ("### Day 1：2026/08/08（六）\n\n內文。", False, "議程的日期序號"),
]


# anoni-link-new-tab 只掃文件站三語系的內容，案例要寫進 docs/<語系>/ 底下才會生效。
# (本文, 應該被攔下來嗎, 說明)
LINK_CASES: list[tuple[str, bool, str]] = [
    ("詳見[社群工具頁](https://anoni.net/services/)。", True, "連到社群首頁沒有開新分頁"),
    ("詳見[社群工具頁](https://anoni.net/services/){target=\"_blank\"}。", False, "有 target"),
    ("[報名](https://anoni.net/events/gg2026/){ .md-button }", True, "有其他屬性但沒有 target"),
    ("[報名](https://anoni.net/events/gg2026/){ .md-button target=\"_blank\" }", False, "target 跟其他屬性寫在一起"),
    ("[新聞導讀](https://anoni.net/news/)", True, "新聞導讀也是其他網站"),
    ("[首頁](https://anoni.net/)", True, "首頁本身"),
    ("[文件站](https://anoni.net/docs/)與[這篇](https://anoni.net/docs/tools/what-is-tor/)", False, "/docs/ 是文件站自己"),
    ("寫成 `[社群工具頁](https://anoni.net/services/)` 這種形式。", False, "inline code 裡的寫法示範"),
    ("[Freedom on the Net](https://freedomhouse.org/)", False, "這條只管 anoni.net，其他外部連結不在範圍"),
]


def run_lint_site(body: str, tmpdir: pathlib.Path) -> int:
    """寫進 docs/zh-TW/ 底下，讓只對文件站內容生效的規則跑得到。"""
    d = tmpdir / "site" / "docs" / "zh-TW"
    d.mkdir(parents=True, exist_ok=True)
    f = d / "case.md"
    f.write_text(f"---\ntitle: t\n---\n\n# t\n\n{body}\n", encoding="utf-8")
    out = subprocess.run(
        [sys.executable, str(LINT), str(f)], capture_output=True, text=True
    ).stdout
    m = SUMMARY.search(out)
    if not m:
        raise AssertionError(f"無法解析 linter 輸出：\n{out}")
    return int(m.group(1)) + int(m.group(2))


def run_lint_raw(doc: str, tmpdir: pathlib.Path, english: bool = False) -> int:
    """跟 run_lint 一樣，但不自動補標題，整份內容照原樣寫入。"""
    d = tmpdir / "raw" / ("en" if english else "zh")
    d.mkdir(parents=True, exist_ok=True)
    f = d / "case.md"
    f.write_text(f"---\ntitle: t\n---\n\n{doc}\n", encoding="utf-8")
    out = subprocess.run(
        [sys.executable, str(LINT), str(f)], capture_output=True, text=True
    ).stdout
    m = SUMMARY.search(out)
    if not m:
        raise AssertionError(f"無法解析 linter 輸出：\n{out}")
    return int(m.group(1)) + int(m.group(2))



def run_lint_js(body: str, tmpdir: pathlib.Path) -> int:
    """掃一段 JS 原始碼，回傳 error + warn 的總數。

    語系從 STRINGS 的 key 判斷，不是從路徑，所以這裡不需要像 run_lint_cn 那樣安排
    目錄。判斷邏輯在 docs_style_lint.extract_js_strings。
    """
    d = tmpdir / "js"
    d.mkdir(exist_ok=True)
    f = d / "case.js"
    f.write_text(body, encoding="utf-8")
    out = subprocess.run(
        [sys.executable, str(LINT), str(f)], capture_output=True, text=True
    ).stdout
    m = SUMMARY.search(out)
    return int(m.group(1)) + int(m.group(2)) if m else 0


def _js(zh_tw: str = "", zh: str = "", en: str = "", extra: str = "") -> str:
    """包成一支有 STRINGS 的 js，三個語系各放一條字串。"""
    return (
        "(function () {\n"
        "  const STRINGS = {\n"
        f'    "zh-TW": {{ a: "{zh_tw or "支援的格式："}" }},\n'
        f'    zh: {{ a: "{zh or "支持的格式："}" }},\n'
        f'    en: {{ a: "{en or "Handles:"}" }},\n'
        "  };\n"
        f"{extra}"
        "})();\n"
    )


# JS 裡的 UI 字串。小工具區的按鈕、提示與錯誤訊息都寫在 js 的 STRINGS 物件裡，
# 讀者直接看得到，但 walk 原本只收 .md，那些字從來沒被規範檢查過。2026-08-22 把
# stripmeta.js 的「吃得下這些：」改成書面語時才發現這個死角。
#
# 語系要從 STRINGS 的 key 判斷而不是路徑：三個語系並列在同一個檔案裡，用路徑判斷
# 會讓 zh-CN 的字串套到正體規則，「最兼容」這種正確用詞就會被誤報。
# (JS 原始碼, 應該被攔下來嗎, 說明)
JS_CASES: list[tuple[str, bool, str]] = [
    (_js(), False, "三個語系都合規的字串不該被攔"),
    (_js(zh_tw="這個工具吃得下哪些格式。"), True, "zh-TW 區塊的口語詞要攔"),
    (_js(zh="这个工具吃得下哪些格式。"), True, "zh 區塊的口語詞一樣要攔"),
    # zh 區塊套簡體規則，「兼容」是正確用詞
    (_js(zh="选「最兼容」，之后拍的就是 JPEG。"), False, "zh 的「兼容」不該被當成中國用詞誤報"),
    # 同一個詞寫在 zh-TW 區塊就該攔
    (_js(zh_tw="選「最兼容」，之後拍的就是 JPEG。"), True, "zh-TW 的「兼容」要攔"),
    # 破折號在英文是正常標點
    (_js(en="This is a sentence\u2014with an em dash."), False, "en 區塊不套中文的破折號規則"),
    (_js(zh_tw="這是一段話——插入語——後面接著。"), True, "zh-TW 區塊的破折號要攔"),
    # STRINGS 以外的字串不掃，那些是 CSS、選擇器、格式代號
    (_js(extra='  const CSS = ".x { color: red }";\n'
               '  const OTHER = "這個字串不在 STRINGS 裡，吃得下。";\n'),
     False, "STRINGS 以外的字串不掃"),
    # 巢狀物件（例如 qrread.js 的 cantOpenHint）要能穿過去，語系不變
    ("(function () {\n"
     "  const STRINGS = {\n"
     '    "zh-TW": { hint: { heic: "這個格式吃得下嗎。" } },\n'
     "    zh: { hint: { heic: \"这个格式支持吗。\" } },\n"
     "    en: { hint: { heic: \"Supported.\" } },\n"
     "  };\n"
     "})();\n", True, "巢狀物件裡的字串照樣掃"),
    ("const x = \"這個檔案沒有 STRINGS，吃得下。\";\n", False, "沒有 STRINGS 的 js 不掃"),
    # 產物裡不可以出現的主機名，寫在註解裡照樣會被複製進 output。2026-08-23 的 onion
    # 建置就是這樣紅燈的：leaks.js 一行註解寫出分析端點的主機名，symlink 進三個語系，
    # 產物裡 3 個檔案命中，Verify onion output 中止上傳，而 clearnet 已經傳完，站台停在
    # 半部署狀態。當時 js 只掃 STRINGS 裡的字串，看不到註解。
    (_js(extra='  // 分析走 aa.anoni.net，這行註解會被複製進產物\n'),
     True, "js 註解裡的分析主機名要攔"),
    (_js(extra='  const URL = "https://aa.anoni.net/script.js";\n'),
     True, "STRINGS 以外的字串裡出現主機名也要攔"),
    (_js(extra='  // 分析走 anoni.net 底下的子網域\n'),
     False, "改用子網域的說法不該被攔"),
    # 內容含雙引號時 JS 那邊會改用單引號包。threatmodel.js 的英文版就有兩條這樣寫，
    # 只認雙引號會整條漏掉，而漏掉的字串照樣顯示在畫面上。
    ("(function () {\n"
     "  const STRINGS = {\n"
     "    \"zh-TW\": { a: '按下「產生摘要」，這個工具吃得下。' },\n"
     "    zh: { a: \"支持的格式：\" },\n"
     "    en: { a: \"Handles:\" },\n"
     "  };\n"
     "})();\n", True, "單引號包的字串也要掃"),
    # 跨行的巢狀物件。qrread.js 的 cantOpenHint 就是這樣寫的，語系必須穿過內層的
    # 大括號，中途被清掉的話裡面的字串會全部沒人掃。
    ("(function () {\n"
     "  const STRINGS = {\n"
     '    "zh-TW": {\n'
     "      a: \"支援的格式：\",\n"
     "      hint: {\n"
     "        heic: \"這個格式吃得下嗎。\",\n"
     "      },\n"
     "    },\n"
     "    zh: { a: \"支持的格式：\" },\n"
     "    en: { a: \"Handles:\" },\n"
     "  };\n"
     "})();\n", True, "跨行巢狀物件裡的字串照樣掃"),
    # 空字串沒有內容可掃，但不能讓它把後面的抽取弄亂
    ("(function () {\n"
     "  const STRINGS = {\n"
     "    \"zh-TW\": { a: \"\", b: \"這個工具吃得下。\" },\n"
     "    zh: { a: \"\" },\n"
     "    en: { a: \"\" },\n"
     "  };\n"
     "})();\n", True, "空字串不影響同一行後面的抽取"),
]

# --changed-since 的行為。改標題會換掉錨點，linter 給了 --changed-since 之後
# title-colon 只在作者動過的行上報，理由見 docs_style_lint 的 GRANDFATHERED。
# 這三個案例分別對應：既有的不報、新增的要報、改動既有那一行的也要報。
def run_grandfather_cases() -> list[str]:
    import shutil
    fails = []
    repo = pathlib.Path(tempfile.mkdtemp()) / "repo"
    (repo / "docs" / "en").mkdir(parents=True)
    md = repo / "docs" / "en" / "case.md"
    env = {**os.environ, "GIT_AUTHOR_NAME": "t", "GIT_AUTHOR_EMAIL": "t@e",
           "GIT_COMMITTER_NAME": "t", "GIT_COMMITTER_EMAIL": "t@e"}

    def git(*a):
        subprocess.run(["git", *a], cwd=repo, env=env, capture_output=True, check=True)

    def lint(*extra):
        out = subprocess.run([sys.executable, str(LINT), str(md), *extra],
                             cwd=repo, capture_output=True, text=True).stdout
        m = SUMMARY.search(out)
        if not m:
            raise AssertionError(f"無法解析 linter 輸出：\n{out}")
        return int(m.group(1)) + int(m.group(2))

    base = "---\ntitle: t\n---\n\n# t\n\n## Existing heading: with a colon\n\nBody.\n"
    md.write_text(base, encoding="utf-8")
    git("init", "-q"); git("add", "-A"); git("commit", "-qm", "base")

    if lint() != 1:
        fails.append("  [豁免／沒給旗標] 期望照舊報 1 件")
    if lint("--changed-since", "HEAD") != 0:
        fails.append("  [豁免／既有標題] 期望 0 件，作者沒動到的既有標題不報")

    md.write_text(base + "\n## Added heading: also with a colon\n\nMore.\n", encoding="utf-8")
    if lint("--changed-since", "HEAD") != 1:
        fails.append("  [豁免／新增標題] 期望報 1 件，新增的標題要報")

    md.write_text(base.replace("Existing heading: with a colon",
                               "Existing heading: with a colon, edited"), encoding="utf-8")
    if lint("--changed-since", "HEAD") != 1:
        fails.append("  [豁免／改動既有標題那一行] 期望報 1 件")

    # STRICT_ON_CHANGED：既有的不報，新寫的升成 error
    zh = repo / "docs" / "zh-TW"
    zh.mkdir(parents=True)
    md = zh / "case.md"
    lead = "有兩件事決定了準備的方向。全碟加密可以防止別人讀取。\n"
    old = "---\ntitle: t\n---\n\n# t\n\n" + lead
    md.write_text(old, encoding="utf-8")
    git("add", "-A"); git("commit", "-qm", "zh")

    def code():
        return subprocess.run([sys.executable, str(LINT), str(md), "--changed-since", "HEAD"],
                              cwd=repo, capture_output=True, text=True).returncode

    if code() != 0:
        fails.append("  [升級／既有段落] 期望放行")
    md.write_text(old + "\n" + lead, encoding="utf-8")
    if code() != 1:
        fails.append("  [升級／新寫段落] 期望升成 error 擋下")
    md = zh / "untracked.md"
    md.write_text(old, encoding="utf-8")
    if code() != 1:
        fails.append("  [升級／還沒 git add 的新檔案] 期望整份都算新寫的內容")

    shutil.rmtree(repo.parent, ignore_errors=True)
    return fails


def main() -> int:
    tmpdir = pathlib.Path(tempfile.mkdtemp())
    failures = []
    for body, should_flag, label in [*CASES, BLOCK_CASE]:
        n = run_lint(body, tmpdir)
        flagged = n > 0
        if flagged != should_flag:
            failures.append(
                f"  [{label}] 期望{'攔下' if should_flag else '放行'}，"
                f"實際{'攔下' if flagged else '放行'}（{n} 件）\n    輸入：{body!r}"
            )

    for body, should_flag, label in CN_CASES:
        n = run_lint_cn(body, tmpdir)
        flagged = n > 0
        if flagged != should_flag:
            failures.append(
                f"  [{label}] 期望{'攔下' if should_flag else '放行'}，"
                f"實際{'攔下' if flagged else '放行'}（{n} 件）\n    輸入：{body!r}"
            )

    for body, should_flag, label in EN_CASES:
        n = run_lint(body, tmpdir, english=True)
        flagged = n > 0
        if flagged != should_flag:
            failures.append(
                f"  [{label}] 期望{'攔下' if should_flag else '放行'}，"
                f"實際{'攔下' if flagged else '放行'}（{n} 件）\n    輸入：{body!r}"
            )

    for doc, should_flag, label in HEADING_CASES:
        n = run_lint_raw(doc, tmpdir, english=True)
        flagged = n > 0
        if flagged != should_flag:
            failures.append(
                f"  [{label}] 期望{'攔下' if should_flag else '放行'}，"
                f"實際{'攔下' if flagged else '放行'}（{n} 件）\n    輸入：{doc!r}"
            )

    for body, should_flag, label in JS_CASES:
        n = run_lint_js(body, tmpdir)
        flagged = n > 0
        if flagged != should_flag:
            failures.append(
                f"  [{label}] 期望{'攔下' if should_flag else '放行'}，"
                f"實際{'攔下' if flagged else '放行'}（{n} 件）\n    輸入：{body!r}"
            )

    for doc, should_flag, label in ZH_HEADING_CASES:
        n = run_lint_raw(doc, tmpdir)
        flagged = n > 0
        if flagged != should_flag:
            failures.append(
                f"  [{label}] 期望{'攔下' if should_flag else '放行'}，"
                f"實際{'攔下' if flagged else '放行'}（{n} 件）\n    輸入：{doc!r}"
            )

    for body, should_flag, label in LINK_CASES:
        n = run_lint_site(body, tmpdir)
        flagged = n > 0
        if flagged != should_flag:
            failures.append(
                f"  [{label}] 期望{'攔下' if should_flag else '放行'}，"
                f"實際{'攔下' if flagged else '放行'}（{n} 件）\n    輸入：{body!r}"
            )

    failures.extend(run_grandfather_cases())

    total = (len(CASES) + 1 + len(CN_CASES) + len(EN_CASES) + len(HEADING_CASES)
             + len(ZH_HEADING_CASES) + len(JS_CASES) + len(LINK_CASES) + 7)
    if failures:
        print(f"失敗 {len(failures)} / {total}\n")
        print("\n".join(failures))
        return 1
    print(f"全部通過（{total} 個案例）")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

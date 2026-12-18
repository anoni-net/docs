# docs 編輯標準掃描器（docs_style_lint）

把社群首頁公開的[寫作風格規範](https://anoni.net/join/writing-style/)裡可機器判斷的硬規則做成檢查，輸出 `file:line` 與規則代碼。

編輯標準的單一來源是社群首頁的[寫作風格規範](https://anoni.net/join/writing-style/)，這支腳本是它的執法工具。三個語系都掃，但套用的規則不同。中文那組是標點、句型與用詞，套用在 zh-TW 與 zh-CN。標題的冒號句構（`title-colon`）2026-12 起中英都掃。英文那組獨立（破折號與分號在英文是正常標點），2026-08 起納入 docs/en，目前實作 `bold-lead-sentence`、`title-colon`、`machine-field` 與英文的 AI 開頭語（`ai-opener`），連到 anoni.net 其他網站的連結開新分頁（`anoni-link-new-tab`）則三個語系共用。linter 依路徑自動選規則集，見 `is_english_doc`。透過 [`.github/workflows/docs-style-lint.yml`](../.github/workflows/docs-style-lint.yml) 在每個 PR 對變更的 Markdown 自動執行。error 級擋 merge，warn 級只提醒。

## 用法

```bash
# 掃單檔或整個目錄
python3 tools/docs_style_lint.py ../anoni-net-docs/docs/zh-TW

# 只看會擋 CI 的 error
python3 tools/docs_style_lint.py --no-warn <path>

# JSON 輸出（給後續聚合或 CI annotation）
python3 tools/docs_style_lint.py --format json <path>
```

純 Python 3 標準庫，無外部相依。有任一 error 回 exit code 1，warn 不影響 exit code。

掃描前會剝除 fenced code、inline code、HTML 註解、Markdown 連結的 URL 與裸 URL，避免在程式碼與網址上誤判。front matter 不套用內文標點規則，只做欄位檢查。

## CI：GitHub Action（只掃變更檔）

舊文有不少遺留違規（見下方試行結果）。CI 不全庫掃，只掃這次 PR 變更到的 Markdown，避免舊文擋住新貢獻。由 [`.github/workflows/docs-style-lint.yml`](../.github/workflows/docs-style-lint.yml) 處理：`pull_request` 觸發、用 `git diff` 算出變更的 Markdown（`docs/zh-TW`、`docs/zh-CN`、`docs/en`），以 `--format github` 把問題以 annotation 標在 PR 的變更行上。

**這個 job 會擋 merge**：有任一 error 時 linter 回 exit 1，job 就紅。warn 級規則只標 annotation，不影響 exit code，因為改法要看語境，機器不宜代勞。要讓 warn 也擋，需先把對應規則升成 error。

repo 設定還沒把這個 check 列為 branch protection 必過，所以它擋得住 PR 的紅燈，擋不住有權限的人直接合併。

本機重現 CI 的掃法：

```bash
git diff --name-only --diff-filter=ACM origin/main... \
  | grep -E '\.md$' \
  | xargs -r python3 tools/docs_style_lint.py
```

全庫掃描留作選擇性的清理 pass。

## 在其他 repo 使用（pre-commit）

社群其他專案的中文文字（電子報、社群貼文草稿、工作區的說明文件）也照貢獻者百科寫。那些 repo 用 pre-commit 呼叫這支 linter，不必另外 clone 本 repo，也不必寫死 `../anoni-net-docs/tools/...` 這種相對路徑（在 git worktree 裡找不到）。hook 定義在 repo 根目錄的 `.pre-commit-hooks.yaml`。

在該 repo 根目錄放 `.pre-commit-config.yaml`：

```yaml
repos:
  - repo: https://github.com/anoni-net/docs
    rev: <commit SHA>        # 固定版本，升級時改這一行
    hooks:
      - id: docs-style-lint
        verbose: true        # 通過時也顯示 warn
        exclude: ^\.claude/skills/   # 引用反面例子的規則文件
```

需要先裝 pre-commit（例如 `uv tool install pre-commit`），然後在該 repo 執行一次 `pre-commit install`。之後每次 `git commit` 會檢查這次變更的 Markdown，error 擋下 commit，warn 只顯示。沒有變更的舊檔案不會被檢查。

檢查不在 repo 裡的檔案，例如從 YAML 抽出來的字串：

```bash
pre-commit run docs-style-lint --files /path/to/strings.md
```

本 repo 沒有發版 tag，升級到 `main` 最新的規則要帶 `--bleeding-edge`：

```bash
pre-commit autoupdate --repo https://github.com/anoni-net/docs --bleeding-edge
```

兩個限制。語言依路徑判斷，路徑不含 `/en/` 的檔案整份套中文規則，中英並存的檔案（例如雙語電子報）裡，英文句子用了破折號也會被報，改寫那一句或在行尾加 `<!-- docs-style-lint: disable-line -->`。另外 hook 只收 Markdown，`.js` 的 UI 字串掃描只對本 repo 的 `docs/zh-TW/js/` 有意義，不開放給其他 repo。

## Tier 1：本工具會自動檢查

<!-- docs-style-lint: disable -->

| 規則代碼 | 嚴重度 | 內容 |
|---|---|---|
| `em-dash` | error | 破折號「—」當插入語（表格空資料格 `| — |` 放行）|
| `semicolon` | error | 全形分號「；」 |
| `fullwidth-slash` | error | 全形「／」 |
| `bushi-ershi` | error | 「不是…而是…」句型 |
| `buzhi-ershi` | error | 「不再只是…而是…」句型 |
| `quote-juxtapose` | error | 並列引號之間缺「、」（`」「`）|
| `ai-opener` | error | 句首「值得注意的是/總的來說/綜上所述」|
| `definition-phrasing` | warn | 「談的是/指的是/涵蓋的是」|
| `zhe-repeat` | warn | 「這／这」同句堆疊（3 次以上，或相鄰兩個相隔不到 9 個字）|
| `regional-term-site` | warn | 「站台」（中國慣用詞，臺灣用「網站」）|
| `simplified-term-community` | warn | 只掃簡體版：「社群」，指 community 用「社区」、指社交平台用「社交」（小標後面保留的舊錨點 `{ #… }` 不掃）|
| `simplified-term-bridge` | warn | 只掃簡體版：「桥接」，Tor bridge 用「网桥」，跟 Tor Browser 簡體介面一致（舊錨點同樣不掃）|
| `colloquial-jiang` | warn | 口語「講」（已扣除演講/講座等正當詞）|
| `colloquial-run` | warn | 口語「跑」當執行軟體用（已扣除跑步/賽跑等正當詞）|
| `colloquial-get` | warn | 「拿到」，改用「取得」|
| `colloquial-must` | warn | 「得先／得靠」，改用「需先／需仰賴」|
| `colloquial-hands-on` | warn | 「動手」，改用「實際操作／著手／實作」|
| `colloquial-word` | warn | 踩到、找上門、省事、省力、怎樣、照舊、差不多、沒空、搞、弄壞、弄錯、掛了 |
| `machine-field` | warn | 機器欄位名直接出現在內文（如 `web_connectivity`）|

<!-- docs-style-lint: enable -->

## Tier 2：本工具「不」檢查，需 AI 或人工複審

這些規則需要語意判斷，正則做不準，刻意不在此掃，避免假裝涵蓋了。校稿或 review 時仍要靠人或 AI 輔助：

- 去 AI 味：開場鋪陳句（meta scaffolding）、「這…」開頭、抽象改具體、去誇飾（「這」的同句堆疊已由 `zhe-repeat` 攔下，跨段落的整體密度仍要人工看）
- 過度對稱的三段結構
- 安全寫作：不提供可被濫用的全量枚舉、逐一抓取等操作配方
- 隱私：不揭露個別操作者的個人帳號 / handle，用地區或角色代稱

未來可加一個 `--ai` 模式，把 Tier 2 交給 LLM 逐段判斷。

## 已知邊界（會誤報或需人判斷）

<!-- docs-style-lint: disable -->

- `em-dash`：若破折號出現在外部專有名詞的連結文字（例 `[Cloudflare Radar — Iran](...)`），會被標記。必要時改寫標籤或人工放行。表格空資料格 `| — |`（整格只有一個破折號）已自動放行，破折號跟其他文字混在同一格仍會被標記。
- `colloquial-jiang`、`definition-phrasing`：列為 warn 而非 error，因為「講清楚」、「指的是什麼呢」等仍有正當用法，只當提醒。
- `zhe-repeat`：刻意的排比句會被標記，例如「這個 ASN、這個時段、這個網站」。多數情況把後面幾個「這個」拿掉會更好讀，真的要保留就用 `disable-line`。距離門檻 8 個字是對全 429 篇校準的，放寬會開始收進正當用法。
- `colloquial-*` 系列：一律 warn 而非 error，因為替換詞要看語境（「跑」依情況是執行、架設、運作或營運），機器不宜直接改。照錄他人說法時（例：把讀者感受寫成「跑很慢」）屬正當用法，已列入例外，其餘情況請人工判斷後改寫。

<!-- docs-style-lint: enable -->

## 關閉特定檢查

- 規則文件本身（`writing-style.md`、`contributor-handbook.md`、`docs-writing-style.md`、`BECOME_ANONI.md` 與照錄它的 `become-anoni.md`）會引用被禁的句型當例子，預設略過。要連它們一起掃用 `--include-rule-docs`。
- 任何頁面要展示違規範例時，用 inline 指令局部關閉：

    ```markdown
    <!-- docs-style-lint: disable -->
    這段示範了被禁的句型，不會被檢查。
    <!-- docs-style-lint: enable -->
    ```

  同一行結尾放 `<!-- docs-style-lint: disable-line -->` 可只關閉該行。

## 試行結果（2026-06，全 zh-TW）

| 規則 | 數量 |
|---|---|
| semicolon | 36 |
| em-dash | 25 |
| colloquial-jiang（warn） | 11 |
| definition-phrasing（warn） | 6 |
| quote-juxtapose | 5 |
| frontmatter-missing（slug） | 2 |
| bushi-ershi / buzhi-ershi / fullwidth-slash | 各 1 |

共 71 error、17 warn、32 個檔案。最近校稿過的文章乾淨，違規集中在較早的翻譯文。

## 上線進程

1. 私有試行穩定。✅
2. 移入公開 `anoni-net/docs`，GitHub Action 對變更檔執行「warn 不擋」。✅
3. 升為 blocking gate。已拿掉 `continue-on-error`，error 級會擋。← 現在，尚缺 repo 設定的 branch protection 必過。
4. 視需要做一次全庫清理 pass，把舊文遺留違規補掉。

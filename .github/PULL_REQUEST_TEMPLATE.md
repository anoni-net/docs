<!-- 感謝你的貢獻。下面的檢查清單對應貢獻者百科，幫你在送出前自我檢查。 -->
<!-- Thanks! The checklist mirrors the Contributor Handbook for a quick self-check. -->

## 這個 PR 做了什麼 / What this PR does

<!-- 一兩句說明改動內容，連到相關 Issue 或 Matrix 討論。 / A line or two; link the issue or discussion. -->

相關 Issue / Related issue：#

## 改動範圍 / Scope

- 語系 / Language：<!-- zh-TW / zh-CN / en -->
- 分類 / Category：<!-- basics / tools / scenarios / utils / changelog -->
- 對讀者的影響 / Reader impact：<!-- 連結是否會壞、URL 是否變更。 / broken links, URL changes. -->

## 自我檢查 / Self-check

- [ ] 檔名全小寫、用連字號分隔，slug 以英文為主。 / Lowercase, hyphenated filenames; English slug.
- [ ] front matter 齊全（title、description）。 / Front matter complete.
- [ ] 內部連結用相對路徑，沒有寫成 `/docs/zh-TW/...` 絕對路徑。 / Relative internal links, not absolute.
- [ ] 標點符合社群規範：沒有用 `——`、`；`、全形「／」，避免「不是...而是...」這類寫法。 / Punctuation follows the style guide.
- [ ] 連續「」引號之間有加「、」。 / Use 、 between adjacent quotes.
- [ ] 圖片放在 `assets/images/`，有 alt 文字與授權標示。 / Images in assets/images, with alt text and license.
- [ ] 文末有「相關閱讀」之類的橫向連結（2 到 4 篇）。 / 2–4 related-reading links at the end.
- [ ] 新增概念、工具、場景的文章時，已決定要不要收進自動存的清單（`docs/zh-TW/sw.js` 的 `CORE_PAGES_*`），判準見該清單上方的註解。 / New basics/tools/scenarios page: decided whether it belongs in `CORE_PAGES_*`.
- [ ] 新增頁面時，在上面寫明之後要定期追什麼（價格、版本、法規、封鎖現況）、多久一次，沒有的話寫「不用追」。 / New page: noted above what needs regular re-checking and how often, or "nothing".
- [ ] 改過既有文章的檔名、路徑或小標題文字時，已確認舊網址與舊錨點還到得了（改名的話在 `mkdocs.yml` 的 `redirect_maps` 補一條）。 / Renamed a file, path, or heading: old URLs and anchors still resolve.

## 翻譯（如適用）/ Translation (if applicable)

- [ ] 內容以 zh-TW 為來源同步，沒有自行更動事實。 / Synced from zh-TW; no fact changes.
- [ ] zh-CN 已調整為中國用語；en 已補上在地脈絡。 / zh-CN localized; en has local context.

## 安全核心內容（如適用）/ Security-core content (if applicable)

- [ ] 本 PR 改到 tools、scenarios 的工具操作或 OPSEC 內容，我了解需要維護者技術審核才會合併。 / Touches tools/scenarios; I understand it needs maintainer review.

---

分支命名與 PR 描述規範見[貢獻者百科](https://anoni.net/join/contributor-handbook/)。Branch naming and PR conventions: see the [Contributor Handbook](https://anoni.net/en/join/contributor-handbook/).

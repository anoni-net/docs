---
name: translate-blog
description: 文件站的部落格 2026 年 12 月起不再新增、同月整區下架，外部文章（Tor Project、OONI、EFF 等組織的部落格）不再翻成 blog。使用者要翻譯一篇外部文章時使用，說明改用的做法。
---

# 翻譯外部文章到 blog（已停止）

文件站的部落格 2026 年 12 月起不再新增文章，同月整區下架，既有的翻譯與分析搬到社群首頁的 `/articles/`，`docs/<lang>/blog/` 已經不存在，不要重新建立。現行做法寫在社群首頁[中文化與文件翻譯](https://anoni.net/join/i18n/)的「翻譯外部文章到 blog」一節（原始檔在 anoni-net/www 的 `pages/zh-TW/join/i18n.md`），寫作規則照[貢獻者百科](https://anoni.net/join/contributor-handbook/)，開始前先讀：

- 對個人操作有影響的要點，改寫進對應的手冊頁（`docs/<lang>/tools/` 等），以註腳附原文出處，三語系一起改
- 時效性的消息交給新聞導讀（`anoni-net/news`）
- 值得全文翻譯的長篇報告與指引，照社群首頁（`anoni-net/www`）README 的「報告與指引中譯」收進 `/library/`

使用者仍要求整篇翻成 blog 時，先說明部落格已停止新增，請使用者確認要改用上面哪一種做法。

## 開 PR 前

- 執行 `python3 tools/docs_style_lint.py` 掃改過的檔案，error 要清掉
- 需要時叫用 `fact-checker` 核對數字與宣稱，`line-editor` 看語句
- PR 描述照範本填。翻譯需求如果來自非公開的地方（私有 repo 的 issue、內部討論），PR 描述不要放它的連結

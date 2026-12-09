---
title: 軟體更新日誌
description: Tor Browser、Tails、OnionShare 與通訊軟體各版本更新的中文重點整理，加上作業系統與瀏覽器已遭利用的漏洞，從上游公告翻譯而成，方便正體中文讀者掌握每次發布的關鍵變更與安全修補。
icon: material/history
changelog_digest:
  days: 45
  date_format: "{y}/{m}/{d}"
  asof: 資料截至 {date}，網站每次重新建置時更新
  filter_label: 依裝置與用途篩選
  all: 全部
  latest: 最新：{title} · {date}
  pinned: tor
  pinned_note: 幾乎每一版都帶安全修補，看到更新提示就更新
  empty_now: 過去 45 天沒有需要立刻或儘快處理的更新。
  empty_recent: 過去 45 天沒有新的條目。
  empty_filtered: 這個選項在這段期間沒有對應的條目。
  subscribe: 訂閱「{label}」
  subscribe_urgent: 只訂閱立刻與儘快
  feed_label: "RSS："
  feed_title: anoni.net 軟體更新日誌：{label}
  feed_description: 匿名工具與作業系統的版本更新與安全修補，整理自上游公告，每一則連回 anoni.net 文件站上的中文說明。
  feed_urgent: 立刻與儘快
  filters:
    - id: iphone
      label: iPhone 與 iPad
    - id: mac
      label: Mac
    - id: windows
      label: Windows
    - id: linux
      label: Linux
    - id: android
      label: Android
    - id: tails
      label: Tails
  # 這兩個篩選項在 2026-12 隨 tor daemon、Arti 與 OONI 三頁一起停掉。feed 網址已經有人訂閱，
  # 仍然產出，內容換成一則停止更新的說明
  retired_feeds:
    - id: relay
      label: 架設中繼或 onion 服務
      date: 2026-12-08
      title: 這份訂閱已停止更新
      notice: 2026 年 12 月起，anoni.net 文件站的軟體更新日誌不再整理 tor daemon 與 Arti 的版本，這兩頁的讀者主要是架設中繼與 onion 服務的人，文件站改為專注在個人照著做的隱私操作。架設中繼或 onion 服務的人請直接追上游，tor daemon 看 https://gitlab.torproject.org/tpo/core/tor/-/blob/main/ChangeLog ，Arti 看 https://gitlab.torproject.org/tpo/core/arti/-/blob/main/CHANGELOG.md 。
    - id: ooni
      label: 審查觀測
      date: 2026-12-08
      title: 這份訂閱已停止更新
      notice: 2026 年 12 月起，anoni.net 文件站的軟體更新日誌不再整理 OONI Probe 的版本，文件站改為專注在個人照著做的隱私操作。做審查觀測的人請直接追上游的 GitHub releases，跨平台應用看 https://github.com/ooni/probe-multiplatform/releases ，量測引擎與命令列工具看 https://github.com/ooni/probe-cli/releases 。
---

# :material-history: 軟體更新日誌

匿名網路工具與常用作業系統每次版本發布的重點整理，由社群志工從上游 changelog 翻譯精簡而來。每一則都連回上游公告，內容是摘譯。例行版本更新會以條目形式累積在此頁面，遇到重大事件（安全稽核、新架構公告、有強烈台灣脈絡的功能），說明發在[新聞導讀](https://anoni.net/news/){target="_blank"}，2026 年 12 月以前寫成的完整文章收在社群首頁的[技術文章](https://anoni.net/articles/){target="_blank"}。

## 最近的更新

<!-- changelog-digest:filter -->

### 現在要處理的

有急迫程度分級的頁面各取最新一則（一頁收多個產品的各取一則），只列「立刻」與「儘快」。各頁分級的判準不同，寫在每一項的日期後面。

Tor Browser 不分級，最上面固定列出目前的穩定版，對照瀏覽器選單「說明」裡「關於 Tor Browser」顯示的版本號（Android 版在「設定」裡），就知道自己有沒有落後。

<!-- changelog-digest:now -->

### 最近 45 天

所有頁面在這段期間的條目，新的在最上面。

<!-- changelog-digest:recent -->

## 先看哪一頁

多數人只需要兩頁：[Tor 更新日誌](./tor.md)與[作業系統與瀏覽器的已遭利用漏洞](./os-browsers.md)。用 Tails、OnionShare、WhatsApp 或 Signal 的人，再加上對應的那一頁。

標「含急迫程度分級」的頁面用三色標籤回答「該多快處理」，各頁的判準基礎不完全相同，寫在該頁開頭。

2026 年 12 月起，tor daemon、Arti、OONI、抗審查傳輸與 GrapheneOS 這幾頁不再整理。架設中繼或 onion 服務的人請直接追上游的 [tor ChangeLog](https://gitlab.torproject.org/tpo/core/tor/-/blob/main/ChangeLog){target="_blank"} 與 [Arti CHANGELOG](https://gitlab.torproject.org/tpo/core/arti/-/blob/main/CHANGELOG.md){target="_blank"}，做審查觀測的人看 OONI Probe 的 [GitHub releases](https://github.com/ooni/probe-multiplatform/releases){target="_blank"}。抗審查傳輸的更新跟著 Tor Browser 一起送到讀者手上，GrapheneOS 走自動更新，兩者都不需要另外追。

## 組織裡負責資安的人

NGO、媒體、社群或小型團隊裡，常有一個人負責提醒大家更新。上游的公告散在各家廠商與專案的網站，用語也各不相同，這一頁先整理成同一套分級，負責的人每個月花十幾分鐘就能轉成團隊聽得懂的提醒。

第一步是盤點團隊實際在用的裝置與工具，在[最近的更新](#最近的更新)找到對應的篩選項，訂閱那幾份 :material-rss-box:{ .rss-icon } RSS，再加上「只訂閱立刻與儘快」。用閱讀器或團隊聊天室的訂閱機器人接收都可以，新條目一出現就會收到。盤點記下裝置種類與系統版本就夠了，不需要列出誰在用 Tor 或其他匿名工具，那份名單外流的風險比漏掉一次提醒更高。

出現「立刻」時，當天就轉給受影響的人。訊息寫清楚影響哪些裝置與版本、要更新到哪一版、在哪裡檢查版本，並附上條目的連結（每一則的標題都有自己的網址）。直接附連結比轉述數字可靠，微軟與 Apple 的公告在發布後還會修訂，站上的條目會跟著更新。轉達前先看每一項後面寫的判準與對象，例如 Tails 的「立刻」看的是官方的發布形式，不代表已有攻擊，也只跟用 Tails 的人有關。

「儘快」與沒有標籤的更新可以集中在固定的時間提醒，例如每週的例會或每月的內部通訊。Tor Browser 的穩定版現在大約兩週一版，提醒大家看到更新提示就接受，會比逐版轉述內容實際。

確認更新完成時，請成員對照自己的版本號，不必回報到集中的表格。檢查的位置寫在[作業系統與瀏覽器頁的「先查自己的版本」](./os-browsers.md#先查自己的版本)。已經拿不到安全更新的舊裝置在盤點時標出來，排進汰換計畫，之後的「立刻」更新都不會涵蓋它們。

向主管或合作單位說明時，以每一則連回的上游公告當依據。這裡的內容是摘譯，數字以上游為準。

## 瀏覽器與通訊軟體

每天都在處理陌生內容的兩類軟體，只看有沒有已被利用的漏洞、要更新到哪一版。Chrome 與 Firefox 已遭利用的漏洞收在下方作業系統那一組的同一頁。

- :material-message-lock-outline: [通訊軟體安全更新](./messaging.md)：WhatsApp 與 Signal，含急迫程度分級 <!-- changelog-latest:messaging -->

## 匿名工具

從上游 changelog 逐版摘譯，保留版本號與追蹤編號。

- :simple-torbrowser: [Tor 更新日誌](./tor.md)：Tor Browser 的穩定版與 Alpha 通道 <!-- changelog-latest:tor -->
- :material-share-variant: [OnionShare 更新日誌](./onionshare.md)：OnionShare 檔案分享與匿名網站（含急迫程度分級） <!-- changelog-latest:onionshare -->

## 作業系統

裝置本身就是攻擊面。Tails 逐版整理，iPhone、Mac、Windows、Android 與瀏覽器的修補多半跟著自動更新裝上即可，合成一頁，只收已經有人在利用的漏洞。

- :material-usb-flash-drive-outline: [Tails 更新日誌](./tails.md)：Tails 作業系統（含急迫程度分級） <!-- changelog-latest:tails -->
- :material-shield-alert-outline: [作業系統與瀏覽器的已遭利用漏洞](./os-browsers.md)：iOS、macOS、Windows、Android 與 Chrome、Firefox，只收上游標注已被利用或進了 CISA 目錄的項目 <!-- changelog-latest:os-browsers -->

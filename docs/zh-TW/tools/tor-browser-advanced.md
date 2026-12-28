---
title: Tor Browser 進階設定
description: 台灣連 Tor 通常不必開橋接，但出國、進高敏感場景或想換出口節點時，這六組進階設定（橋接、安全等級、身分隔離、電路檢視、Onion 站點、指紋抗性）能讓 Tor Browser 用得更精準。
icon: material/cog-outline
---

# :material-cog-outline: Tor Browser 進階設定

Tor Browser 的預設值已能涵蓋大部分日常情境，但在被封鎖的網路、進階威脅模型、需要切換多個身分時，預設值不夠用。這篇文章逐項看 Tor Browser 的進階設定：連線（Connection Assist 與橋接）、安全等級、身分隔離、電路檢視、Onion 站點偏好、指紋抗性、行動版，最後列出在台灣常見的錯誤訊息與排解步驟。調整設定之前可以先回頭看 [威脅模型如何建立](../basics/threat-model.md)，知道自己在抗誰。

如果還沒讀過 Tor 的基本原理，可以先看 [什麼是 Tor](./what-is-tor.md)。本文預設讀者已知道 Guard、Middle、Exit 三層中繼。

## 連線：Connection Assist 與橋接

Tor Browser 11.5 起，**Connection Assist**[^1] 達到穩定版本：先直接連線，連不上時依你的地區自動嘗試合適的橋接（bridge）設定。在台灣多數情境不需要橋接，網路自由度高、ISP 不主動封鎖 Tor 入口節點。到中國、伊朗、緬甸這類審查地區才需要。

不想讓網路業者發現你在用 Tor 時也可以用橋接，但要先設定好橋接再連線，因為 Connection Assist 會先直接連到公開的節點。橋接可以降低被發現的機會，無法保證[^hide-tor]。

可選的橋接類型：

- **WebTunnel**：把流量偽裝成一般的 HTTPS 連線。不在內建的橋接選單裡，要先取得位址再貼上
- **Snowflake**：透過志工的瀏覽器短暫轉接，入口一直更換。內建，可以直接選用
- **meek**：把流量偽裝成連到大型雲端服務（Tor Browser 15.0 以前叫 meek-azure）。內建，速度很慢
- **obfs4**：把流量打亂成無法辨識的資料。內建，但在審查嚴格的地區可能無法使用

在中國，Tor 官方建議先讓 Connection Assist 自動嘗試，連不上再用 WebTunnel，仍然不通時改用 Snowflake 或 meek，清單裡沒有 obfs4[^censored]。WebTunnel 的位址在出發之前就要取得並存好，因為當地可能連不上取得橋接的網站。

取得橋接的方式有以下幾種[^getting-bridges]，取得的位址貼到「≡」>「Settings」>「Connection」的「Bridges」裡：

- **Tor Browser**：在同一個「Bridges」區塊點「Request bridges」
- **Telegram**：傳訊息給 `@GetBridgesBot`，輸入 `/webtunnel` 可以取得 WebTunnel
- **網站**：到 [bridges.torproject.org](https://bridges.torproject.org/){target="_blank"}，在「Advanced options」選 WebTunnel
- **email**：寫信給 `bridges@torproject.org`，只接受 Gmail 或 Riseup 的信箱

<figure markdown="span">
    <a href="https://assets.anoni.net/docs/tb-connection-assist.png" target="_blank">
        <img src="https://assets.anoni.net/docs/tb-connection-assist.png"
            alt="Tor Browser 的 Connection Assist 與橋接設定"
            title="Tor Browser 的 Connection Assist 與橋接設定"
            class="brand-frame">
    </a>
    <figcaption>Tor Browser 的 Connection Assist 與橋接設定（詳見 <a href="https://support.torproject.org/zh-TW/bridges/" target="_blank">Tor 官方說明：橋接</a>）</figcaption>
</figure>

## 安全等級（Security Level）

Tor Browser 提供三段安全等級，點網址列右側的盾牌圖示 >「Settings…」，再點「Change」選擇等級。按下「Save and restart」並重新啟動之後才會生效，重新啟動會關閉所有視窗與分頁[^security-levels]，所以要在打開可疑的連結之前先調整：

- **Standard**（預設）：JavaScript 全開，網站運作如常
- **Safer**：HTTPS 站點 JS 開、HTTP 站點關閉 JS，禁用部分字型與符號，媒體不自動播放
- **Safest**：JS 全關，媒體預設不播，部分網站表單可能無法送出

何時調到 Safer 或 Safest：陌生 onion 站點、來路不明的釣魚連結、不熟悉的網域。日常瀏覽與需要互動的網站可以保留 Standard。NoScript 仍存在於 Tor Browser 內，但 Tor Project 建議透過 Security Level slider 統一控制，不要直接修改 NoScript 設定。

<figure markdown="span">
    <a href="https://assets.anoni.net/docs/tb-security-level.png" target="_blank">
        <img src="https://assets.anoni.net/docs/tb-security-level.png"
            alt="Tor Browser Security Level slider 的三段選項"
            title="Tor Browser Security Level slider 的三段選項"
            class="brand-frame">
    </a>
    <figcaption>Tor Browser Security Level slider 的三段選項（詳見 <a href="https://support.torproject.org/zh-TW/security-settings/" target="_blank">Tor 官方說明：安全性等級</a>）</figcaption>
</figure>

## 身分隔離：New Identity 與 New Tor Circuit

Tor Browser 提供兩種身分切換，效果不同：

- **New Identity**（漢堡選單 → 「New Identity」）：清空 cookies、history、開啟頁面，重啟所有 Tor 連線。等於開一個全新身分。
- **New Tor Circuit for this Site**（網址列左側的電路圖示，或漢堡選單）：保留登入與分頁，只更換中間節點與出口節點，不會切斷前後活動的關聯。

何時用哪個：

- 跨身分操作之前用 **New Identity**。剛逛完 A 帳號要切去 B 帳號時，必須完整切換，否則 cookies 與瀏覽器狀態會把兩個身分連起來。瀏覽器以外還要顧的分層設定見 [怎麼維持多個網路身分](../basics/multiple-identities.md)。
- 單一網站連不上、CAPTCHA 不停跳的時候用 **New Circuit**。保留登入，只換中間與出口節點。

Tor Browser 預設啟用 First Party Isolation，cookies、cache 與 storage 依網址列上的網站隔離，跨站追蹤的難度提高。隔離的單位是網站，同一個網站開兩個分頁會共用同一條電路與登入狀態[^identities]。要在同一個網站使用兩個帳號，先用 New Identity 切換，不要同時開兩個分頁。

<figure markdown="span">
    <a href="https://assets.anoni.net/docs/tb-new-identity.png" target="_blank">
        <img src="https://assets.anoni.net/docs/tb-new-identity.png"
            alt="Tor Browser 漢堡選單顯示 New Identity 與 New Tor Circuit for this Site"
            title="Tor Browser 漢堡選單顯示 New Identity 與 New Tor Circuit for this Site"
            class="brand-frame">
    </a>
    <figcaption>Tor Browser 漢堡選單顯示 New Identity 與 New Tor Circuit for this Site（詳見 <a href="https://support.torproject.org/zh-TW/managing-identities/" target="_blank">Tor 官方說明：管理身分</a>）</figcaption>
</figure>

## Tor Circuit 檢視

點網址列左側的電路圖示，會顯示這個網站目前走的三個 hop（Guard、Middle、Exit）與各自的所在國家。

實際用途：

- 確認出口國家。某些網站根據 IP 提供不同地區內容，影片可能有地區鎖
- 發現連線異常。有些網站會封鎖特定國家或整批 Tor 出口的連線，換一條線路就可能恢復
- 排解 CAPTCHA 無限循環。看到出口國家後，用 New Circuit 換一條線路試試，出口由 Tor 隨機挑選，不能指定國家

<figure markdown="span">
    <a href="https://assets.anoni.net/docs/tb-circuit-display.png" target="_blank">
        <img src="https://assets.anoni.net/docs/tb-circuit-display.png"
            alt="Tor Browser 顯示當前 Tor Circuit 的三層中繼節點與所在國家"
            title="Tor Browser 顯示當前 Tor Circuit 的三層中繼節點與所在國家"
            class="brand-frame">
    </a>
    <figcaption>Tor Browser 顯示當前 Tor Circuit 的三層中繼節點與所在國家（詳見 <a href="https://support.torproject.org/zh-TW/managing-identities/" target="_blank">Tor 官方說明：管理身分</a>）</figcaption>
</figure>

## Onion 站點偏好

許多媒體與服務提供 onion 對應版本，例如 DuckDuckGo。網站透過 `Onion-Location` HTTP header 宣告自己的 onion 位址，Tor Browser 會在網址列顯示紫色的「.onion available」，點了才會跳到 onion 版本[^onion]。舊版可以設成自動跳轉，這個選項因為容易被辨識出來，已經移除[^onion-auto]。

網址列出現洋蔥圖示，只代表連到某個 onion 網站，不代表是正確的那一個[^onion]。onion 字串長且不易辨識（v3 onion 是 56 字元 base32），人眼難以逐字驗證。從不可信來源拿 onion 連結，社交工程風險高，建議：

- 從官方網站、官方社群帳號的連結進入，加進書籤
- 第一次造訪後即建立書籤，之後永遠從書籤點
- 不要相信第三方文件、論壇貼文裡列出的 onion 連結

<figure markdown="span">
    <a href="https://assets.anoni.net/docs/tb-onion-location.png" target="_blank">
        <img src="https://assets.anoni.net/docs/tb-onion-location.png"
            alt="Tor Browser 對 Onion-Location 的提示"
            title="Tor Browser 對 Onion-Location 的提示"
            class="brand-frame">
    </a>
    <figcaption>Tor Browser 對 Onion-Location 的提示（詳見 <a href="https://support.torproject.org/zh-TW/onion-services/" target="_blank">Tor 官方說明：洋蔥服務</a>）</figcaption>
</figure>

## 指紋抗性與視窗大小

Tor Browser 的匿名性靠「全球使用者長得一樣」維持。幾個基本動作都會破壞這個前提：

- **視窗大小**：不要最大化視窗。Tor Browser 內建 letterboxing[^2]，調整大小或最大化時會自動加灰邊，讓網站取得的是分組之後的尺寸。最大化之後可能落在比較少人使用的尺寸，維持預設視窗較穩妥
- **擴充套件**：不要安裝其他瀏覽器擴充套件。NoScript 已經內建，另外安裝的擴充套件會讓你的 Tor Browser 跟全世界其他人不一樣，反而更容易被指紋追蹤
- **不要登入會綁真實身分的帳號**。Gmail 個人帳、Facebook 真實姓名、銀行帳號這類，登入瞬間匿名性失效，後面所有 Tor 流量都跟你的真實身分連起來
- HTTPS-only 模式預設開啟，無需手動設定

## 行動版

Android 的官方版、iOS 的 Onion Browser、兩者跟桌面版的差距，以及 2026 年 8 月公開的 iOS IP 洩漏問題，整理在 [手機上的 Tor](./tor-browser-mobile.md)。

## 台灣常見錯誤排解

| 訊息 | 可能原因 | 處理 |
|---|---|---|
| 「Connection」頁顯示 Tor network 為 Not connected 或 Potentially blocked | ISP 短暫干擾、防火牆阻擋 | 重試。仍失敗則啟用橋接 |
| 一直無法連線，換了橋接也一樣 | 電腦的系統時間不正確 | 把系統時間改成自動校正，再重新連線[^troubleshooting] |
| 選用的橋接連不上 | 該橋接被封鎖或停止運作 | 換橋接類型，例如 obfs4 換 WebTunnel 或 Snowflake |
| Cloudflare CAPTCHA 無限循環 | 出口節點被該站封鎖 | 用 New Tor Circuit for this Site 換出口 |
| 校園或企業網路阻擋 Tor | 網路管理員封鎖 entry 節點 | 先讓 Connection Assist 自動嘗試，仍失敗再用 WebTunnel 或 Snowflake |

## 接下來

設定調好之後，可以開一個 [Tor Snowflake](https://anoni.net/join/tor-snowflake/){target="_blank"} 分頁，幫審查地區的人連上 Tor，這是台灣門檻最低的貢獻方式。任務敏感度更高、想連作業系統一起隔離時，再往 [Tails](./what-is-tails.md) 升級。

## :material-chat-question: 一同瞭解

<div class="grid cards" markdown>

- [:material-chat-question: 什麼是 Tor](./what-is-tor.md)
- [:material-chat-question: 威脅模型如何建立](../basics/threat-model.md)
- [:material-chat-question: 什麼是匿名網路](https://anoni.net/about/anonymity-network/){target="_blank"}

</div>

## :fontawesome-solid-diagram-project: 下一步可參與的專案

<div class="grid cards" markdown>

- [:material-snowflake: Tor Snowflake 橋接點](https://anoni.net/join/tor-snowflake/){target="_blank"}
- [:material-server-network: Tor Relay 架設指南](https://anoni.net/join/setup-tor-relay/){target="_blank"}
- [:material-translate-variant: 中文化與文件翻譯](https://anoni.net/join/i18n/){target="_blank"}

</div>

[^1]: [New Release: Tor Browser 11.5](https://blog.torproject.org/new-release-tor-browser-115/){target="_blank"} - The Tor Project Blog
[^2]: [Anti-Fingerprinting / Letterboxing](https://support.torproject.org/tor-browser/features/fingerprinting-protections/){target="_blank"} - Tor Project Support
[^hide-tor]: [Using Tor Browser safely](https://support.torproject.org/tor-browser/security/using-tb-safely/){target="_blank"} - Tor Project Support。
[^censored]: [Connecting from censored regions](https://support.torproject.org/tor-browser/circumvention/connecting-from-censored-regions/){target="_blank"} - Tor Project Support，查證日 2026-12。
[^getting-bridges]: [Getting bridges](https://support.torproject.org/tor-browser/circumvention/getting-bridges/){target="_blank"} - Tor Project Support，查證日 2026-12。
[^security-levels]: [Security levels](https://support.torproject.org/tor-browser/features/security-levels/){target="_blank"} - Tor Project Support。
[^identities]: [Managing identities](https://support.torproject.org/tor-browser/features/managing-identities/){target="_blank"} - Tor Project Support。
[^onion]: [Onion services](https://support.torproject.org/tor-browser/features/onion-services/){target="_blank"} - Tor Project Support。
[^onion-auto]: [Remove the "Prioritize .onion sites when known" option](https://gitlab.torproject.org/tpo/applications/tor-browser/-/work_items/42444){target="_blank"} - Tor Project GitLab，2024-03-25 結案。
[^troubleshooting]: [Troubleshooting](https://support.torproject.org/tor-browser/encountering-issues/troubleshooting/){target="_blank"} - Tor Project Support。

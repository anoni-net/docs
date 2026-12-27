---
title: 手機上的 Tor
description: Android 有 Tor Project 官方的 Tor Browser，iOS 沒有官方版本，只能用社群維護的 Onion Browser。這一頁說明兩邊各自的安裝方式、第一次啟動要處理什麼、如何確認自己真的走在 Tor 上，以及什麼時候應該放下手機改用電腦。
icon: material/cellphone-lock
---

# :material-cellphone-lock: 手機上的 Tor

看到一個 `.onion` 位址，用平常的瀏覽器打不開，需要的是 Tor。手機上要裝什麼，Android 與 iOS 的答案不一樣，兩邊能做到的事也不一樣。

先讀過 [什麼是 Tor](./what-is-tor.md) 會比較好理解底下的取捨。橋接與安全等級的細節在 [Tor Browser 進階設定](./tor-browser-advanced.md)，這一頁只說明手機上不同的部分。

## 兩個平台的差別

Android 上有 Tor Project 自己發布的 Tor Browser，跟桌面版同一個 Tor 引擎，多數設定齊備。

iOS 上沒有官方版本。Apple 要求 iOS 上所有瀏覽器都用 WebKit 算繪，而 Tor Browser 的指紋抗性建立在對瀏覽器引擎的修改上，那些修改在 WebKit 上做不出來。限制來自 Apple 的平台政策，跟版本新舊無關。Tor Project 因此把 iOS 讀者指向 Onion Browser。[^1]

| | Android | iOS |
|---|---|---|
| 官方版本 | 有，Tor Project 發布 | 沒有 |
| App 名稱 | Tor Browser for Android | Onion Browser |
| 流量走 Tor | 是 | 多數是，影音與部分連線例外 |
| 指紋抗性 | 接近桌面版 | 做不到，受 WebKit 限制 |
| 系統需求 | Android 8.0 以上 | 依 App Store 標示 |

要打開一個 `.onion` 位址，Android 與 iOS 都可以。差別是 iOS 無法抵抗指紋追蹤（網站用瀏覽器特徵辨認你的做法），部分連線還可能露出你的真實 IP（見 [iOS 只有 Onion Browser](#iOS-只有-Onion-Browser)）。

## Android 有四個取得管道

Tor Project 列出的管道是 Google Play、F-Droid、官方網站與 GetTor。[^2]

**Google Play** 最直接，更新由系統處理。需要 Google 帳號，而且下載紀錄會留在帳號上。

**F-Droid** 不需要 Google 帳號。步驟是先裝 F-Droid，在 **My Apps** 底下的 **Repositories** 加入 Guardian Project 的官方儲存庫，再搜尋 Tor Browser for Android 安裝。[^3]

**官方網站**直接給 APK 檔，前面兩個管道連不上時用它。

**GetTor** 是連官網都被封鎖時的最後手段，透過電子郵件或其他管道取得下載連結。

選哪一個取決於你的處境。平常在台灣，前兩個都可以，想避開 Google 帳號就用 F-Droid。所在地封鎖較嚴重時，Google Play 與 F-Droid 可能都連不上，往官方網站與 GetTor 找。

Tor Project 的簽章驗證說明只涵蓋 Windows、macOS 與 Linux，沒有 Android 的步驟[^4]。官方下載目錄替每個 APK 附了簽章檔（`.apk.asc`），熟悉桌面版驗證步驟的人可以在電腦上驗證。不熟悉的話，只從官方網站或 GetTor 給的連結下載，不要安裝別人轉傳的 APK。能用 F-Droid 或 Google Play 就用，那兩個管道的完整性由商店負責，直接下載 APK 是它們都連不上時的備案。

## 第一次啟動要處理的事

打開 Tor Browser for Android 之後會先連線。台灣對外連線受審查的程度低，多半直接連得上，不需要額外設定。

連不上的話，通常是網路端擋掉了 Tor。App 裡有 Connection Assist，也可以手動選橋接。哪一種橋接適合哪一種封鎖，寫在 [Tor Browser 進階設定](./tor-browser-advanced.md#連線Connection-Assist-與橋接)。

安全等級預設是 **Standard**。要提高到 **Safer** 或 **Safest** 之前，先看 [安全等級的說明](./tor-browser-advanced.md#安全等級Security-Level)，等級愈高，愈多網站會顯示不正常，值不值得取決於你在抗誰。

## iOS 只有 Onion Browser

!!! warning "iOS 上可能露出真實 IP 的情況"

    iOS 的瀏覽器都建立在 Apple 的 WebKit 上，部分連線會繞過 Tor，讓網站取得你的真實 IP 位址。敏感的瀏覽改用電腦，手邊沒有電腦時用 Android 版。EFF 也建議不要在 iOS 上用 Onion Browser 做高度敏感的瀏覽[^ssd-mobile]。

    - **使用 App 內建的 Tor 時**：網站可以透過 WebRTC（網頁視訊通話用的技術）取得你的真實 IP，影音也不會走 Tor。這是 WebKit 本身的限制，更新 App 不會消失。Onion Browser 的說明寫明搭配 Orbot 比較安全[^ob-faq]
    - **2026 年 8 月公開的 WebKit 漏洞**：網站可以繞過 Tor 取得你的 IP。Onion Browser 3.4.1 修正了其中一項，其餘依開發者的說明，在 Silver 與 Gold 安全等級會擋下[^ob-341][^webkit-leak]

    一定要用 iOS 時，照下面的順序設定：

    1. 把 iOS 與 Onion Browser 更新到最新版
    2. 安裝 Orbot（讓整支手機的連線都走 Tor 的 App），先在 Orbot 連上 Tor
    3. 第一次開啟 Onion Browser 時選擇使用 Orbot。之前選過內建的 Tor，到 App 的設定裡切換回 Orbot
    4. App 內的安全等級維持 Silver 或改成 Gold，不要用 Bronze。調高等級不能取代 Orbot
    5. Orbot 可能被 iOS 中止，每次開始瀏覽前先確認它仍在連線

    已遭利用的 iOS 漏洞整理在[作業系統與瀏覽器的已遭利用漏洞](../changelog/os-browsers.md)。

Onion Browser 在 App Store 上架，開源，貢獻者包含 Mike Tigas、Benjamin Erhart 與 Guardian Project。它不是 Tor Project 的官方產品。

- 一般網頁的流量走 Tor，可以開啟 `.onion` 位址，WebRTC 與影音例外（見上方）
- 指紋抗性做不到桌面版的程度。同一個網站在不同時間把你的瀏覽器指紋比對成同一人的機率，比在桌面版 Tor Browser 上高
- 更新節奏跟 Tor Project 的桌面版與 Android 版各自獨立

在 iOS 上只想讀一個 `.onion` 頁面，照上方的步驟設定好之後，Onion Browser 夠用。想在手機上維持一個不被關聯的身分，iOS 無法提供那個保證。

## 怎麼確認真的走在 Tor 上

裝好之後開 [check.torproject.org](https://check.torproject.org/){target="_blank"}。不是走 Tor 的時候，那一頁會直接寫著 Sorry. You are not using Tor.，並列出你的 IP。在 iOS 上，檢查通過只代表網頁本身走 Tor，不包含 WebRTC 與影音。

`.onion` 位址沒有憑證機構背書，已經有人用相似的位址架設釣魚網站。讀本站的 onion 版本時，在 Tor Browser（iOS 用 Onion Browser）的網址列自行輸入 `anoni.net/docs`，從這個 HTTPS 版頁尾「Tor：」後面取得位址，跟 onion 版的網址列逐字比對之後加入書籤，之後都從書籤進入。不要用 onion 版頁尾印的位址核對，因為仿冒的網站也可以印上自己的位址。三種閱讀方式的差別寫在 [你正在用哪一種方式閱讀](../about/how-you-are-reading.md)。

## 什麼時候該換成電腦

手機上的 Tor 適合臨時查閱與日常瀏覽。威脅模型落在記者或行動者那一端的時候，指紋抗性與作業系統層級的隔離都重要，需要桌面版的 Tor Browser 或 [Tails](./what-is-tails.md)。

## 用手機幫別人連上 Tor 是另一回事

自己讀 Tor 跟幫審查地區的人連上 Tor 是兩件事，後者用手機就能做。瀏覽器分頁版的 [Snowflake](https://anoni.net/join/tor-snowflake/){target="_blank"} 在手機上效果有限，分頁進到背景之後 Android 經常直接中斷 WebRTC 連線。另有獨立的 Snowflake Volunteer App，由葡萄牙的開發團隊 Bloco 製作，Tor Project 的部落格有介紹[^snowflake-app]。它用的是背景服務，可以設定只在 Wi-Fi 或只在充電時運作，那才是手機長期貢獻的做法。

## 接下來

裝好之後，設定的細節看 [Tor Browser 進階設定](./tor-browser-advanced.md)。想知道自己需要調到什麼程度，先回頭建立 [威脅模型](../basics/threat-model.md)。

## :material-chat-question: 一同瞭解

<div class="grid cards" markdown>

- [:material-chat-question: 什麼是 Tor](./what-is-tor.md)
- [:material-cog-outline: Tor Browser 進階設定](./tor-browser-advanced.md)
- [:material-routes: 你正在用哪一種方式閱讀](../about/how-you-are-reading.md)

</div>

## :fontawesome-solid-diagram-project: 下一步可參與的專案

<div class="grid cards" markdown>

- [:material-snowflake: Tor Snowflake 橋接點](https://anoni.net/join/tor-snowflake/){target="_blank"}
- [:material-server-network: Tor Relay 架設指南](https://anoni.net/join/setup-tor-relay/){target="_blank"}
- [:material-translate-variant: 中文化與文件翻譯](https://anoni.net/join/i18n/){target="_blank"}

</div>

[^1]: [Can I run Tor Browser on an iOS device?](https://support.torproject.org/tormobile/tormobile-3/){target="_blank"} - Tor Project Support。原文寫著 Apple requires browsers on iOS to use something called Webkit, which prevents Onion Browser from having the same privacy protections as Tor Browser。
[^2]: [Tor Browser for Android](https://support.torproject.org/mobile-tor/){target="_blank"} - Tor Project Support。原文列出 the Play Store, F-Droid, the Tor Project website and GetTor，系統需求是 Android 8.0 以上。
[^3]: [How do I install Tor Browser for Android from F-Droid?](https://support.torproject.org/tormobile/tormobile-7/){target="_blank"} - Tor Project Support，含加入 Guardian Project 儲存庫的完整流程。
[^4]: [How can I verify Tor Browser's signature?](https://support.torproject.org/tbb/how-to-verify-signature/){target="_blank"} - Tor Project Support，該頁只涵蓋 Windows、macOS 與 GNU/Linux。
[^ob-faq]: [FAQs](https://onionbrowser.com/faqs){target="_blank"} - Onion Browser，2026-12-28 查看，頁面沒有標示日期。
[^ob-341]: [Onion Browser 3.4.1](https://github.com/OnionBrowser/OnionBrowser/releases/tag/v3.4.1){target="_blank"} - Onion Browser，2026-08-11。
[^snowflake-app]: [Snowflake Volunteer](https://blog.torproject.org/snowflake-volunteer-standalone-app-to-help-people-bypass-censorship/){target="_blank"} - Tor Project Blog。
[^webkit-leak]: [Apple WebKit privacy leaks impact Tor, Psylo, and iCloud Private Relay](https://cyberinsider.com/apple-webkit-privacy-leaks-impact-tor-psylo-and-icloud-private-relay/){target="_blank"} - CyberInsider，2026-08-05。
[^ssd-mobile]: [How to: Use Tor on Android and iPhone](https://ssd.eff.org/module/how-to-use-tor-on-android-and-iphone){target="_blank"} - EFF Surveillance Self-Defense，頁首的提醒。

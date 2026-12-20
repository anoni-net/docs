---
title: Tor 更新日誌
description: Tor Browser 穩定版與 Alpha 測試通道各版本的中文重點整理，從上游 release notes 摘譯，寫明每一版帶進的 Firefox 安全修補與內建 tor 的變更。
icon: simple/torbrowser
digest:
  name: Tor Browser
  devices: [windows, mac, linux, android]
---

# :simple-torbrowser: Tor 更新日誌

[Tor Browser](../tools/what-is-tor.md) 的版本發布整理，從上游 release notes 條列摘譯。新版本永遠在最上面。本頁同時收錄穩定版與 Alpha 測試通道，Alpha 條目會在標題標注。

## 兩個發布通道

- <span class="chan-tag chan-tag--stable">穩定版</span>一般使用者用這個，版本號形如 16.0、15.0.26。
- <span class="chan-tag chan-tag--alpha">Alpha</span>僅供測試，可能含影響可用性、安全與隱私的錯誤，版本號帶 a（例如 16.0a10）。需要強匿名保護的人不要用。

Alpha 從 16.0a6（2026 年 5 月）起改以 Firefox beta 為基底，逐版小步 rebase。追的那條 beta 線在 7 月成為新的 Firefox ESR 153，所以 16.0a9 之後的版號標示又回到 esr，那是同一條線的延續，不是換回舊基底。穩定版幾乎每次發布都帶 Firefox 或 tor daemon 的安全修補，看到新版就更新即可。12 月起的 17.0 系列 Alpha 改以 Firefox 開發中的版本為基底，17.0a1 是 156.0a1，17.0a2 換到 158.0a1。Firefox 從 2026 年 9 月起改為兩週發布一次，Tor Browser 跟著改，穩定版的更新會比過去更密。

## Tor Browser 17.0a2（Alpha 測試通道）

> 2026-12-16 · [上游公告](https://blog.torproject.org/new-alpha-release-tor-browser-170a2/){target="_blank"}

- <span class="chan-tag chan-tag--alpha">Alpha</span>Alpha 通道僅供測試，一般使用者請繼續用穩定版（16.x）。
- Firefox 基底換到 158.0a1，Android 版的 GeckoView 同步（公告開頭的提醒沿用上一版的文字寫成 156.0a1，變更清單與內文寫的是 158.0a1）。公告同樣提醒，這個基底不是 Firefox 最新的版本，含有上游已經修掉的安全問題。
- Android 版第一次有電路顯示，而且已經畫得出多路徑（conflux）電路（tor-browser#44637），設計還沒定案。為了控制安裝檔的大小，Android 版沒有內建 GeoIP 資料庫，暫時顯示不出中繼所在的地區，Tor Project 正在規劃連上 Tor 網路之後再經由 Tor 下載。
- 安裝檔大小也影響了功能取捨。換到 158.0a1 之後 Android 版大了 2 MB 以上，超過 Google Play 的 100 MB 上限（tor-browser-build#41968），Tor Project 在建置時直接關掉 WebGPU（tor-browser#45581），光這一項就讓主程式庫小了 3.4 MB。WebGPU 容易被拿來做瀏覽器指紋，16.0 穩定版已經停用，公告寫明之後也不太可能開啟。Android 版的建置另外關掉了中繼功能（tor-browser-build#41970）。
- 內建的 tor 升到 0.4.9.18，OpenSSL 升至 3.5.10，NoScript 升至 13.6.40.90201984，Go 工具鏈升到 1.27.5。發布檔的簽章子金鑰維持 `022DA248432D2A0E0F54E65E316C1FACD62D07D9`，已用 17.0a2 的 `sha256sums-signed-build.txt.asc` 核對。

## Tor Browser 16.0.4

> 2026-12-08 · [上游公告](https://blog.torproject.org/new-release-tor-browser-1604/){target="_blank"}

- <span class="chan-tag chan-tag--stable">穩定版</span>主要帶進 Firefox 的安全修補，桌面版與 Android 版都更新到這一版。基底換到 153.9.0esr（tor-browser#45542），Android 版的 GeckoView 同步，另外從 Firefox 162 backport 安全修補（tor-browser#45549）。Mozilla 12 月 8 日的 ESR 153.9 公告列了 103 個 CVE，High 68 個、Moderate 24 個、Low 11 個。Mozilla 沒有標注任何一項已被實際利用，Tor Project 的公告也沒有提到。
- 內建的 tor 升到 12 月 2 日的 0.4.9.18，帶兩個 TROVE 編號，都在建置與加密設定這一層。TROVE-2026-074 是 tor 搭配 OpenSSL 4.x 時，指定的金鑰交換群組會整組被捨棄、改用 OpenSSL 的預設清單，這個問題只發生在 OpenSSL 4.x，Tor Browser 內建的是 OpenSSL 3.5。TROVE-2026-076 是用舊版 autoconf 產生的建置腳本可能誤判，編譯時沒有套用 `-fPIE` 這類強化選項，Linux 版的建置環境跟著改用 autoconf 2.70（tor-browser-build#41951）。
- 同一版 tor 對用戶端另有一項 onion 位址的修正。v3 位址裡標示的版本現在一定要是 3，否則有人可以發出同一個位址的多個變體，日後用來分辨是哪一位使用者造訪（bug 41497）。
- OpenSSL 升至 3.5.10，NoScript 升至 13.6.40.1984，Android 版的 Zstandard 升到 1.6.0。發布檔的簽章子金鑰維持 `022DA248432D2A0E0F54E65E316C1FACD62D07D9`，已用 16.0.4 的 `sha256sums-signed-build.txt.asc` 核對。

## Tor Browser 17.0a1（Alpha 測試通道）

> 2026-12-02 · [上游公告](https://blog.torproject.org/new-alpha-release-tor-browser-170a1/){target="_blank"}

- <span class="chan-tag chan-tag--alpha">Alpha</span>Alpha 通道僅供測試，一般使用者請繼續用穩定版（16.x）。17.0 系列的第一個 Alpha，距離上一個 Alpha 16.0a14 隔了一個半月。
- Firefox 基底換到 156.0a1，Android 版的 GeckoView 同步。公告寫明 156.0a1 不是 Firefox 最新的版本，含有上游已經修掉的已知錯誤，其中也有安全問題。Tor Project 選擇先發這個過渡版本，及早找出功能退化，同時讓新的開發進度可以開始測試。
- 桌面版有三項跟隱私相關的調整。16.0 新增的「視窗標題一律顯示 Tor Browser」在這個 Alpha 改成預設開啟（tor-browser#45213），tor 控制埠的 cookie 驗證不再預設開啟（tor-browser-build#40999），網頁提供 onion 版本時，網址列的提示不必等整頁載入完才出現（tor-browser#40100）。
- 內建的橋接清單改從 Tor Project 的橋接發放系統 rdsys 取得（tor-browser-build#41895）。Android 版關掉 Firefox 內建的 IP 保護功能（tor-browser#45365），並啟用新的整合式網站資訊面板（tor-browser#45181）。
- 內建的 tor 是 0.4.9.17，NoScript 升至 13.6.38.91001984，zlib 升到 1.4，Go 工具鏈升到 1.27.4。發布檔的簽章子金鑰維持 `022DA248432D2A0E0F54E65E316C1FACD62D07D9`，已用 17.0a1 的 `sha256sums-signed-build.txt.asc` 核對。

## Tor Browser 16.0.3

> 2026-11-24 · [上游公告](https://blog.torproject.org/new-release-tor-browser-1603/){target="_blank"}

- <span class="chan-tag chan-tag--stable">穩定版</span>主要帶進 Firefox 的安全修補，桌面版與 Android 版都更新到這一版。基底換到 153.8.0esr（tor-browser#45494），Android 版的 GeckoView 同步，另外從 Firefox 161 backport 安全修補（tor-browser#45499）。Mozilla 11 月 24 日的 ESR 153.8 公告列了 85 個 CVE，High 54 個、Moderate 19 個、Low 12 個。Mozilla 沒有標注任何一項已被實際利用，Tor Project 的公告也沒有提到。
- 公告的變更清單另列了四項 Tor Browser 自己的修補，公告沒有說明影響範圍。兩項標了 (H1)，都跟網頁的背景執行緒（worker）有關。一項是 SharedWorker 載入時的重新導向沒有被追蹤（tor-browser#45429），另一項是從 `blob:` 上層頁面建立的巢狀 worker 有傳遞上的問題（tor-browser#45432）。另外兩項是防範 xray 包裝層以外的執行環境竄改（tor-browser#45472），以及 worker 在靜態匯入之前就要套用修補（tor-browser#45428）。
- Windows 版另修一項，特定寫法的 Windows 路徑可以繞過防止網頁藉事件探測本機檔案的保護（tor-browser#45473）。
- 內建的 tor 升到 11 月 13 日的 0.4.9.17，那是主要影響中繼的緊急釋出，用戶端這一側有 RESOLVED 資料元與串流隔離兩項修正。NoScript 升至 13.6.39.1984，建置環境的 apt 套用安全更新（tor-browser-build#41910），Go 升到 1.26.11。
- 用 Android 版的人會從 16.0.2 升上來，桌面版從 16.0.1 升上來，兩邊在這一版重新同步。簽章子金鑰維持 `022DA248432D2A0E0F54E65E316C1FACD62D07D9`，已用 16.0.3 的 `sha256sums-signed-build.txt.asc` 核對。截至 11 月 25 日，Alpha 通道仍停在 10 月 15 日的 16.0a14。

## Tor Browser 16.0.1

> 2026-11-10 · [上游公告](https://blog.torproject.org/new-release-tor-browser-1601/){target="_blank"}

- <span class="chan-tag chan-tag--stable">穩定版</span>16.0 之後的第一個維護版，主要帶進 Firefox 的安全修補。桌面版的基底換到 153.7.0esr（tor-browser#45439），Android 版的 GeckoView 同步，另外從 Firefox 160 backport 安全修補（tor-browser#45442）。Mozilla 11 月 10 日的 ESR 153.7 公告列了 81 個 CVE，High 51 個、Moderate 21 個、Low 9 個。Mozilla 沒有標注任何一項已被實際利用，Tor Project 的公告也沒有提到。
- Mozilla 在 11 月 24 日把其中一項（WebRender 的 use-after-free，CVE-2026-124906）從 High 調降為 Moderate，修訂後是 High 50 個、Moderate 22 個，總數不變。
- 內建的 tor 升到 11 月 4 日的 0.4.9.16。那是只影響目錄權威的緊急釋出，處理 0.4.9.15 新規定的協定版本讓舊版用戶端直接結束執行的問題。瀏覽器這一側多的是重新產生的備援目錄清單。
- NoScript 升至 13.6.38.1984，zlib 升到 1.4。Android 的簽署流程改用新版的 apksigner（tor-browser-build#41814、tor-browser-build#41912），沒有介面與行為上的變更。
- 內建的 lyrebird 也升到 0.10.0（tor-browser-build#41911），Snowflake 用戶端跟著換到 2.15.3，公告與變更清單都沒有列出這項升級。
- 發布檔的簽章子金鑰維持 `022DA248432D2A0E0F54E65E316C1FACD62D07D9`，已用 16.0.1 的 `sha256sums-signed-build.txt.asc` 核對。16.0 公告預告的新電路顯示要先在 Alpha 推出，截至 11 月 14 日 Alpha 通道仍停在 10 月 15 日的 16.0a14。
- Android 版在同一天另發 [16.0.2](https://blog.torproject.org/new-release-tor-browser-1602/){target="_blank"}，只有 Android。16.0.1 的 Android 版內建的 tor 在建置時連結到動態的 zlib 函式庫，執行時會異常結束（tor-browser-build#41919），16.0.2 只修這一項，沒有其他變更。用 Android 版的人要確認版本是 16.0.2，桌面版維持 16.0.1。16.0.2 的簽章子金鑰同樣是上面那一把，已用 `sha256sums-signed-build.txt.asc` 核對。

## Tor Browser 16.0

> 2026-10-29 · [上游公告](https://blog.torproject.org/new-release-tor-browser-160/){target="_blank"}

- <span class="chan-tag chan-tag--stable">穩定版</span>新的大版本，也是第一個以 Firefox ESR 153 為基底的穩定版。桌面版換到 153.6.0esr，Android 版的 GeckoView 同步。ESR 153.6 在 10 月 27 日修了 145 個問題，內建的 tor 也升到 10 月 28 日的安全釋出 0.4.9.15。公告沒有提到已被實際利用的問題。
- 換基底時 Tor Project 照例做了年度的 ESR 轉換稽核，檢查 Firefox 這一年的變更有沒有影響隱私與安全，處理了超過 270 張 Bugzilla 工單。結果之一是停用還沒稽核的 WebGPU（tor-browser#44763）、隱藏或關閉 AI 相關的設定與功能，並移除或關閉幾項可能被用來做瀏覽器指紋的功能。
- 桌面版的設定頁跟著 Firefox 6 月的改版全面重整。原本的「一般」頁拆成外觀、下載、分頁與瀏覽、無障礙、語言幾頁，連線與安全等級兩頁用新元件重做。啟用後可能損害隱私或讓瀏覽器更容易被辨識的設定，有的被隱藏，有的加上明確的警告。既有的偏好設定都會保留，找不到的項目可以用設定頁頂端的搜尋。
- 設定的隱私與安全底下新增一個選項，開啟後所有視窗標題一律顯示「Tor Browser」。電腦上的其他程式不需要特別權限就能讀取視窗標題，也就是你正在看的網頁標題。選項目前預設關閉，Tor Project 還沒評估完它對螢幕閱讀器等輔助工具的影響，歡迎試用並回報問題。要更完整地防範同一台電腦上的其他程式，公告建議改用 Tails。
- 內建的使用手冊（about:manual）換成新版支援網站的內容，桌面版一樣可以離線閱讀，無法連上 Tor 網路時查問題特別有用。
- 平台支援有幾項變動。Linux 新增 64 位元 ARM（AArch64）的正式版，例如樹莓派或裝了 Linux 的 Apple Silicon Mac，原本為此改用 Alpha 的人可以換回穩定版。32 位元 x86 的 Linux 跟著 Firefox 停止支援，公告寫明這個平台現在每天大約只有 200 次更新檢查。Android 也移除了 32 位元 x86 的版本（tor-browser-build#41573），Windows 的 32 位元版仍有提供。
- Android 版有大片介面換成 Material Design 3，密碼管理、匯入書籤等功能被移除，NoScript 改為一律啟用。
- onion 網站相關的調整有兩項。使用自簽憑證的 onion 網站會顯示安全例外的警告與按鈕（tor-browser#42065），Location.ancestorOrigins 也不再回傳 onion 網站的來源（tor-browser#44801）。
- NoScript 升至 13.6.37.1984，Go 工具鏈升到 1.26.10。發布檔的簽章子金鑰維持 `022DA248432D2A0E0F54E65E316C1FACD62D07D9`，已用 16.0 的 `sha256sums-signed-build.txt.asc` 核對。
- 公告預告之後會在 Alpha 推出新的電路顯示，可以畫出多路徑（conflux）電路，Android 版也會第一次有電路顯示。

## Tor Browser 15.0.26

> 2026-10-21 · [上游公告](https://blog.torproject.org/new-release-tor-browser-15026/){target="_blank"}

- <span class="chan-tag chan-tag--stable">穩定版</span>這一版只有一項變更，更新內建的 CA 中繼憑證清單與其他設定資料（tor-browser#45397），擋下 eMudhra 遭到盜用的中繼憑證。Firefox 158.0.1 修的是同一個問題（CVE-2026-113470），上游沒有提到已被實際利用。
- Firefox ESR 140 沒有對應的新版，這一項由 Tor Project 自己帶進來。工單把它標成高影響的安全問題，也評估過直接改發 16.0 穩定版。
- 公告提醒，更新後第一次啟動時，更新過的憑證撤銷資料庫可能要幾分鐘才建好。
- 其餘元件跟 15.0.25 相同，發布檔的簽章子金鑰仍是 `022DA248432D2A0E0F54E65E316C1FACD62D07D9`。

## Tor Browser 16.0a14（Alpha 測試通道）

> 2026-10-15 · [上游公告](https://blog.torproject.org/new-alpha-release-tor-browser-160a14/){target="_blank"}

- <span class="chan-tag chan-tag--alpha">Alpha</span>Alpha 通道僅供測試，一般使用者請繼續用穩定版（15.x）。
- Firefox 基底 rebase 至 153.5.0esr（tor-browser#45380），並從 Firefox 158 backport 安全修補（tor-browser#45382），Android 版 GeckoView 同步。內建的 tor daemon 升到 0.4.9.14，NoScript 升至 13.6.36.90201984。
- 內建的 lyrebird 升到 0.9.0（tor-browser-build#41896），在 Tor Browser 連線設定裡開了代理的人，Snowflake 會改走那個代理。Go 工具鏈升到 1.26.9。
- 這一版其餘的項目都在建置流程，沒有介面與行為上的變更。發布檔的簽章子金鑰維持 `022DA248432D2A0E0F54E65E316C1FACD62D07D9`。

## Tor Browser 15.0.25

> 2026-10-12 · [上游公告](https://blog.torproject.org/new-release-tor-browser-15025/){target="_blank"}

- <span class="chan-tag chan-tag--stable">穩定版</span>內建的 tor daemon 升到 0.4.9.14。那是 10 月 7 日的安全釋出，修了三個 TROVE 編號與一個讓中繼崩潰的 conflux 錯誤。上游沒有提到已被實際利用。
- 從 Firefox 158 backport 安全修補（tor-browser#45382），Firefox 基底維持 140.17.0esr。Firefox ESR 140 在 9 月 29 日的 140.17 之後就沒有新版，Mozilla 10 月 13 日那一輪只發了 153.5 與 115.43，所以這一版的 Firefox 修補全部靠 Tor Project 自己 backport，要等 16.0 穩定版才會換到 153 的基底。
- 內建的 OpenSSL 升至 3.5.9，Alpha 16.0a13 先帶進的那一批修補，穩定版到這一版才跟上。NoScript 升至 13.6.36.1984。
- Windows 的簽章問題解決了。建置流程改用新的簽章憑證（tor-browser-build#41890），實測 15.0.25 的 Windows 安裝檔由 DigiCert 換發給 The Tor Project 的 EV 憑證簽署，有效期間從 2026 年 9 月 30 日到 2028 年 1 月 1 日。下載頁的 Windows 版本也從 15.0.20 跟上到 15.0.25，全新安裝不必再經過憑證過期的警告。
- 發布檔的 GPG 簽章子金鑰跟 15.0.24 相同，是 `022DA248432D2A0E0F54E65E316C1FACD62D07D9`。

## Tor Browser 16.0a13（Alpha 測試通道）

> 2026-10-01 · [上游公告](https://blog.torproject.org/new-alpha-release-tor-browser-160a13/){target="_blank"}

- <span class="chan-tag chan-tag--alpha">Alpha</span>Alpha 通道僅供測試，一般使用者請繼續用穩定版（15.x）。
- Firefox 基底 rebase 至 153.4.0esr（tor-browser#45359），並從 Firefox 157 backport 安全修補（tor-browser#45366），Android 版 GeckoView 同步。內建的 tor daemon 升到 0.4.9.13，NoScript 升至 13.6.34.90101984。
- 內建的 OpenSSL 升至 3.5.9，涵蓋 OpenSSL 9 月 29 日公告裡影響 3.5 系列的 13 個問題（公告共 14 個，另一個只影響 4.0），評為 High 的那一項在 DTLS。穩定版 15.0.24 的更新紀錄裡沒有這一項。
- 停用略過 proxy 解析的捷徑（tor-browser#45333），Reporting API 維持停用（tor-browser#45080），並停用 Firefox 封鎖有害擴充套件網址的機制（tor-browser#44815）。更新紀錄沒有說明這幾項的理由。
- 跟穩定版 15.0.24 同一批的兩項：NoScript 解析網站時把 onion 別名算進去（tor-browser#45368），以及內容修補的 CharacterData 與 Range 攔截點（tor-browser#45371）。
- 桌面版連到自簽憑證的 onion 服務時，錯誤頁隱藏驗證器與相關錯誤（tor-browser#45343）。onion 網站錯誤頁點「Learn more…」會崩潰的問題修掉了（tor-browser#45346），語言偏好的自訂移植到新版設定介面（tor-browser#45360）。
- Android 版在功能穩定之前停用匯入書籤（tor-browser#45363），分享選取文字只能用一次的問題也修好了（Bug 40627）。
- Alpha 從這一版起實際改用新的 GPG 子金鑰簽署（tor-browser-build#41847），實測發布檔的簽章是 `022DA248432D2A0E0F54E65E316C1FACD62D07D9`，跟穩定版 15.0.24 相同。
- Windows 版的建置流程改用新的簽章憑證（tor-browser-build#41890）。公告沒有說明 Windows 安裝包的簽章警告是否已經解決。

## Tor Browser 15.0.24

> 2026-09-29 · [上游公告](https://blog.torproject.org/new-release-tor-browser-15024/){target="_blank"}

- <span class="chan-tag chan-tag--stable">穩定版</span>內建的 tor daemon 升到 0.4.9.13。那是 9 月 23 日的安全釋出，一次修了十個 TROVE 編號，其中 TROVE-2026-053 讓惡意的 onion 服務或 HSDir 有機會打破第一方隔離。用瀏覽器上 Tor 的人裝這一版就涵蓋了。
- Firefox 基底升至 140.17.0esr，並從 Firefox 157 backport 安全修補（tor-browser#45358、tor-browser#45366），Android 版 GeckoView 同步。NoScript 升至 13.6.35.1984。
- NoScript 解析網站時改成把 onion 別名算進去（tor-browser#45368）。onion 別名是 Tor Browser 內建的 `.tor.onion` 好記名稱，目前收錄的是新聞網站的 SecureDrop 位址（形如 `*.securedrop.tor.onion`），對應到真正的 .onion 位址。另一項替內容修補補上 CharacterData 與 Range 插入的攔截點（tor-browser#45371）。
- 發布檔從這一版起改用新的 GPG 子金鑰簽署（tor-browser-build#41847），子金鑰指紋是 `022DA248432D2A0E0F54E65E316C1FACD62D07D9`。用 gpg 自行驗證下載的人，本機舊的 keyring 裡沒有這把子金鑰，可能需要先更新 Tor Browser 開發者的公鑰（主金鑰 `EF6E286DDA85EA2A4BA7DE684E2C6E8793298290`）。
- Windows 的簽章問題維持原狀，下載頁的 Windows 版本仍停在 15.0.20，靠自動更新把人帶到新版。要直接安裝新版的人可以從[發布目錄](https://dist.torproject.org/torbrowser/15.0.24/){target="_blank"}取得，過程中會看到憑證過期的警告。
- 32 位元 Linux 的版本過期提示這一版仍列在更新紀錄裡（tor-browser#44996）。那個項目標的是 15.0 系列的最後一版，哪一版真的收尾要等 16.0 穩定版接手才知道。

## Tor Browser 16.0a12（Alpha 測試通道）

> 2026-09-22 · [上游公告](https://blog.torproject.org/new-alpha-release-tor-browser-160a12/){target="_blank"}

- <span class="chan-tag chan-tag--alpha">Alpha</span>Alpha 通道僅供測試，一般使用者請繼續用穩定版（15.x）。
- Firefox 基底 rebase 至 153.3.0esr（tor-browser#45304），Android 版 GeckoView 同步，並從 Firefox 156 backport 安全修補（tor-browser#45299），與穩定版 15.0.23 是同一批。
- 內建的 tor daemon 更新到 0.4.9.12，NoScript 升至 13.6.33.90101984。隔天發布的 tor 0.4.9.13 還沒有包進來。
- 桌面版連到使用自簽憑證的 onion 服務時，改成顯示安全例外的警告與按鈕（tor-browser#42065）。WebXR 明確停用（tor-browser#45278），工具列的分享按鈕也關掉（tor-browser#45133）。
- 建置設定加上 `--disable-proxy-direct-failover`（tor-browser#45336），拿掉 proxy 失效時改走直連的後備路徑。
- Android 版移除「密碼」相關介面（tor-browser#44548），完全停用搜尋建議（tor-browser#45269），並修好 `about:config` 無法開啟的問題（tor-browser#45280）。
- 更新紀錄列了 Alpha 改用新 GPG 子金鑰簽署的項目（tor-browser-build#41846），不過 16.0a12 的發布檔實際上仍是舊子金鑰（`CAAE408AEBE2288E96FC5D5E157432CF78A65729`）簽的。新子金鑰從穩定版 15.0.24 開始使用。
- Windows 的安裝包簽章問題還沒解決，DigiCert EV 憑證仍在換發。全新安裝 16.0a11 或 16.0a12 會跳出 bad signature 警告，上游建議先裝 16.0a10，再讓自動更新帶到最新版。

## Tor Browser 15.0.23

> 2026-09-15 · [上游公告](https://blog.torproject.org/new-release-tor-browser-15023/){target="_blank"}

- <span class="chan-tag chan-tag--stable">穩定版</span>兩個重點修補都打在安全等級上，調到 Safer 的瀏覽器仍然執行得了 WebAssembly。靠安全等級擋掉指令碼與 WebAssembly 的人優先更新。
- 一個出在 SharedWorker 的身分比對（tor-browser#45296），一個出在缺少 `setHTMLUnsafe` 的攔截點，留下一個永久帶有 WebAssembly 能力的子環境（child realm）（tor-browser#45297）。Safer 等級原本會關掉 WebAssembly，這兩項讓關掉的效果被繞過。
- 上游在那兩項前面標了 `(H1)`。同樣的標記出現在 15.0.4 修掉的「Safest 模式下經 data URI 執行指令碼」，兩次都是安全等級本身被繞過。
- Firefox 基底升至 140.16.0esr，並從 Firefox 156 backport 安全修補（tor-browser#45299、tor-browser#45303），Android 版 GeckoView 同步。NoScript 升至 13.6.33.1984。
- Windows 使用者另有一個簽章問題要知道。簽安裝包用的 DigiCert EV 憑證 9 月 1 日到期，換發還沒完成，全新安裝 15.0.21 與 15.0.22 會跳出 bad signature 的警告。下載頁的 Windows 版本因此暫時停在 15.0.20，靠自動更新把人帶到新版，自動更新用的是另一把金鑰，不受這件事影響。要直接安裝新版的人可以從[發布目錄](https://dist.torproject.org/torbrowser/15.0.23/){target="_blank"}取得，過程中會看到憑證過期的警告。
- 32 位元 Linux 的提示再次改成版本過期訊息，追蹤項目標的是 15.0 系列的最後一版（tor-browser#44996）。15.0.21 那則引過同一個項目，後來仍然發了 15.0.22 與 15.0.23，哪一版真的收尾要等 16.0 穩定版接手才算數。

## Tor Browser 15.0.22

> 2026-09-09 · [上游公告](https://blog.torproject.org/new-release-tor-browser-15022/){target="_blank"}

- <span class="chan-tag chan-tag--stable">穩定版</span>整版只有一項變更，把內建的 tor daemon 更新到 0.4.9.12。那是一次帶七個 TROVE 編號的安全釋出，上游用的字是強烈建議盡快升級，看到更新提示就裝。
- 0.4.9.12 修掉的問題有幾個從用戶端這一側就構成風險：惡意的目錄快取可以讓瀏覽器誤判某些中繼不可用，設了 `AutomapHostsOnResolve` 時有 use-after-free，共識差異檔原本沒有大小上限而可以被用來耗盡記憶體。逐條列在上游的 [ChangeLog](https://gitlab.torproject.org/tpo/core/tor/-/blob/tor-0.4.9.12/ChangeLog){target="_blank"}。
- 上一則 15.0.21 引的上游追蹤項目寫那是 15.0 系列的最後一版，實際上 15.0.22 仍以 15.0.x 發出，帶的就是這個 tor 安全修補。

## Tor Browser 16.0a11（Alpha 測試通道）

> 2026-09-02 · [上游公告](https://blog.torproject.org/new-alpha-release-tor-browser-160a11/){target="_blank"}

- <span class="chan-tag chan-tag--alpha">Alpha</span>Alpha 通道僅供測試，一般使用者請繼續用穩定版（15.x）。
- Firefox 基底 rebase 至 153.2.0esr（tor-browser#45254），Android 版 GeckoView 同步，並從 Firefox 155 backport 安全修補（tor-browser#45259）。
- Android 版一律啟用本機網路存取（Local Network Access，LNA）限制，作為深度防禦（tor-browser#44155）。開啟後網頁不能直接連向區域網路或本機位址，少掉一條探測同一個網路內其他裝置的路。
- TorConnect 的重導改由父行程處理（tor-browser#45264），與穩定版 15.0.21 是同一項修正。
- 建置流程改從 gcc.gnu.org 取得 GCC 原始碼（tor-browser-build#41860），建置工具鏈的 Go 升至 1.26.8。

## Tor Browser 15.0.21

> 2026-09-01 · [上游公告](https://blog.torproject.org/new-release-tor-browser-15021/){target="_blank"}

- <span class="chan-tag chan-tag--stable">穩定版</span>以 Firefox 安全修補為主的小版本。
- Firefox 基底 rebase 至 140.15.0esr（tor-browser#45253），Android 版 GeckoView 同步，並從 Firefox 155 backport 安全修補（tor-browser#45259）。
- 修好在非隱私瀏覽模式啟動瀏覽器時 `about:torconnect` 不顯示的問題（tor-browser#45223）。TorConnect 的重導改由父行程處理（tor-browser#45264）。
- NoScript 升至 13.6.32.1984，OpenSSL 升至 3.5.8，建置工具鏈的 Go 升至 1.25.14。
- 上游把 32 位元 Linux 的提示改成版本過期訊息，追蹤項目寫明這是 15.0 系列的最後一版（tor-browser#44996）。16.0 穩定版依 16.0a9 公告的規劃在 9 月接手，還在 15.x 的人可以準備換過去。

## Tor Browser 16.0a10（Alpha 測試通道）

> 2026-08-27 · [上游公告](https://blog.torproject.org/new-alpha-release-tor-browser-160a10/){target="_blank"}

- <span class="chan-tag chan-tag--alpha">Alpha</span>Alpha 通道僅供測試，一般使用者請繼續用穩定版（15.x）。
- 新增「使用通用視窗標題」選項，在設定的隱私與安全性、進階設定、防範第三方應用程式那一組，開啟後所有視窗標題一律顯示 Tor Browser Alpha。視窗標題預設跟著網頁的 title 變動，作業系統與其他程式不需特殊權限就讀得到，可以當成側錄瀏覽紀錄的旁通道。此功能已上游進 Firefox，一般 Firefox 使用者可在 `about:config` 把 `privacy.exposeContentTitleInWindow` 與 `privacy.exposeContentTitleInWindow.pbm` 設為 false。官方原本希望 16.0 穩定版就預設開啟，顧慮無障礙軟體與非標準桌面環境的相容性，改為先開放測試。
- 桌面版內建手冊改版，把更新過的官方說明內容包進瀏覽器取代舊版手冊，網址列輸入 `about:manual` 可直接開啟，介面上的「Learn more」也都指向新版。
- 設定頁改用 Mozilla 的新版 `about:preferences` 設計並預設啟用，連線、letterboxing、安全性等級等自訂項目都已搬到新版面。
- Firefox 基底 rebase 至 153.1.0esr（tor-browser#45205），並從 Firefox 154 backport 安全修補（tor-browser#45219）。
- 停用以語系為基礎的字型規則，作為瀏覽器指紋的深度防禦（tor-browser#44257）。
- NoScript 升至 13.6.31.90301984，OpenSSL 升至 3.5.8。
- tor daemon 崩潰時，`about:torconnect` 會顯示錯誤訊息（tor-browser#43570）。橋接連線失敗時也會更新橋接設定的顯示（tor-browser#43939）。

## Tor Browser 15.0.20

> 2026-08-18 · [上游公告](https://blog.torproject.org/new-release-tor-browser-15020/){target="_blank"}

- <span class="chan-tag chan-tag--stable">穩定版</span>以 Firefox 安全修補為主的小版本。
- Firefox 基底 rebase 至 140.14.0esr（tor-browser#45204），桌面版與 Android 版 GeckoView 同步升至 140.14.0esr。
- 從 Firefox 154 backport 安全修補（tor-browser#45219）。
- libevent 升至 2.1.13（tor-browser-build#41839）。
- 建置工具鏈的 Go 升至 1.25.13（Windows、Linux、Android）。
- 更新建置流程的 torbrowser.gpg keyring，加入新子金鑰並調整主金鑰到期日（tor-browser-build#41850）。

## Tor Browser 16.0a9（Alpha 測試通道）

> 2026-07-23 · [上游公告](https://blog.torproject.org/new-alpha-release-tor-browser-160a9/){target="_blank"}

- <span class="chan-tag chan-tag--alpha">Alpha</span>Alpha 通道僅供測試，一般使用者請繼續用穩定版（15.x）。
- Firefox 基底來到 153.0esr，Android 版 GeckoView 同步（tor-browser#45101）。上游公告寫的「前一版為 140.0esr」是拿穩定版線來比，前一個 Alpha 是 152.0a1，這一輪是追了半年的 beta 線正式成為新 ESR。
- 官方說明這套持續追 beta 的做法會延續到 17.0 Alpha，取代過去一次跳過整年版本的舊模式，目標讓 16.0 穩定版於 9 月提前發布。
- NoScript 升至 13.6.30.90201984，建置工具鏈的 Go 升至 1.26.5，libevent 升至 2.1.13。
- 追蹤用途的相依套件僅剩 Mozilla Telemetry（預設停用）。
- 已知問題：部分畫面仍殘留 Firefox 品牌圖示。Android 版網址列圖示目前一律顯示「不安全」，需手動點擊查驗證書。

## Tor Browser 15.0.19

> 2026-07-21 · [上游公告](https://blog.torproject.org/new-release-tor-browser-15019/){target="_blank"}

- <span class="chan-tag chan-tag--stable">穩定版</span>以 Firefox 安全修補為主的小版本，帶入來自 Firefox 的重要安全更新。
- Firefox 基底 rebase 至 140.13.0esr（tor-browser#45117），桌面版與 Android 版 GeckoView 同步升至 140.13.0esr。
- 從 Firefox 153 backport 安全修補（tor-browser#45124）。
- NoScript 升至 13.6.31.1984。
- 還原先前 Funding the Commons 相關的實作變更（tor-browser#44748）。

## Tor Browser 15.0.18

> 2026-07-14 · [上游公告](https://blog.torproject.org/new-release-tor-browser-15018/){target="_blank"}

- <span class="chan-tag chan-tag--stable">穩定版</span>以 Firefox 安全修補為主的小版本。
- Firefox 基底維持 140.12.0esr，改以 cherry-pick 帶入 firefox/esr140 分支的後續修補（tor-browser#45111），未做 rebase。
- NoScript 升至 13.6.30.1984。
- 建置工具鏈的 Go 升至 1.25.12（Windows、Linux、Android）。
- 建置流程更新 boklm 的 GPG 子金鑰（tor-browser-build#41821）。

## Tor Browser 16.0a8（Alpha 測試通道）

> 2026-07-02 · [上游公告](https://blog.torproject.org/new-alpha-release-tor-browser-160a8/){target="_blank"}

- <span class="chan-tag chan-tag--alpha">Alpha</span>Alpha 通道僅供測試，可能含影響可用性、安全與隱私的錯誤，一般使用者請繼續用穩定版（15.x）。
- 重要的 Firefox 安全更新，rebase 至 Firefox 152.0a1（前一個 Alpha 16.0a7 為 151.0a1）。
- Android 版 GeckoView 同步升至 152.0a1。
- tor 用戶端升至 0.4.9.11。
- NoScript 升至 13.6.25.90301984。
- OpenSSL 升至 3.5.7。
- 建置工具鏈的 Go 升至 1.26.4。
- 修補跨站 oracle 漏洞，Safer Mode 下拒絕 worklet。
- 16.0 系列停用 XSLT。
- 桌面版停用 IP Protection，並修正 letterboxing 背景顯示與 Firefox 152 rebase 後的多項 regression。
- Android 版在 Tor connection assist 加入常用地區、移除預設瀏覽器功能，omni.ja 改用 xz 壓縮。

## Tor Browser 15.0.17

> 2026-06-28 · [上游公告](https://blog.torproject.org/new-release-tor-browser-15017/){target="_blank"}

- <span class="chan-tag chan-tag--stable">穩定版</span>以 tor 安全更新為主的小版本，未變動 Firefox 基底。
- tor 用戶端升至 0.4.9.11。
- NoScript 升至 13.6.25.1984。
- 建置流程更新 boklm 的 GPG 子金鑰與 morgan 的續期金鑰（tor-browser-build#41821、#41827）。

## Tor Browser 15.0.16

> 2026-06-17 · [上游公告](https://blog.torproject.org/new-release-tor-browser-15016/){target="_blank"}

- <span class="chan-tag chan-tag--stable">穩定版</span>重要的 Firefox 安全更新。
- rebase 至 Firefox 140.12.0esr（tor-browser#45046），並 backport 自 Firefox 152 的安全修補（tor-browser#45054）。
- Android 版 GeckoView 同步升至 140.12.0esr。
- NoScript 升至 13.6.24.1984，修正前一版 13.6.19.902 在 DocStartInjection 上的 regression（tor-browser#45044）。
- OpenSSL 升至 3.5.7。
- 簽章流程移除對 tor daemon 的依賴（tor-browser-build#41802）。
- 建置工具鏈的 Go 升至 1.25.11。

## Tor Browser 15.0.15

> 2026-06-03 · [上游公告](https://blog.torproject.org/new-release-tor-browser-15015/){target="_blank"}

- <span class="chan-tag chan-tag--stable">穩定版</span>tor daemon 重要安全更新，並修正部分審查規避問題。
- tor 用戶端升至 0.4.9.9。
- NoScript 升至 13.6.20.1984。
- Moat 模組支援設定多組 (front, reflector) domain fronting 配對（tor-browser#42436）。
- 修正桌面版（Windows、macOS、Linux）Captcha 無法運作的問題（tor-browser#44997）。
- 通知 Linux i686 使用者不再提供更新（tor-browser#44886，backport #44361）。

## Tor Browser 16.0a7（Alpha 測試通道）

> 2026-06-03 · [dist 目錄](https://dist.torproject.org/torbrowser/16.0a7/){target="_blank"}

- <span class="chan-tag chan-tag--alpha">Alpha</span>Alpha 通道僅供測試，可能含影響可用性、安全與隱私的錯誤，一般使用者請繼續用穩定版（15.x）。
- 已在 dist 釋出二進位檔，官方部落格尚未發布對應公告。
- 改以 Firefox 151.0a1 為基底（前一個 Alpha 16.0a6 為 150.0a1）。

## Tor Browser 15.0.14

> 2026-05-19 · [上游公告](https://blog.torproject.org/new-release-tor-browser-15014/){target="_blank"}

- <span class="chan-tag chan-tag--stable">穩定版</span>重要 Firefox 安全更新，backport 自 Firefox 151 的修補（tor-browser#44958）。
- rebase 至 Firefox 140.11.0esr。
- Android 版 GeckoView 同步升至 140.11.0esr。
- 建置工具鏈的 Go 升至 1.25.10。

## Tor Browser 15.0.13

> 2026-05-08 · [上游公告](https://blog.torproject.org/new-release-tor-browser-15013/){target="_blank"}

- <span class="chan-tag chan-tag--stable">穩定版</span>tor 用戶端升至 0.4.9.8。
- NoScript 升至 13.6.19.1984。

## Tor Browser 16.0a6（Alpha 測試通道）

> 2026-05-07 · [上游公告](https://blog.torproject.org/new-alpha-release-tor-browser-160a6/){target="_blank"}

- <span class="chan-tag chan-tag--alpha">Alpha</span>Alpha 通道僅供測試，可能含影響可用性、安全與隱私的錯誤，一般使用者請繼續用穩定版（15.x）。
- 自此版起，Tor Browser Alpha 改以 Firefox beta 通道（150.0a1）為基底，過去是以 Firefox ESR 為基底。
- tor 用戶端升至 0.4.9.7。
- NoScript 升至 13.6.18.90101984。
- OpenSSL 升至 3.5.6。
- 預設橋接設定中的 Snowflake STUN 伺服器清單更新至 2026 版。
- Linux i686 使用者會收到「不再提供更新」的通知。
- Android 版 GeckoView 同步升至 150.0a1。

## Tor Browser 15.0.12

> 2026-05-07 · [上游公告](https://blog.torproject.org/new-release-tor-browser-15012/){target="_blank"}

- <span class="chan-tag chan-tag--stable">穩定版</span>重要 Firefox 安全更新（rebase 至 Firefox 140.10.2esr）。
- tor 用戶端升至 0.4.9.7。
- Android 版 GeckoView 同步升至 140.10.2esr。
- 桌面與 Android 版加入 Funding the Commons 整合（tor-browser#44746、#44747）。

## Tor Browser 15.0.11

> 2026-04-28 · [上游公告](https://blog.torproject.org/new-release-tor-browser-15011/){target="_blank"}

- <span class="chan-tag chan-tag--stable">穩定版</span>重要 Firefox 安全更新（rebase 至 Firefox 140.10.1esr）。
- NoScript 升至 13.6.18.1984。
- Android 版 GeckoView 同步升至 140.10.1esr。

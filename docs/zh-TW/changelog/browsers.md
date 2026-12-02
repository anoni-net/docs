---
title: 瀏覽器安全更新
description: Chrome 與 Firefox 每月安全更新的白話整理，說明這個月有沒有已被利用的漏洞、要更新到哪一版，以及兩個瀏覽器的發布節奏。
icon: material/web-check
digest:
  name: 瀏覽器
  devices: [windows, mac, linux, android]
  tracks: [Chrome, Firefox]
  basis: 依上游是否標注已被利用分級
---

# :material-web-check: 瀏覽器安全更新

Chrome 與 Firefox 的安全更新整理，按月聚合，兩個瀏覽器分開寫。瀏覽器每天都在處理來自陌生網站的內容，是漏洞被實際利用最頻繁的軟體之一，2026 年 9 月 Chrome 就有兩個已被利用的漏洞。新的月份永遠在最上面。

iPhone 與 iPad 上的 Chrome 與 Firefox 用的是 Apple 的 WebKit 引擎，修補跟著系統更新走，整理在 [iOS 安全更新](./ios.md)。Tor Browser 以 Firefox ESR 為基底，Firefox 的修補多半會跟著帶進去，逐版內容見 [Tor 更新日誌](./tor.md)。

原始資料來自 [Chrome Releases](https://chromereleases.googleblog.com/){target="_blank"} 的桌面穩定版公告與 Mozilla 的[安全公告](https://www.mozilla.org/security/advisories/){target="_blank"}。

## 急迫程度怎麼判斷

- <span class="urg-tag urg-tag--now">立刻</span>上游標注已被實際利用。Chrome 的寫法是「Google is aware that an exploit for … exists in the wild」，Mozilla 會在該項說明寫到 attacks in the wild。被 CISA 收進已知遭利用漏洞目錄（KEV）也算。
- <span class="urg-tag urg-tag--soon">儘快</span>有 Critical 或 High 等級的安全修補，上游沒有標注已被利用。
- <span class="urg-tag urg-tag--routine">一般</span>只有 Medium 以下的安全修補，或沒有安全修補。

這一頁的「立刻」需要證據，跟 iOS、Windows 那幾頁用同一個判準。嚴重度只當參考，2026 年 9 月被利用的 CVE-2026-87491，Chrome 自己評的嚴重度只有 Medium。

Mozilla 的公告裡常見「we presume that with enough effort some of these could have been exploited」，那是記憶體安全錯誤的固定寫法，代表理論上可能被利用，不代表已經有人在利用。判斷時看的是有沒有寫到 in the wild。

## 兩個瀏覽器的發布節奏

Chrome 每週都有帶安全修補的小版本，大版本原本約四週一版，2026 年 9 月起的 153 到 156 都只隔兩週。Firefox 也從 9 月起改成兩週一個大版本，另外維護延長支援版（ESR）153 與 115，115 這條主要給還在用 Windows 7、8.1 與舊版 macOS 的人。ESR 140 在 9 月 29 日的 140.17 之後就沒有新版，Mozilla 的版本資訊也不再列出這條線。

兩個瀏覽器都會在背景下載更新，但要重新啟動瀏覽器才會生效。長時間不關瀏覽器的人，可能早就下載了新版卻一直在執行舊版。Chrome 在網址列輸入 `chrome://settings/help` 可以查版本，Firefox 在選單的「說明」裡點「關於 Firefox」。

## Chrome 2026 年 12 月

> 2026-12-01 · [Chrome Releases](https://chromereleases.googleblog.com/2026/12/){target="_blank"}

- <span class="urg-tag urg-tag--soon">儘快</span>12 月 1 日的 158.0.8127.107/.108（Linux 是 158.0.8127.107）修了 229 個安全問題，Critical 21 個、High 182 個、Medium 21 個、Low 5 個。Google 沒有標注其中任何一項已被實際利用，公告裡也沒有 in the wild 的字樣。目前最新的穩定版就是這一版，請更新後重新啟動瀏覽器。
- 21 個 Critical 有 14 個是 use-after-free（程式把記憶體釋放之後又繼續使用）。依元件來看，ANGLE（Chrome 把網頁的繪圖指令轉給各平台繪圖介面的元件）占了 5 個，包括兩個緩衝區溢位與一個越界寫入，其餘的 Critical 分散在繪圖函式庫 Skia、SVG、Layout、字型、IndexedDB、Canvas 與通行金鑰（Web Authentication，CVE-2026-141857）等元件。
- High 裡 V8（Chrome 的 JavaScript 引擎）有 28 個、Skia 有 15 個、ANGLE 有 8 個、Dawn（Chrome 的 WebGPU 實作）有 6 個。
- 延長穩定版（Extended Stable，只有 Windows 與 Mac）同日更新到 156.0.8078.129，修了 151 個，Critical 15 個、High 126 個。Android 版同日發布 158.0.8127.107，公告寫明修補內容跟桌面版相同。Edge、Brave 這類以 Chromium 為基底的瀏覽器要等各自的更新，GrapheneOS 內建的 Chromium 瀏覽器 Vanadium 也在 12 月 1 日更新到 158.0.8127.107.0。

## Chrome 2026 年 11 月

> 2026-11-23 · [Chrome Releases](https://chromereleases.googleblog.com/2026/11/){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>11 月 9 日的 157.0.8103.50/.51（Linux 是 157.0.8103.50）修了 9 個安全問題，其中 CVE-2026-125350 已被利用。Google 在公告裡寫明知道這個漏洞的利用程式在外流傳（exists in the wild），嚴重度評為 High。之後的 157.0.8103.78、11 月 17 日的 158 與 11 月 23 日的 158.0.8127.88 都涵蓋這一項，目前最新的版本見上面 12 月那一則。
- CVE-2026-125350 是 XML 處理元件的 use-after-free（程式把記憶體還回去之後又拿來用），11 月 6 日回報，三天後修掉。CISA 在 11 月 10 日把它收進已知遭利用漏洞目錄（KEV）。
- 同一版其餘 6 個 High 分布在 WebGL、FileSystem、Compositing、GPU、V8 與 XML 各一個，另有 2 個 Medium 在 GPU。
- 延長穩定版（Extended Stable，只有 Windows 與 Mac）同日更新到 156.0.8078.96，修補清單裡也有 CVE-2026-125350。Android 版同日發布 157.0.8103.50，公告寫明修補內容跟桌面版相同。Edge、Brave 這類以 Chromium 為基底的瀏覽器要等各自的更新，Tor Browser 以 Firefox 為基底，不受這一項影響。
- 11 月 23 日的 158.0.8127.88/.89（Linux 是 158.0.8127.88）只修 1 個安全問題，是 Critical 等級的 Variations（Chrome 用來分批推出實驗功能的設定機制）輸入驗證不當（CVE-2026-134401），由 Google 在 8 月 28 日回報。Google 沒有標注它已被實際利用，單看這一版是儘快。延長穩定版同日更新到 156.0.8078.114，修的是同一項。Android 版同日發布 158.0.8127.92，公告寫明修補內容跟桌面版相同。
- 11 月 17 日的大版本 158.0.8127.36/.37（Linux 是 158.0.8127.36）修了 204 個安全問題，Critical 6 個、High 62 個、Medium 82 個、Low 54 個。Google 沒有標注其中任何一項已被實際利用。6 個 Critical 落在 WebView、GPU、Media、記憶體回收（GarbageCollection）、ANGLE 與 WebAudio（CVE-2026-130963、CVE-2026-131031、CVE-2026-131060、CVE-2026-131008、CVE-2026-131054、CVE-2026-130975），High 裡 GPU 有 7 個、ANGLE 有 6 個。
- 延長穩定版同日更新到 156.0.8078.108/.109，修了 79 個，Critical 3 個。Android 版同日發布 158.0.8127.42。159 在 11 月 18 日以搶先穩定版推給一小部分 Windows 與 Mac 使用者，Android 版同日跟進，兩份公告都沒有列出安全修補。11 月 24 日搶先穩定版更新到 159.0.8154.33/.34，Android 版同日跟進，同樣沒有列出安全修補。
- 11 月 11 日的 157.0.8103.78/.79（Linux 是 157.0.8103.78）修了 83 個安全問題，Critical 5 個、High 78 個。Google 沒有標注其中任何一項已被實際利用，單看這一版是儘快。5 個 Critical 都是 use-after-free，落在 ServiceWorker、CSS、Layout、Skia 與無障礙元件（CVE-2026-126885、CVE-2026-126895、CVE-2026-126879、CVE-2026-126846、CVE-2026-126911）。High 裡 V8（Chrome 的 JavaScript 引擎）有 17 個、它的編譯器 Turbolev 另有 2 個，繪圖函式庫 Skia 有 16 個。
- 延長穩定版同日更新到 156.0.8078.100，修了 72 個，Critical 4 個。Android 版同日發布 157.0.8103.78，公告寫明修補內容跟桌面版相同。
- 11 月 3 日的大版本 157.0.8103.38/.39 修了 213 個安全問題，Critical 7 個、High 77 個、Medium 75 個、Low 54 個。Google 沒有標注其中任何一項已被實際利用。
- 157 的 7 個 Critical 裡，Dawn（Chrome 的 WebGPU 實作）有 2 個緩衝區溢位（CVE-2026-121156、CVE-2026-121247），ANGLE 有 1 個記憶體損毀（CVE-2026-121229），另外 4 個是 use-after-free，落在 WebGL、預先轉譯（Prerender）、Geometry 與 Core（CVE-2026-121246、CVE-2026-121035、CVE-2026-121203、CVE-2026-121126）。High 裡 V8 有 10 個、Skia 有 5 個，PDF 引擎 PDFium 有 3 個。
- 延長穩定版在 11 月 3 日先更新到 156.0.8078.88，修了 55 個安全問題，Critical 3 個。Android 版同日發布 157.0.8103.38，公告寫明修補內容跟桌面版相同。
- 158 已經在 11 月 4 日以搶先穩定版（Early Stable）推給一小部分 Windows 使用者，Android 版在 11 月 5 日跟進，11 月 12 日兩邊各更新到 158.0.8127.36。iOS 版在 11 月 10 日直接以穩定版發布 158。這幾份公告都沒有列出安全修補。

## Firefox 2026 年 11 月

> 2026-11-24 · [Mozilla 安全公告](https://www.mozilla.org/security/advisories/){target="_blank"}

- <span class="urg-tag urg-tag--soon">儘快</span>11 月 24 日的 Firefox 161 修了 110 個問題，High 59 個、Moderate 30 個、Low 21 個，沒有 Critical。Mozilla 沒有標注任何一項已被實際利用，公告裡也沒有出現 in the wild 的字樣。目前最新的是 12 月 2 日的 161.0.1（沒有安全公告）。
- 161.0.1 修的是 macOS 上需要管理員密碼的更新可能失敗、舊款 Mac 的 WebGL 無法使用這類錯誤。其中一項跟安全設定有關，網站在另外一份內容安全政策（CSP，網站告訴瀏覽器哪些資源可以載入、哪些請求要升級成 HTTPS 的規則）裡要求把不安全的請求升級成 HTTPS 時，原本沒有生效。
- 161 的公告裡，標題寫明是沙箱逃逸的有 20 個，High 13 個、Moderate 4 個、Low 3 個。High 裡另有 5 個提權（CVE-2026-135500、CVE-2026-135504、CVE-2026-135505、CVE-2026-135531、CVE-2026-135546）。59 個 High 分布最多的元件是 DOM 核心（5 個）與 HTTP 網路元件（4 個）。只影響 Android 的有 3 個，下載元件的偽冒（CVE-2026-135561，Moderate）與擴充套件元件的兩個問題（Low）。
- ESR 153.8 與 115.46 同日發布，分別修了 85 個與 44 個，ESR 140 這一輪同樣沒有對應的版本。Tor Browser 16.0.3 在同一天改以 153.8.0esr 為基底（見 [Tor 更新日誌](./tor.md)）。
- 11 月 10 日的 Firefox 160 修了 99 個問題，High 57 個、Moderate 24 個、Low 18 個，沒有 Critical。Mozilla 沒有標注任何一項已被實際利用，公告裡也沒有出現 in the wild 的字樣。11 月 17 日另有 160.0.1。Mozilla 在 11 月 24 日把其中一項（WebRender 的 use-after-free，CVE-2026-124906）從 High 調降為 Moderate，修訂後是 High 56 個、Moderate 25 個，11 月 10 日的 ESR 153.7 公告也一併修訂。
- 160.0.1 修了 2 個 High，影音播放元件的 use-after-free（CVE-2026-130021），以及只影響 Android 的 WebGL 繪圖元件邊界條件錯誤，可以用來提權（CVE-2026-130020）。Mozilla 同樣沒有標注已被實際利用。
- 160 的 High 裡有 9 個沙箱逃逸（沙箱是瀏覽器隔開網頁與作業系統的那道隔離），落在服務工作執行緒（Service Workers）、頁面導覽、IPC、Cache API、圖形與音訊元件，Moderate 另有 4 個。High 裡還有 2 個同源政策繞過（CVE-2026-124874、CVE-2026-124902）與 2 個提權（CVE-2026-124854、CVE-2026-124907），其餘多是 DOM、CSS 解析與文字排版元件的 use-after-free。
- Android 版另有兩項只影響 Android 的問題，自動填入的點擊劫持（CVE-2026-124911，Moderate）與影音元件的問題（CVE-2026-124937，Low），同樣在 160 修掉。
- ESR 153.7 與 115.45 同日發布，分別修了 81 個與 28 個。ESR 140 這一輪同樣沒有對應的版本。Tor Browser 16.0.1 在 11 月 10 日換到 153.7.0esr 為基底（見 [Tor 更新日誌](./tor.md)）。
- 11 月 3 日的 159.0.1 修了一個 High 等級的問題，是版面配置（Layout: Block and Inline）的邊界條件錯誤（CVE-2026-120572）。
- iOS 版在 11 月 9 日發布 160.0，修了 3 個問題。2 個 High 都是提權，閱讀模式（Reader View）那一個是 CVE-2026-121842，另一個是 CVE-2026-121843。Moderate 的 CVE-2026-121841 在公告裡只寫了 Other issue，沒有細節。

## Chrome 2026 年 10 月

> 2026-10-29 · [Chrome Releases](https://chromereleases.googleblog.com/2026/10/){target="_blank"}

- <span class="urg-tag urg-tag--soon">儘快</span>10 月 29 日的 156.0.8078.79 修了 21 個安全問題，Critical 1 個、High 19 個、Medium 1 個。10 月的六份桌面穩定版公告，Google 都沒有標注任何一項已被實際利用，目前最新的就是 156.0.8078.79。
- Critical 那一項是 MediaStream（網頁取用相機與麥克風的介面）的記憶體損毀（CVE-2026-76024）。High 裡 FileSystem 有 3 個，Quota、CacheStorage 與 Skia 各 2 個，另有 V8 與 Dawn（WebGPU 的實作）各一個。延長穩定版（Extended Stable）這一次也換到 156.0.8078.79。Android 版同日發布，公告寫明修補內容跟桌面版相同。
- 10 月 27 日的 156.0.8078.73 修了 52 個安全問題，Critical 4 個、High 46 個。
- 4 個 Critical 落在 FileSystem 的記憶體損毀（CVE-2026-118306）、FileAPI 與 Skia 的輸入驗證不足（CVE-2026-118331、CVE-2026-118348），以及 Layout 的 use-after-free（CVE-2026-118344）。High 裡 V8 與 Turbolev 合計 6 個，PDF 引擎 PDFium 另有一個 use-after-free（CVE-2026-118345）。Android 版同日發布，公告寫明修補內容跟桌面版相同。
- 157 已經在 10 月 22 日與 28 日以搶先穩定版（Early Stable）推給一小部分 Windows 使用者，兩份公告都沒有列出安全修補。
- 10 月 20 日的大版本 156.0.8078.47 修了 353 個安全問題，Critical 6 個、High 61 個。
- 156 的 6 個 Critical 有 5 個是記憶體損毀，分別在 Skia（繪圖引擎）、Accessibility、CSS、Paint 與 WebRTC（CVE-2026-113341、CVE-2026-113279、CVE-2026-113072、CVE-2026-113280、CVE-2026-113303），另一個是 Accessibility 的 use-after-free（CVE-2026-113271）。High 裡 V8 與它的編譯器 Turbolev 合計 7 個，另有一個網站隔離的 use-after-free（CVE-2026-113101）與一個 Proxy 的輸入驗證不足（CVE-2026-113040）。
- 10 月 13 日的 155.0.8059.79 修了 37 個，Critical 7 個、High 29 個。7 個 Critical 都是記憶體錯誤，落在 ANGLE、瀏覽器本體、PDF、Network、Core、SVG 與 Media，其中 PDF 那一個（CVE-2026-110136）開啟 PDF 就會經過。High 裡有 Windows 安裝程式的提權（CVE-2026-110150）與更新程式的授權錯誤（CVE-2026-110159）。
- 10 月 15 日的 155.0.8059.84 修了 10 個，Critical 1 個，是預先轉譯（Prerender）的 use-after-free（CVE-2026-110922），High 6 個裡有 3 個在 V8。
- Android 版跟著桌面版發布，公告寫明修補內容相同。延長穩定版（Extended Stable）152 也在 10 月 13 日與 15 日跟著更新，最新是 152.0.7977.169。
- 10 月 6 日的大版本 155.0.8059.39 修了 247 個安全問題，Critical 4 個、High 53 個。Google 沒有標注任何一項已被實際利用。
- 4 個 Critical 都是 use-after-free（程式把記憶體還回去之後又拿來用），分別在 Chromecast、瀏覽器本體、頁面導覽（Navigation）與 Track 元件（CVE-2026-106382、CVE-2026-106197、CVE-2026-106358、CVE-2026-106347）。High 裡 ANGLE 有 7 個、V8 有 3 個，另有一個網站隔離（Site Isolation）的授權錯誤（CVE-2026-102322）。
- 10 月 1 日的 154.0.8037.97 修了 11 個安全問題，Critical 1 個、High 9 個。Google 沒有標注任何一項已被實際利用。
- Critical 那一項是 WebGL（網頁呼叫顯示卡繪製 3D 圖形的介面）的越界寫入（CVE-2026-103628）。High 裡有一個 V8 的型別混淆（CVE-2026-103625），其餘分散在 FileSystem、SVG、Skia、MediaStream 等元件。
- 九月那兩個已被利用的 V8 漏洞早在 152.0.7977.82 與 153.0.8010.36 修掉，更新到這一版同樣涵蓋。

## Firefox 2026 年 10 月

> 2026-10-27 · [Mozilla 安全公告](https://www.mozilla.org/security/advisories/){target="_blank"}

- <span class="urg-tag urg-tag--soon">儘快</span>10 月 27 日的 Firefox 159 修了 167 個問題，High 108 個、Moderate 52 個、Low 7 個，沒有 Critical。Mozilla 沒有標注任何一項已被實際利用，公告裡也沒有出現 in the wild 的字樣。桌面版目前最新的就是 159。
- 159 的 High 裡有 3 個沙箱逃逸，落在頁面導覽、表單管理與網路元件（CVE-2026-117861、CVE-2026-117864、CVE-2026-117868），另有 5 個提權、3 個同源政策繞過與 5 個 JIT 編譯器的問題。Moderate 裡還有 10 個沙箱逃逸，一半在圖形與 WebRender。
- ESR 153.6 與 115.44 同日發布，分別修了 145 個與 80 個。ESR 140 這一輪同樣沒有對應的版本，Tor Browser 在 10 月 29 日發布的 16.0 直接換到 153.6.0esr 為基底（見 [Tor 更新日誌](./tor.md)）。
- iOS 版在 10 月 26 日發布 156.1，修了 2 個問題。Moderate 等級的是 FaceTime 的通訊協定處理可以被用來偽冒（CVE-2026-116632），Low 等級的是 tel: 連結讓網址列顯示偽冒的位址（CVE-2026-116631）。
- 10 月 13 日的 Firefox 158 修了 77 個問題，High 30 個、Moderate 33 個、Low 14 個，沒有 Critical。
- Mozilla 從這一版起改了公告的寫法，內部找到的記憶體安全錯誤不再併成一個彙總的 CVE，改成一個錯誤一個編號。High 的數量因此比過去多，跨月比較數字時要知道這件事。過去每版都有的那句「could have been exploited」固定套語，也跟著彙總條目一起消失了。
- 158 的 High 裡有 4 個沙箱逃逸，落在網路與圖形元件（CVE-2026-109705、CVE-2026-109707、CVE-2026-109708、CVE-2026-109712），應用程式更新元件有一個提權（CVE-2026-109704），JavaScript 引擎與 JIT 編譯器有 7 個。其餘多是 DOM、SVG、圖形與影音元件的 use-after-free。
- 158.0.1 修了 4 個問題，其中 2 個 High。一個跟憑證有關：eMudhra 的中繼憑證遭到濫用，Mozilla 在 10 月 17 日透過 OneCRL（Firefox 的憑證撤銷清單）封鎖了它們。OneCRL 平常靠遠端設定自動更新，這一版把更新後的清單直接放進程式裡，關掉遠端設定的人也會擋下這些憑證（CVE-2026-113470）。另一個是 SVG 的邊界條件錯誤（CVE-2026-113399）。
- ESR 153.5 與 115.43 在 10 月 13 日跟著 158 發布，分別修了 61 個與 17 個，10 月 20 日的 153.5.1 與 115.43.1 再補上 eMudhra 那一項。ESR 140 這一輪沒有對應的版本。Android 版在 10 月 21 日另發 158.0.2，同樣只補 eMudhra 那一項。Tor Browser 15.0.26 與 GrapheneOS 的對應更新見 [Tor 更新日誌](./tor.md)與 [GrapheneOS 月度更新摘要](./grapheneos.md)。
- 10 月 6 日的 157.0.1 只修了一個 Moderate 等級的問題，檔案處理元件的防護機制可以被繞過（CVE-2026-106016）。

## Chrome 2026 年 9 月

> 2026-09-29 · [Chrome Releases](https://chromereleases.googleblog.com/2026/09/){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>兩個已被利用的漏洞都在 V8（Chrome 執行 JavaScript 的引擎），Google 在公告裡標注已有利用程式在外流傳，CISA 也在隔天收進 KEV。更新到 153.0.8010.36 以上兩個都涵蓋，目前最新的是 9 月 29 日的 154.0.8037.92。
- CVE-2026-85046：V8 的型別混淆（type confusion），Google 評為 High，9 月 3 日的 152.0.7977.82 修掉。
- CVE-2026-87491：V8 的越界寫入（out of bounds write），Google 評為 Medium，9 月 8 日的 153.0.8010.36 修掉。
- Edge、Brave 這類以 Chromium 為基底的瀏覽器用的也是 V8，要等各自的更新。Tor Browser 以 Firefox 為基底，沒有 V8，不受這兩個影響。
- 9 月 29 日的 154.0.8037.92 修了 32 個安全問題，Critical 1 個，是 ANGLE（把網頁的圖形指令轉成各平台繪圖介面的轉譯層）的緩衝區溢位（CVE-2026-102331）。Google 沒有標注這一版有已被利用的漏洞。
- 這個月七次穩定版更新共修了 466 個安全問題，Critical 24 個。9 月 8 日的 153 與 22 日的 154 兩個大版本就占了 338 個。

## Firefox 2026 年 9 月

> 2026-09-29 · [Mozilla 安全公告](https://www.mozilla.org/security/advisories/){target="_blank"}

- <span class="urg-tag urg-tag--soon">儘快</span>三個大版本 155（9 月 1 日）、156（9 月 15 日）與 157（9 月 29 日）都有 High 等級的修補。Mozilla 沒有標注任何一項已被實際利用。
- 157 的修補比 156 還多，High 有 38 個，其中 9 個是沙箱逃逸，連同 Moderate 等級共 15 個。沙箱是瀏覽器隔開網頁與作業系統的那道隔離，逃逸類的漏洞常是完整攻擊鏈的最後一步。WebGPU（網頁直接呼叫顯示卡運算的介面）另有 4 個 High。
- 156 的 High 有 29 個，其中兩個是沙箱逃逸（CVE-2026-92035、CVE-2026-92018），8 個是 WebGL 畫布元件的權限提升。
- Android 版另有一個權限提升（CVE-2026-92033），同樣在 156 修掉。
- ESR 使用者對應的最新版本是 153.4、140.17 與 115.42，跟 157 同一天發布。Tor Browser 15.0.24 已經跟上 140.17。

## Chrome 2026 年 8 月

> 2026-08-25 · [Chrome Releases](https://chromereleases.googleblog.com/2026/08/){target="_blank"}

- <span class="urg-tag urg-tag--soon">儘快</span>五次穩定版更新共修了 395 個安全問題，Critical 19 個。Google 沒有標注任何一項已被實際利用。
- 8 月 25 日的 152 是大版本，一次就修了 327 個。8 月 4 日那一版只修一般錯誤，沒有安全修補。

## Firefox 2026 年 8 月

> 2026-08-18 · [Mozilla 安全公告](https://www.mozilla.org/security/advisories/){target="_blank"}

- <span class="urg-tag urg-tag--soon">儘快</span>8 月 18 日的 Firefox 154 有 19 個 High 等級的修補，ESR 對應的版本是 153.1、140.14 與 115.39。Mozilla 沒有標注任何一項已被實際利用。
- 8 月 4 日 Android 版另外發了 153.0.3，修掉一個資訊洩漏（CVE-2026-18809），Firefox Focus 也在影響範圍內。

## Chrome 2026 年 7 月

> 2026-07-29 · [Chrome Releases](https://chromereleases.googleblog.com/2026/07/){target="_blank"}

- <span class="urg-tag urg-tag--soon">儘快</span>六次穩定版更新共修了 436 個安全問題，Critical 14 個。Google 沒有標注任何一項已被實際利用。
- 7 月 29 日的 151 是大版本，一次就修了 371 個。7 月 7 日那一版沒有安全修補。

## Firefox 2026 年 7 月

> 2026-07-21 · [Mozilla 安全公告](https://www.mozilla.org/security/advisories/){target="_blank"}

- <span class="urg-tag urg-tag--soon">儘快</span>7 月 14 日的 152.0.6 修掉兩個 Critical，CVE-2026-15718（WebAssembly 的無效指標）與 CVE-2026-15719（頁面導覽的網站隔離問題）。Mozilla 寫明這兩個的利用程式已經公開，但沒有發現實際攻擊。利用程式公開代表任何人都拿得到，這個月的 Firefox 在「儘快」裡要排第一。
- ESR 晚了一週，7 月 21 日的 140.13 才修掉這兩個，115.38 只涵蓋 CVE-2026-15719。
- 同一天的 Firefox 153 另有 20 個 High 等級的修補。

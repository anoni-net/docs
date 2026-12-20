---
title: 作業系統與瀏覽器的已遭利用漏洞
description: iOS、macOS、Windows、Android、Chrome 與 Firefox 已遭實際利用的漏洞整理，只收上游標注已被利用或進了 CISA 已知遭利用漏洞目錄的項目，寫明影響哪些版本、要更新到哪一版。
icon: material/shield-alert-outline
digest:
  name: 作業系統與瀏覽器
  devices: [iphone, mac, windows, linux, android]
  tracks:
    - name: iOS
      devices: [iphone]
    - name: macOS
      devices: [mac]
    - name: Windows
      devices: [windows]
    - name: Android
      devices: [android]
    - name: Chrome
      devices: [windows, mac, linux, android]
    - name: Firefox
      devices: [windows, mac, linux, android]
  basis: 上游標注已被利用或已收進 CISA 的目錄
---

# :material-shield-alert-outline: 作業系統與瀏覽器的已遭利用漏洞

手機、電腦與瀏覽器每個月都有上百個安全修補，絕大多數跟著自動更新裝上即可，逐版追蹤對一般讀者幫助不大。本頁只收已經有人在利用的漏洞，也就是上游在公告裡標注已被實際利用，或被美國 CISA 收進已知遭利用漏洞目錄（KEV）的項目，每一則都是<span class="urg-tag urg-tag--now">立刻</span>，看到就當天更新。Windows 只收影響桌面版的月份，被利用的漏洞只在 SharePoint、Exchange 這類伺服器產品，或在 Microsoft Defender 這種自動更新的元件上，那個月就不收。新的條目永遠在最上面。

讀者要做的是打開自動更新，看到更新提示就儘快安裝，裝完重新啟動。各裝置的設定方式整理在[一般人平常該做到什麼](../scenarios/everyday-baseline.md)。Tor Browser 的版本另外整理在 [Tor 更新日誌](./tor.md)。

想自己追上游公告的話，要看的官方來源如下：

- Apple：[安全性更新發布頁](https://support.apple.com/en-us/100100){target="_blank"}，公告裡寫到 exploited 的項目就是已被利用
- Microsoft：[MSRC 安全更新指南](https://msrc.microsoft.com/update-guide){target="_blank"}，看 Exploited 欄位
- Android：[Android 安全公告](https://source.android.com/docs/security/bulletin){target="_blank"}與 [Pixel 更新公告](https://source.android.com/docs/security/bulletin/pixel){target="_blank"}，利用狀態有時只寫在後者
- Chrome：[Chrome Releases](https://chromereleases.googleblog.com/){target="_blank"}，已被利用的會寫明 exists in the wild
- Firefox：Mozilla 的[安全公告](https://www.mozilla.org/security/advisories/){target="_blank"}，看有沒有寫到 attacks in the wild
- 跨廠商：CISA 的[已知遭利用漏洞目錄](https://www.cisa.gov/known-exploited-vulnerabilities-catalog){target="_blank"}，上游事後才補上的利用證據常先出現在這裡

## 先查自己的版本

### iPhone 與 iPad

Apple 同一天常常發好幾條更新線，版本號差很多，內容也不一樣。以 2026 年 9 月 14 日 iOS 27 推出之後的狀況來說：

| 機型 | 目前的更新線 |
|---|---|
| iPhone 11 以後、iPad Pro 12.9 吋四代以後、iPad Pro 11 吋二代以後、iPad Air 4 以後、iPad 9 以後、iPad mini 6 以後 | 27.x |
| iPad Pro 12.9 吋三代、iPad Pro 11 吋一代、iPad Air 3、iPad 8、iPad mini 5 | 26.x，硬體升不上 27 |
| iPhone XS、XS Max、XR、iPad 7 | 18.x |
| iPad Pro 12.9 吋二代、iPad Pro 10.5 吋、iPad 6 | 17.x |
| iPhone 8、8 Plus、X、iPad 5、iPad Pro 9.7 吋、iPad Pro 12.9 吋一代 | 16.x |
| iPhone 6s、7、SE 一代、iPad Air 2、iPad mini 4、iPod touch 7 | 15.x |

愈舊的線收到的修補愈少也愈慢。完全收不到更新的機型代表已知漏洞不再有人修，處理敏感資料的話該考慮換機。

長期可能被鎖定的人（記者、律師、人權工作者、社運參與者）另外開啟鎖定模式（Lockdown Mode），位置在設定、隱私權與安全性、鎖定模式。它會關掉多項常被用來遞送攻擊的功能，代價是部分網頁與附件無法正常顯示。

### Mac

Apple 同時維護最新版與前兩代，安全修補三條線都發，但只有最新線拿得到新功能與完整的修補集。

| 線 | 版本號 | 狀態 |
|---|---|---|
| Golden Gate | 27.x | 最新，修補最完整 |
| Tahoe | 26.x | 前一代，安全修補跟上 |
| Sequoia | 15.x | 再前一代，收到的修補數量最少 |

2026 年 9 月 14 日 Golden Gate 27 推出，三條線整個往後推一格。Sonoma 14.x 系統本身最後一次收到修補是 8 月 6 日的 14.8.9，Apple 的安全性更新頁沒有列出停止維護的日期，還在 Sonoma 的 Mac 不能指望再收到系統修補。硬體太舊升不上最新線的話，留在 Tahoe 或 Sequoia 仍然收得到安全修補。

### Android

Android 裝置的實際修補等級由手機廠決定，跟 Google 公告的日期不是同一件事。位置在設定、關於手機、Android 安全性更新，各家介面名稱略有差異，顯示的是一個像 `2026-08-05` 的日期。

- 落後一個月以內屬於正常，各廠都需要時間整合與測試。
- 落後三個月以上，代表這段期間公開的漏洞在你的裝置上都還沒補。
- 完全停止更新的裝置，已知漏洞不會再有修補。處理敏感聯絡或採訪工作的話，該考慮換機或改裝仍在維護的系統。

### Chrome 與 Firefox

兩個瀏覽器都會在背景下載更新，但要重新啟動瀏覽器才會生效。長時間不關瀏覽器的人，可能早就下載了新版卻一直在執行舊版。Chrome 在網址列輸入 `chrome://settings/help` 可以查版本，Firefox 在選單的「說明」裡點「關於 Firefox」。

iPhone 與 iPad 上的 Chrome 與 Firefox 用的是 Apple 的 WebKit 引擎，修補跟著系統更新走。Edge、Brave 這類以 Chromium 為基底的瀏覽器要等各自的更新。

## Windows 2026 年 12 月

> 2026-12-08 · [MSRC](https://msrc.microsoft.com/update-guide){target="_blank"} · [IIS 緊急更新的說明](https://www.microsoft.com/en-us/msrc/blog/2026/12/customer-guidance-for-the-out-of-band-iis-security-update-cve-2026-105519){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>兩個影響桌面版的漏洞先後進了 CISA 的已知遭利用漏洞目錄（KEV），一個在 12 月 8 日的例行更新修掉，另一個在 12 月 10 日以額外的緊急更新（out-of-band）修補。兩個都要裝完更新、重新開機才生效。
- CVE-2026-145705：HTTP.sys 的越界讀取。HTTP.sys 是 Windows 內建、替各種服務接收 HTTP 請求的核心元件，攻擊者不需要登入，送出特製的 HTTP 請求就能讀到高權限行程的記憶體內容，CVSS 7.5。12 月 8 日發布時微軟標為沒有被利用，12 月 16 日修訂資料，寫明已經掌握可靠的利用證據，CISA 同一天收進 KEV。資料裡的 Exploited 欄位到 12 月 19 日仍是 No，只看那個欄位會漏掉它。
- HTTP.sys 那一項影響 Windows 10 的 1809、21H2、22H2，Windows 11 的 24H2、25H2、26H1、26H2，以及 Windows Server 2019 以後，裝了 12 月例行更新就已經涵蓋。
- CVE-2026-105519：IIS（Internet Information Services，Windows 內建的網頁伺服器）的路徑解析錯誤。攻擊者不需要登入、也不需要使用者操作，送出特製的請求就可能繞過網站的存取限制，最嚴重可以遠端執行程式碼，CVSS 8.1。成立的條件是網站用了 ASP.NET 的表單驗證（Forms authentication）或以網址設定的授權。微軟在 12 月 10 日發布時就標為已被利用、已公開揭露，CISA 同一天收進 KEV。
- Windows 10 與 11 都在 IIS 那一項的範圍內，但 IIS 預設沒有安裝，一般個人電腦多半沒有開。在自己電腦上架網站或做 ASP.NET 開發的人要優先處理，Visual Studio 2017 以後的幾個版本也列在受影響產品裡。緊急更新是累積更新，還沒裝 12 月例行更新的人裝這一個就同時涵蓋兩者，只需重新開機一次。
- 同月另有三項標為已被利用，但都在伺服器或雲端，依本頁判準不另外列出。ASP.NET 動態編譯的 .NET Framework 漏洞（CVE-2026-142748）從 12 月 9 日起有攻擊證據，CISA 註記已被用在勒索軟體攻擊。另外兩項是 Exchange Server 的 Outlook 網頁版跨站腳本（CVE-2026-145693）與 Azure API Management（CVE-2026-139934）。管理 ASP.NET 網站或 Exchange 的人要另外處理。
- 以微軟 12 月 19 日修訂的資料計算，12 月有 3763 個 CVE，385 個被評為 Critical（以相異 CVE 計），受影響產品列了 Windows 的有 811 個。總數裡 Azure Linux 佔 1752 個、Edge 佔 666 個，12 月 9 日以後首次登錄的 1255 個也幾乎都在這兩條產品線。
- 不需要登入、從網路就能觸發的 CVSS 9.8 有四個打得到桌面版，Kerberos（CVE-2026-132566）、QUIC（CVE-2026-135352）、OLE（CVE-2026-135353）與 OpenSSH for Windows（CVE-2026-125570）。OLE 那一個被微軟評為較可能被利用，應用程式處理特製的檔案就會觸發。OpenSSH 那一個只影響有開 OpenSSH 伺服器的電腦。四個都沒有標為已被利用，跟著平常的更新節奏裝上即可。
- 公開揭露、還沒有被利用的有朗讀程式（Narrator）的提權（CVE-2026-135312）。實際接觸到電腦的人可以在鎖定畫面用朗讀程式繞過登入限制，前提是裝置提供 Microsoft 帳號登入的選項。

## Chrome 2026 年 11 月

> 2026-11-23 · [Chrome Releases](https://chromereleases.googleblog.com/2026/11/){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>11 月 9 日的 157.0.8103.50/.51（Linux 是 157.0.8103.50）修了 9 個安全問題，其中 CVE-2026-125350 已被利用。Google 在公告裡寫明知道這個漏洞的利用程式在外流傳（exists in the wild），嚴重度評為 High。之後的 157.0.8103.78、11 月 17 日的 158 與 11 月 23 日的 158.0.8127.88 都涵蓋這一項，12 月 1 日另有 158.0.8127.107，更新到最新的穩定版即可。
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

## Windows 2026 年 11 月

> 2026-11-10 · [MSRC](https://msrc.microsoft.com/update-guide){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>截至 11 月 11 日有 1342 個 CVE（Windows 本體 745 個），68 個被評為 Critical（以相異 CVE 計），一個標為已被實際利用。被利用的那一個在 Outlook，Windows 本體沒有，但它打的是桌面上的 Office，依本頁判準列為立刻。
- CVE-2026-124194：Outlook 的偽冒漏洞。攻擊者送出特製的郵件檔案，使用者在 Outlook 打開之後，Outlook 會連線到攻擊者控制的網路位置，平常的外部內容警告不會出現。使用者的 NTLMv2 雜湊（Windows 用來證明登入身分的憑證摘要）因此外洩，攻擊者可以拿它冒用使用者的身分。需要使用者親手打開檔案，預覽窗格不會觸發。微軟在資料裡標的是已偵測到利用行為，CVSS 6.5。
- 受影響的是 Microsoft 365 Apps 企業版與 Office LTSC 2021、2024。Office 的更新走自己的通道，通常會在背景自動安裝，企業環境常會延後。用 Outlook 收信的人可以從「檔案」、「帳戶」、「更新選項」手動執行一次「立即更新」。
- CISA 的已知遭利用漏洞目錄（KEV）已經收錄這一項，收錄日期記為 11 月 10 日，11 月 11 日寫稿時還查不到。
- Windows 本體這個月沒有標為已被實際利用的項目，整份資料也沒有標為公開揭露的項目。Windows 本體的 Critical 有 37 個，Hyper-V 的 8 個提權最集中，Message Queuing（MSMQ）另有 5 個遠端執行程式碼。
- 不需要登入、從網路就能觸發的 Critical 裡，LDAP 的 CVE-2026-119958 與 Xbox Live 網路服務的 CVE-2026-112967 都是 CVSS 9.8。LDAP 那一個從 Windows 10 1607 到 Windows 11 26H2、Windows Server 2016 以後都在範圍內，Xbox Live 那一個只影響桌面版，攻擊者需要在同一個網路裡。NAT 的 CVE-2026-113862 被微軟評為較可能被利用（Exploitation More Likely），攻擊者需要贏得競爭條件才能成功。三個都沒有標為已被實際利用，跟著平常的更新節奏裝上即可。
- Windows Search 的 CVE-2026-116928 同樣是 CVSS 9.8，攻擊路徑在 Exchange Server。Exchange 會自動為附件建立索引，收件人不必打開信件就會觸發，管理 Exchange 的人要優先處理。
- Windows 本體的 745 個裡，最多的四個元件是 Windows Advanced Rasterization Platform（WARP，在 CPU 上執行的軟體繪圖）37 個、Windows Installer 36 個、Graphics Kernel 35 個與 Windows Kernel 28 個。類型以提權最多，有 475 個，遠端執行程式碼與資訊外洩各 104 個。
- 總數 1342 個裡，Azure Linux 佔 84 個、Edge 佔 166 個，其餘 347 個分散在 Office、開發工具與其他產品。這兩條產品線的數字通常會在發布後幾週持續增加，10 月那一輪就從發布當天的 1758 個增加到 11 月 7 日的 3491 個。
- 11 月 14 日以微軟當天修訂的資料再數一次，總數 1644 個、Critical 76 個（以相異 CVE 計）。增加的項目幾乎都在 Azure Linux 與 Edge，11 月 11 日以後首次登錄的就有 Azure Linux 174 個、Edge 121 個，另有 1 個是 Office 的 OneNote。其中 Edge 的 4 個 Critical 就是 Chrome 11 月 11 日修掉的 Chromium 漏洞，Azure Linux 另有 3 個。Windows 本體沒有新增項目，11 月 13 日只更新了幾項的致謝名單，另有兩項補上受影響的 Office 版本，已被利用的仍只有 CVE-2026-124194。
- 11 月 21 日以微軟 11 月 20 日修訂的資料再數一次，總數 1918 個、Critical 109 個（以相異 CVE 計）。11 月 14 日以後首次登錄的項目，Azure Linux 有 221 個（Critical 14 個），另有 15 個雲端服務在 11 月 19 日一起登錄，包括 Azure 的多項服務、Entra ID、SharePoint Online 與 Microsoft 365 Copilot，15 個都評為 Critical。雲端服務由微軟在伺服器端修好，公告寫明使用者不需要做任何事。
- 微軟另外補登 SharePoint 的兩項（CVE-2026-124222、CVE-2026-124223），說明這兩項已經由 11 月的更新修好，只是發布時漏列，裝過 11 月更新的人不必再做什麼。Windows 本體沒有新增項目，已被利用的仍只有 CVE-2026-124194。

## iOS 27.2.1、26.7.3、18.7.12

> 2026-11-09 · [27.2.1 公告](https://support.apple.com/en-us/149715){target="_blank"} · [26.7.3 公告](https://support.apple.com/en-us/149716){target="_blank"} · [18.7.12 公告](https://support.apple.com/en-us/149717){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>27.x 與 26.x 線今天就更新。27.2.1 補 9 個 CVE、26.7.3 補 8 個，其中 Brotli 的越界寫入（CVE-2026-111497）在 10 月 27 日被 CISA 收進 KEV。Brotli 是 Google 開發的壓縮格式，網頁伺服器常用它壓縮傳給瀏覽器的內容，許多軟體都內建它的解碼器。Apple 的公告寫的是處理惡意製作的輸入可能導致記憶體損毀，沒有標注任何一項已被實際利用，也沒有說明系統裡哪些元件會用到 Brotli。
- KEV 收錄的對象是 Brotli 函式庫本身，條目沒有寫明攻擊發生在哪一種產品上。依本頁判準，漏洞進了 CISA 的目錄就列為立刻。從 CISA 收錄到 Apple 發布修補，中間隔了 13 天。
- 18.7.12 的清單裡沒有 Brotli 的修補，Apple 沒有說明 18.x 線是否受影響。18.7.12 的 6 個修補全部要靠近裝置才能觸發，包含在藍牙範圍內、在同一個網路上，或實際取得手機。Apple 沒有標注任何一項已被實際利用。
- 三條線都有的是藍牙配對相關的問題。CoreUtils 有一個惡意的藍牙裝置不需要使用者操作就能完成配對（CVE-2026-113965），另一個讓藍牙範圍內的攻擊者繞過配對碼的嘗試次數上限、同樣不需要使用者操作就能配對（CVE-2026-113964）。AirPlay 與 rapportd 各有一個配對碼次數上限的繞過，前者在藍牙範圍內、後者在同一個網路上。次數上限被繞過之後，附近的人可以反覆猜配對碼，直到把自己的裝置配對上去。
- Bluetooth 另有一個釋放後使用（use-after-free，程式繼續使用已經歸還的記憶體）的問題，藍牙範圍內就能損毀行程記憶體（CVE-2026-113970），三條線也都有。
- iMessage 群組有兩個問題，27.x 與 26.x 線都修了，18.7.12 的清單裡沒有。遠端攻擊者可能加入 iMessage 群組並收到群組裡的訊息（CVE-2026-113961），新加入群組的人可能讀到加入之前的訊息（CVE-2026-113960）。用 iMessage 群組討論敏感事情的人，更新之前先別在群組裡傳重要的內容。
- 只在 27.2.1 的是 App Intents 一個 app 可以取用敏感的使用者資料（CVE-2026-113963）。只在 18.7.12 的是 MediaRemote，實際取得手機的人可以在鎖定畫面把裝置配對到 AirPlay 接收器（CVE-2026-113971）。
- 26.7.3 的 8 個都在 27.2.1 的清單裡，27.2.1 多出來的只有 App Intents 那一個。同日的 macOS 更新修了同一批，見下一則。

## macOS Golden Gate 27.2.1、Tahoe 26.7.3、Sequoia 15.8.3

> 2026-11-09 · [Golden Gate 27.2.1 公告](https://support.apple.com/en-us/149718){target="_blank"} · [Tahoe 26.7.3 公告](https://support.apple.com/en-us/149719){target="_blank"} · [Sequoia 15.8.3 公告](https://support.apple.com/en-us/149720){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>三條線同日發出，各補 8 個 CVE，三份清單完全相同。其中 Brotli 的越界寫入（CVE-2026-111497）在 10 月 27 日被 CISA 收進 KEV。Brotli 是 Google 開發的壓縮格式，網頁伺服器常用它壓縮傳給瀏覽器的內容，許多軟體都內建它的解碼器。Apple 的公告寫的是處理惡意製作的輸入可能導致記憶體損毀，沒有標注任何一項已被實際利用，也沒有說明系統裡哪些元件會用到 Brotli。
- KEV 收錄的對象是 Brotli 函式庫本身，條目沒有寫明攻擊發生在哪一種產品上。依本頁判準，漏洞進了 CISA 的目錄就列為立刻，三條線今天都要更新。從 CISA 收錄到 Apple 發布修補，中間隔了 13 天。
- 其餘 7 個裡有 5 個跟藍牙與 AirPlay 有關，要在藍牙範圍內或同一個網路上才能觸發。CoreUtils 有一個惡意的藍牙裝置不需要使用者操作就能完成配對（CVE-2026-113965），另一個讓藍牙範圍內的攻擊者繞過配對碼的嘗試次數上限、同樣不需要使用者操作就能配對（CVE-2026-113964）。AirPlay 與 rapportd 各有一個配對碼次數上限的繞過，Bluetooth 有一個藍牙範圍內就能損毀行程記憶體的問題（CVE-2026-113970）。
- iMessage 群組有兩個問題，遠端攻擊者可能加入群組並收到群組裡的訊息（CVE-2026-113961），新加入群組的人可能讀到加入之前的訊息（CVE-2026-113960）。在 Mac 上用訊息 app 參與 iMessage 群組的人，iPhone 與 Mac 都要更新。
- 11 月 9 日的安全性更新發布頁沒有 Safari 的項目。Sonoma 14.x 這一輪仍然沒有對應版本。iPhone 與 iPad 的對應版本見上一則，iOS 27.2.1 比 Golden Gate 27.2.1 多一個 App Intents 的項目。

## iOS 27.2、26.7.2、18.7.11

> 2026-10-26 · [27.2 公告](https://support.apple.com/en-us/149230){target="_blank"} · [26.7.2 公告](https://support.apple.com/en-us/149227){target="_blank"} · [18.7.11 公告](https://support.apple.com/en-us/149225){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>還在 18.x 線的機型今天就更新。iPhone XS、XS Max、XR 與 iPad 7 收到 18.7.11，補上 9 月 28 日 26.7.1 修復的 CoreGraphics 越界寫入（CVE-2026-86950）。Apple 在公告裡附上同一段說明，這個問題可能已被用在針對特定人士、極為精密的攻擊，對象是 iOS 27 之前的版本。CISA 也已在 9 月 29 日收進 KEV。
- 18.7.11 跟 26.7.1 隔了 28 天，舊機上的同一個漏洞在這段期間沒有修補。另外兩項是 CoreMedia 讓惡意 app 未經允許取用相機（CVE-2026-86990），以及 Audio 讓 app 洩漏敏感的使用者資訊（CVE-2026-65339），Apple 沒有標注這兩項已被實際利用。
- 27.x 與 26.x 線沒有已被利用的項目，27.2 補 163 個 CVE、26.7.2 補 134 個，Apple 沒有標注任何一項已被實際利用。
- WebKit 是最需要留意的一組，27.2 有 30 個 WebKit 相關的 CVE，其中 8 個處理惡意網頁內容可能導致任意程式碼執行，26.7.2 有 24 個、其中 7 個。27.2 另有一個 WebKit Process Model 的問題，遠端攻擊者可能逃出網頁內容的沙箱（CVE-2026-113897）。兩條線都修了一個網站可以使用鎖定模式應該擋下的媒體格式（CVE-2026-113952），開了鎖定模式的人更新之後才能擋下。
- App Store 有一個兩條線都有的問題，遠端攻擊者可能逃出網頁內容的沙箱（CVE-2026-112690）。Kernel 在 27.2 有 15 個、26.7.2 有 14 個，多數是 app 造成系統異常終止或核心記憶體損毀，這一輪沒有以核心權限執行程式碼的項目。
- 追蹤類的修補兩條線相同，MobileGestalt 與 Power Management 各有一個 app 可以對使用者做指紋辨識，Maps 有一個 app 可以查出你裝了哪些其他 app。繞過隱私偏好的項目 27.2 有 4 個、26.7.2 有 3 個，落在 Accounts、Kernel、Photos Storage 與 Spotlight，Spotlight 那一個只在 27.2。
- 需要靠近裝置的攻擊也有幾項，Wi-Fi 一個在無線電範圍內就能損毀行程記憶體（CVE-2026-113909），AccessorySetupKit 一個讓惡意 app 未經同意取用藍牙，Accounts 一個讓取得信任配對裝置的攻擊者讀寫任意檔案（CVE-2026-112612）。27.2 另有 Thread（智慧家庭裝置用的網路協定）一個鄰近的攻擊者可以製造惡意流量、加入 Thread 網路的問題。
- 兩份清單仍然不是包含關係，26.7.2 有 15 個沒有出現在 27.2 的清單裡，其中 13 個 Apple 在同一天補進 9 月的 27 公告，代表 27 推出時就已經修好。
- 上面的數字是初版的。Apple 在 11 月 20 日修訂這兩份公告，27.2 從 163 個增加到 172 個、26.7.2 從 134 個增加到 138 個。兩條線都補進了 Storage 一個 app 可以取得 root 權限的問題（CVE-2026-112487），以及 AVEVideoEncoder 一個使用者可以造成任意程式碼執行的問題（CVE-2026-114025）。修訂後 26.7.2 沒有出現在 27.2 清單裡的變成 16 個，其中 13 個在 27 的公告裡。修訂後的公告仍然沒有標注任何一項已被實際利用，已經裝了 27.2 或 26.7.2 以後版本的人不需要再做什麼。
- Apple 在 12 月 14 日再修訂一次，27.2 增加到 206 個、26.7.2 增加到 155 個。補進的項目以 ImageIO 最多，處理惡意圖片可能損毀或洩漏行程記憶體，27.2 補了 8 個、26.7.2 補了 3 個。27.2 另補進 Kernel 兩個 app 可能損毀或寫入核心記憶體的問題（CVE-2026-112549、CVE-2026-112694）。這次修訂同樣沒有標注任何一項已被實際利用，已經裝了 27.2 或 26.7.2 以後版本的人不需要再做什麼。
- 10 月 23 日另有只給 iPhone Duo 的 27.1，Apple 註記那一版沒有公布任何 CVE 項目。

## Windows 2026 年 10 月

> 2026-10-13 · [MSRC](https://msrc.microsoft.com/update-guide){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>截至 10 月 21 日有 2575 個 CVE（Windows 本體 1171 個），206 個被評為 Critical，一個標為已被實際利用，打得到桌面版。CISA 在發布當天就把它收進 KEV。
- CVE-2026-96951：Windows Shell 的安全功能繞過，可以繞過網路標記（Mark of the Web）。從網路下載或從信件、即時訊息收到的檔案，Windows 會加上這個標記，開啟時跳出警告或改用受保護的檢視。攻擊者透過信件或即時訊息送出特製的檔案，使用者點開連結或附件就會觸發，那一層警告不會出現。微軟在資料裡標的是已偵測到利用行為，CVSS 8.8。
- 影響範圍從 Windows 10 的 1607、1809、21H2、22H2 到 Windows 11 的 23H2、24H2、25H2、26H1、26H2，以及 Windows Server 2012 R2 以後。它拿掉的是開啟檔案前的那一層警告，9 月那兩個則是取得權限之後的提權。收到不明來源的檔案就點開，是這類攻擊最常見的起點。
- Windows 本體的 1171 個比 9 月的 729 個又多了一截，幾乎都在 10 月 13 日發布當天就登錄，之後只多了 3 個。最多的四個元件是 DNS Server 52 個、Windows Kernel 46 個、Windows Installer 38 個與 Win32k 36 個。Windows 本體的 Critical 有 42 個，DHCP Server 的 5 個遠端執行程式碼與 VBS Enclave 的 5 個提權最集中。
- 另外兩個是公開揭露、還沒有被利用的。.NET Framework 的 CVE-2026-108398 可以繞過 Windows Defender 應用程式控制（WDAC），需要已經登入的本機攻擊者。CVE-2026-92707 是 .NET 的 SignalR 用的 MessagePack 套件阻斷服務，跟一般桌面使用者關係不大。
- 總數 2575 個裡，Azure Linux 佔 868 個、Edge 佔 255 個。發布當天的總數是 1758 個，之後增加的幾乎都落在這兩條產品線。
- 10 月 29 日再查一次，總數增加到 3327 個、Critical 231 個。10 月 21 日之後補進的 742 個裡，Edge 佔 451 個、Azure Linux 佔 284 個，其餘 7 個分散在其他產品，Windows 本體沒有增加。已被利用的仍只有 CVE-2026-96951。
- 11 月 11 日以微軟 11 月 7 日修訂的資料再數一次，總數 3491 個、Critical 238 個。新增的 7 個 Critical 都在 10 月 31 日登錄，Azure Linux 3 個、Edge 4 個。Windows 本體沒有新增項目，只有 14 個項目更新了致謝名單，已被利用的仍只有 CVE-2026-96951。

## Chrome 2026 年 9 月

> 2026-09-29 · [Chrome Releases](https://chromereleases.googleblog.com/2026/09/){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>兩個已被利用的漏洞都在 V8（Chrome 執行 JavaScript 的引擎），Google 在公告裡標注已有利用程式在外流傳，CISA 也在隔天收進 KEV。更新到 153.0.8010.36 以上兩個都涵蓋，目前最新的是 9 月 29 日的 154.0.8037.92。
- CVE-2026-85046：V8 的型別混淆（type confusion），Google 評為 High，9 月 3 日的 152.0.7977.82 修掉。
- CVE-2026-87491：V8 的越界寫入（out of bounds write），Google 評為 Medium，9 月 8 日的 153.0.8010.36 修掉。
- Edge、Brave 這類以 Chromium 為基底的瀏覽器用的也是 V8，要等各自的更新。Tor Browser 以 Firefox 為基底，沒有 V8，不受這兩個影響。
- 9 月 29 日的 154.0.8037.92 修了 32 個安全問題，Critical 1 個，是 ANGLE（把網頁的圖形指令轉成各平台繪圖介面的轉譯層）的緩衝區溢位（CVE-2026-102331）。Google 沒有標注這一版有已被利用的漏洞。
- 這個月七次穩定版更新共修了 466 個安全問題，Critical 24 個。9 月 8 日的 153 與 22 日的 154 兩個大版本就占了 338 個。

## iOS 26.7.1、iPadOS 26.7.1（同日另有 27.0.1）

> 2026-09-28 · [26.7.1 公告](https://support.apple.com/en-us/149226){target="_blank"} · [安全性更新發布頁](https://support.apple.com/en-us/100100){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>只修一個漏洞，CoreGraphics 的越界寫入（CVE-2026-86950），處理惡意製作的檔案可能導致任意程式碼執行。Apple 的公告寫明，他們接獲報告，這個問題可能已被用在針對特定人士、極為精密的攻擊，對象是 iOS 27 之前的版本。CISA 在 9 月 29 日把它收進 KEV。
- CoreGraphics 是系統繪製圖形與處理 PDF 的元件，許多 app 開啟圖片與文件時都會經過它。觸發條件是處理一個惡意製作的檔案，Apple 沒有說明檔案怎麼送到裝置上。
- 還在 26.x 的人今天就更新到 26.7.1。iPad Pro 12.9 吋三代、11 吋一代、Air 3、iPad 8 與 mini 5 升不上 27，只能裝這一版。
- 已經在 27 的人照常更新到 27.0.1。Apple 在發布頁註記 27.0.1 沒有公布任何 CVE 項目，9 月 14 日的 27 公告裡也沒有這個 CVE，26.7.1 公告對 27 的說法只有攻擊發生在 27 之前的版本。
- Apple 描述的對象是特定人士。長期可能被鎖定的人更新之外，也開啟鎖定模式（見本頁開頭的「iPhone 與 iPad」），公告沒有說明鎖定模式能否擋下這個漏洞。
- 18.x 線這一輪沒有更新。公告寫的範圍是 iOS 27 之前的版本，字面上涵蓋 18.x，Apple 卻沒有替那條線發布修補，也沒有說明它是否受影響。還在 18.x 的機型最新仍是 8 月 17 日的 18.7.10。10 月 26 日的 18.7.11 補上了這個修補（見 iOS 27.2 那一則）。
- 同日另有 macOS Tahoe 26.7.1 與 Sequoia 15.8.1 修同一個漏洞，見下一則。

## macOS Tahoe 26.7.1、Sequoia 15.8.1（同日另有 Golden Gate 27.0.1）

> 2026-09-28 · [Tahoe 26.7.1 公告](https://support.apple.com/en-us/149228){target="_blank"} · [Sequoia 15.8.1 公告](https://support.apple.com/en-us/149229){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>兩條舊線各修一個漏洞，都是 CoreGraphics 的越界寫入（CVE-2026-86950），處理惡意製作的檔案可能導致任意程式碼執行。CISA 在 9 月 29 日把它收進 KEV，收錄範圍寫明包含 macOS。
- 兩份 macOS 公告附的利用說明跟 iOS 那份相同，寫的是 iOS 27 之前的版本可能已被用在針對特定人士、極為精密的攻擊。Mac 上有沒有出現攻擊，公告沒有交代。同一個元件、同一個 CVE，又進了 CISA 的目錄，依本頁判準列為立刻。
- 還在 Tahoe 或 Sequoia 的人今天就更新。Golden Gate 27.0.1 同日發布，Apple 註記那一版沒有公布任何 CVE 項目，9 月 14 日的 Golden Gate 27 公告裡也沒有這個 CVE。
- Sonoma 14.x 這一輪同樣沒有對應版本，系統本身最後一次修補仍是 8 月 6 日的 14.8.9（見本頁開頭的「Mac」）。
- iPhone 與 iPad 的對應版本見上一則。

## Windows 2026 年 9 月

> 2026-09-08 · [MSRC](https://msrc.microsoft.com/update-guide){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>截至 9 月 23 日有 2001 個 CVE（Windows 本體 729 個），159 個被評為 Critical，兩個標為已被實際利用，兩個都打得到桌面版。
- 9 月 11 日初次整理時是 1206 個、Critical 119 個，9 月 17 日是 1713 個、137 個。十二天內微軟補進 795 個，Windows 本體只多了 3 個，17 日之後就沒有再變，增加的幾乎都落在其他產品線（Azure Linux 現在佔 718 個）。已被利用的仍是下面兩個，影響範圍與 CVSS 分數也沒有變。
- CVE-2026-81963：Windows Update Stack 提權，影響 Windows 11 的 23H2、24H2、25H2、26H1 與 Windows Server 2025。微軟在資料裡標的是已偵測到利用行為。
- CVE-2026-85880：Windows ALPC（進階本機程序呼叫，系統元件之間互相呼叫的機制）提權，影響 Windows 10 的 1607、1809、21H2、22H2 與 Windows Server 2012 以後。
- 兩個合起來，從 Windows 10 1607 到 Windows 11 26H1 的桌面版都在範圍內。兩個都是提權，CVSS 都是 7.8，都需要先在機器上取得執行機會，配合瀏覽器或文件的漏洞就構成完整的接管。
- Windows 本體的 729 個是這半年最高的一次，同樣以 9 月 23 日的資料重數，8 月是 253 個、7 月是 439 個。數量集中在少數元件上：Windows Biometric Service 64 個、DHCP Server 36 個、NTFS 29 個、Win32k 23 個。
- 對用 Tor Browser 的人來說，這個月兩個被利用的都是提權，作業系統被取得權限之後，上面執行的匿名工具保護不了你。
- 9 月 25 日 CISA 另外把 8 月修掉的 CVE-2026-65660 收進 KEV。這是 SharePoint 的程式碼注入，影響 SharePoint Enterprise Server 2016、2019 與 Subscription Edition，CVSS 8.8，只打得到伺服器，桌面使用者不受影響。微軟在 8 月那份資料的修訂紀錄裡補了一句「As of 9/25/2026, Microsoft had reliable evidence of observed attacks」，已被利用的欄位卻仍是 No，只看那個欄位的話會漏掉。管理 SharePoint 的人要確認 8 月的更新已經裝上。
- 10 月 28 日微軟又修訂一次，總數增加到 2988 個、Critical 183 個。9 月 23 日之後補進的 977 個裡，Azure Linux 佔 640 個、Edge 佔 145 個，另有 192 個沒有列出受影響的產品，Windows 本體沒有增加。標為已被實際利用的仍是本則開頭那兩個。

## Android 2026 年 9 月

> 修補等級 2026-09-05 · [Google 公告](https://source.android.com/docs/security/bulletin/2026/2026-09-01){target="_blank"} · [Pixel 更新公告](https://source.android.com/docs/security/bulletin/pixel/2026/2026-09-01){target="_blank"} · [GrapheneOS 發布頁](https://grapheneos.org/releases){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>Android 安全公告本身沒有提到任何項目正在被實際利用。9 月 15 日另外發布的 Pixel 更新公告寫明 CVE-2026-58704 有跡象可能正遭到有限度、針對性的利用，CISA 隔天把它收進已知遭利用漏洞目錄（KEV）。
- CVE-2026-58704 在 Pixel 的行動數據機裡，是權限檢查的邏輯錯誤，可以用來提權，Google 評為 High。攻擊者需要在實體上鄰近目標，但不需要使用者做任何動作。Pixel 更新到 2026-09-05 修補等級才涵蓋，還停在 2026-09-01 的 Pixel 要盡快更新。Pixel 更新公告只涵蓋 Google 自己的手機，其他廠牌的狀況要看各自的公告。
- 公告在 9 月 8 日發布，漏洞明細回來了，所以這一則的數字直接來自 Google 的公告。
- 180 個 CVE，32 個評為 Critical、148 個 High。分成 2026-09-01 與 2026-09-05 兩個修補等級，裝置顯示 2026-09-05 或更新才代表兩批都涵蓋。
- 最嚴重的一組在 System 元件，8 個 Critical 的遠端執行程式碼，不需要額外的執行權限，也不需要使用者做任何動作。影響範圍從 Android 14 到 17（CVE-2026-28604、CVE-2026-28618、CVE-2026-28639、CVE-2026-28662、CVE-2026-49882、CVE-2026-49884、CVE-2026-49919、CVE-2026-49921）。
- System 另外有 12 個 Critical 提權與 3 個 Critical 阻斷服務，Framework 有 3 個 Critical。核心那一組的 4 個 Critical 提權裡有 3 個落在受保護的 KVM（Protected KVM）上。
- 晶片廠那一側集中在 Imagination Technologies 25 個與 MediaTek 21 個，都評為 High。
- GrapheneOS 這一側，到 9 月 10 日那版為止提前修好的 CVE 已經涵蓋 Google 排定在 2026 年 10 月到 2027 年 3 月公告的內容。顯示的修補等級在 10 月 2 日那版提高到 2026-09-05。

## Windows 2026 年 8 月

> 2026-08-11 · [MSRC](https://msrc.microsoft.com/update-guide){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>1506 個 CVE（Windows 本體 248 個），134 個被評為 Critical，一個標為已被實際利用。
- CVE-2026-68820：WinSock 的輔助功能驅動程式（Ancillary Function Driver）提權。影響 Windows 10 1607 以後的桌面版與 Windows Server 2012 以後，範圍一路涵蓋到現行版本，還在用舊機的人不要以為與自己無關。
- 提權類漏洞的典型用法是接在別的漏洞後面，先從瀏覽器或文件取得執行機會，再用它取得系統權限。單獨看它需要本機執行條件，串起來就是完整的接管。
- 8 月 18 日 CISA 另外把 4 月修掉的 CVE-2026-33824 收進 KEV，代表它已被實際利用。這是 Windows IKE 服務擴充元件（處理 IPsec 金鑰交換的系統服務）的重複釋放漏洞，未經驗證的攻擊者可以從網路遠端執行程式碼，CVSS 9.8，影響 Windows 10 1607 到 Windows 11 26H1 的桌面版與 Windows Server 2016 以後。4 月之後裝過任何一次每月更新的電腦都已涵蓋，還停在 3 月以前的要立刻更新。
- 這個月修掉的 SharePoint 漏洞 CVE-2026-65660 在 9 月 25 日被收進 KEV，寫在 Windows 2026 年 9 月那則。

## macOS Tahoe 26.6.1、Sequoia 15.7.9、Sonoma 14.8.9

> 2026-08-06 · [26.6.1 公告](https://support.apple.com/en-us/148170){target="_blank"} · [15.7.9 公告](https://support.apple.com/en-us/148171){target="_blank"} · [14.8.9 公告](https://support.apple.com/en-us/148172){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>三條線同時發，各自只修一個問題。單一修補動用三條線，代表 Apple 認為不能等到下次排程。Apple 沒有標注這一項已被實際利用，不過驗證被繞過本身就等於門沒鎖。
- CVE-2026-65400：同一網路上的攻擊者可以在沒有有效憑證的情況下通過螢幕共享（Screen Sharing）的驗證。成因是驗證流程的狀態管理問題。
- CISA 在 8 月 18 日把 CVE-2026-65400 收進 KEV，代表它已被實際利用，依本頁判準列為立刻。
- 有開啟螢幕共享的人優先處理。系統設定裡的「一般」、「共享」可以確認自己有沒有開，平常用不到就關掉，那是最直接的處理方式。

## Android 2026 年 6 月

> 修補等級 2026-06-01 與 2026-06-05 · [Google 公告](https://source.android.com/docs/security/bulletin/2026/2026-06-01){target="_blank"} · [GrapheneOS 發布頁](https://grapheneos.org/releases){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>CVE-2025-48595 被標為可能正在被有限、針對性地利用。它在 Framework 元件，類型是提權（讓程式取得比原本更高的系統權限），嚴重度 High，影響 Android 14、15、16 與 16-qpr2。Google 用「有限、針對性」這個說法時，背後通常是商業間諜軟體對特定對象發動的攻擊，記者與人權工作者是常見的目標。工作性質屬於這一類的人，確認自己的裝置修補等級已經到 2026-06-05 或更新，沒到就先別用它處理敏感聯絡。
- 這是最後一個公開明細完整的月份，Google 公告列出 119 個 CVE。
- 元件分佈的前五大類：System 37 個、Framework 30 個、Qualcomm 閉源元件 19 個、Unisoc 16 個、MediaTek 11 個。其餘散在 Kernel、Imagination 與 Qualcomm 非閉源元件。
- 類型分佈：提權 40 個、阻斷服務 21 個、資訊外洩 6 個、遠端執行程式碼 1 個。提權佔最多是 Android 的常態，攻擊鏈通常先取得執行機會，再靠提權升到系統權限。
- 6 月 18 日的 2026-06-05 等級隨 Android 17 一起發布。

## Windows 2026 年 4 月

> 2026-04-14 · [MSRC](https://msrc.microsoft.com/update-guide){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>682 個 CVE（Windows 本體 139 個），32 個被評為 Critical，兩個標為已被實際利用。
- CVE-2026-32202：Windows Shell 的偽冒漏洞，影響 Windows 10 1607 以後的桌面版與 Windows Server 2012 以後。Shell 是檔案總管與捷徑處理的那一層，偽冒類問題讓惡意檔案在畫面上看起來像正常的東西。
- 另一個是 SharePoint Server 的偽冒漏洞，只影響伺服器。
- 同月修掉的 CVE-2026-33824（Windows IKE 服務擴充元件的遠端執行程式碼）當時沒有標為已被利用，8 月 18 日被 CISA 收進 KEV，細節見 Windows 2026 年 8 月那則。
- 另外，4 月 13 日 CISA 把 2025 年 11 月就修掉的 CVE-2025-60710 收進 KEV，並標注已知被用在勒索軟體攻擊。這是 Windows 工作主機處理程序（Host Process for Windows Tasks）的連結追隨漏洞，已經能在電腦上執行程式的攻擊者可以藉此提權，影響 Windows 11 24H2、25H2 與 Windows Server 2025，微軟當時評為 Important。2025 年 11 月之後裝過任何一次每月更新的電腦都已涵蓋。

---
title: Tails 更新日誌
description: Tails 作業系統各版本更新的中文重點整理，從上游 release notes 翻譯而成，方便台灣與華語讀者快速掌握每次發布的關鍵變更、安全修補與 Tor 連線改善。
icon: material/usb-flash-drive-outline
digest:
  name: Tails
  devices: [tails]
  basis: 依官方發布形式分級
---

# :material-usb-flash-drive-outline: Tails 更新日誌

[Tails](../tools/what-is-tails.md) 作業系統的版本發布整理，從上游 release notes 條列摘譯。新版本永遠在最上面。

## 急迫程度怎麼判斷

- <span class="urg-tag urg-tag--now">立刻</span>Tails 官方發出的緊急安全釋出，版本號帶第三碼（例如 7.10.1）。上游判斷不能等到下次排程，代表漏洞後果嚴重。
- <span class="urg-tag urg-tag--soon">儘快</span>例行排程版本，但修補涵蓋核心提權（程式取得系統最高權限）、沙箱逃逸（程式突破隔離環境，碰到系統其他部分）或 Tor Browser 的重要安全更新。
- <span class="urg-tag urg-tag--routine">一般</span>其餘例行版本，以功能與硬體支援為主。

Tails 上的漏洞後果跟一般作業系統不同。取得管理員權限等於失去匿名保護，攻擊者看得到你在 Tails 裡做的每一件事，所以這一頁的「立刻」比其他頁更值得當真。

這一頁的「立刻」依據的是官方的發布形式，不是已經有人在攻擊。多數條目會明寫「目前尚未發現實際被利用案例」，那不代表可以拖：官方判斷嚴重到不能等下次排程，才會單獨發一個緊急版本。iOS 與 Windows 那幾頁的「立刻」需要實際被利用的證據，門檻的基礎跟這裡不同。

Tails 官方只區分緊急釋出與排程釋出，中間那一層是社群志工讀完公告後補的判斷。判斷不確定時以較高一級為準。

## Tails 7.19.1

> 2026-12-17 · [上游公告](https://tails.net/news/version_7.19.1/){target="_blank"} · [7.19 已知漏洞公告](https://tails.net/security/known_security_vulnerabilities_in_7.19/){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>緊急釋出，修補 Linux 核心的多個安全漏洞，同時修好 7.19 在部分電腦上無法開機的問題。Tails 另外發了一份 7.19 的已知漏洞公告，要求儘快升級。上游沒有提到已被實際利用。
- 核心升到 6.12.122，涵蓋 Debian 12 月 16 日的核心安全公告（DSA-6716-1）。Tails 的公告沒有列出修了哪些漏洞。
- 7.19 在部分過去能正常使用的電腦上，開機停在開機選單（Boot Loader）之後就無法繼續（issue 22014）。卡在 7.19 的人可以換一台電腦、或輪流試不同的 USB 連接埠開機，再自動升級到 7.19.1，都不行的話改用手動升級。
- 用 ISO 映像檔（給 DVD 與虛擬機用的版本）寫進 USB 隨身碟的 Tails，這一版起會拒絕開機，用 Rufus 寫入時特別容易遇到。USB 隨身碟要用 USB 映像檔安裝。
- 可從 Tails 7.0 以後版本自動升級。全新安裝會清除既有的 Persistent Storage。

## Tails 7.19

> 2026-12-08 · [上游公告](https://tails.net/news/version_7.19/){target="_blank"} · [7.18 已知漏洞公告](https://tails.net/security/known_security_vulnerabilities_in_7.18/){target="_blank"}

- <span class="urg-tag urg-tag--soon">儘快</span>例行排程版本，帶進 Tor Browser 的安全更新。Tails 另外發了一份 7.18 的已知漏洞公告，要求儘快升級。上游沒有提到已被實際利用。
- Tor Browser 升至 16.0.4，基底更新到 153.9.0esr，Mozilla 的 ESR 153.9 公告列了 103 個 CVE（見 [Tor 更新日誌](./tor.md)）。Tor 用戶端升至 0.4.9.18，帶兩個 TROVE 編號。
- 核心升到 6.12.121，涵蓋 Debian 12 月 7 日的核心安全公告（DSA-6688-1）。LibreOffice 從 25.2.3 升到 26.8.3。
- Persistent Storage 快滿的時候會跳出警告。Persistent Storage 設定裡的「其他軟體」（Additional Software）改名為「Debian 套件」（Debian Packages），「應用程式」（Applications）一節改名為「內建應用程式的資料」（Data from Included Apps）。
- 7.19 在部分電腦上無法開機，12 月 17 日的 7.19.1 修好了（見上一則）。7.17.1 暫時移除的 uBlock Origin，7.19 的公告仍然沒有提到是否加回來。
- 可從 Tails 7.0 以後版本自動升級。全新安裝會清除既有的 Persistent Storage。

## Tails 7.18

> 2026-11-24 · [上游公告](https://tails.net/news/version_7.18/){target="_blank"} · [7.17.1 已知漏洞公告](https://tails.net/security/known_security_vulnerabilities_in_7.17.1/){target="_blank"}

- <span class="urg-tag urg-tag--soon">儘快</span>例行排程版本，帶進 Tor Browser 的安全更新。Tails 另外發了一份 7.17.1 的已知漏洞公告，要求儘快升級。上游沒有提到已被實際利用。
- Tor Browser 升至 16.0.3，基底更新到 153.8.0esr，Mozilla 的 ESR 153.8 公告列了 85 個 CVE（見 [Tor 更新日誌](./tor.md)）。Tor 用戶端升至 0.4.9.17，那是主要影響中繼的緊急釋出，帶兩個 TROVE 編號。
- 修好 OnionShare 的聊天功能（issue 21833）。回報的內容是從 7.14 起，在 Tails 裡開啟聊天室、再用 Tor Browser 連進去就會出錯。上游 11 月 23 日發布的 OnionShare 2.7.3 修了接收模式的問題，影響範圍是 2.6.4 到 2.7.2（見 [OnionShare 更新日誌](./onionshare.md)），不包含 Tails 內建、Debian 打包的 2.6.3。
- 核心升到 6.12.118，涵蓋 Debian 11 月 22 日的核心安全公告（DSA-6652-1）。建置紀錄寫明 Debian 安全更新取自 11 月 24 日的快照，比對套件清單後，Kerberos（DSA-6650-1）、WebKitGTK（DSA-6647-1）、GPGME（DSA-6646-1）與 LibreOffice（DSA-6635-1）都是修補後的版本。
- 同一天發布的 Zstandard 壓縮函式庫公告（DSA-6657-1）沒有趕上，7.18 裝的仍是修補前的 libzstd。7.17.1 暫時移除的 uBlock Origin，7.18 的公告沒有提到是否加回來。
- 可從 Tails 7.0 以後版本自動升級。全新安裝會清除既有的 Persistent Storage。

## Tails 7.17.1

> 2026-11-17 · [上游公告](https://tails.net/news/version_7.17.1/){target="_blank"} · [uBlock Origin 安全公告](https://github.com/gorhill/uBlock/security/advisories/GHSA-cmqw-9r2w-6wv2){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>緊急釋出，修補 Tails 的 Tor Browser 內建的廣告封鎖擴充套件 uBlock Origin 的嚴重漏洞。上游寫明目前沒有發現這項攻擊被實際利用。
- 漏洞是一鍵觸發的 universal XSS（跨站腳本攻擊，讓一個網站把程式碼塞進其他網站）。惡意網站只要騙你在它的頁面上點一下，就能改變你之後造訪的任何網站，竊取或竄改那些網站上的資料。公告寫明任何你造訪的網站都相對容易做到。
- Tor Browser 的安全等級設在「標準」與「較安全」都受影響，「最安全」不受影響。漏洞植入的惡意設定會在重新啟動 Tails 後清除，還沒升級的人可以先把安全等級調到「最安全」。
- 這一版的做法是暫時移除 uBlock Origin，Tails 寫明會盡快加回來。uBlock Origin 的上游公告（GHSA-cmqw-9r2w-6wv2，評為 High）寫明 11 月 1 日收到回報，問題出在網頁可以把元素選取器（element picker）嵌進 iframe 並操控它，加入任意的受信任過濾規則。修補分三次進到 1.75.2、1.75.4 與 1.76.0。單獨下載的 Tor Browser 沒有內建 uBlock Origin，不受這一項影響。
- 核心升到 6.12.117，涵蓋 Debian 11 月 13 日的核心安全公告（DSA-6628-1），部分韌體套件也一併更新，改善顯示卡、Wi-Fi 等較新硬體的支援。
- Tor Browser 維持 16.0.1，tor 維持 0.4.9.16，11 月 13 日的 tor 0.4.9.17 仍晚於這一版。
- 可從 Tails 7.0 以後版本自動升級。全新安裝會清除既有的 Persistent Storage。

## Tails 7.17

> 2026-11-11 · [上游公告](https://tails.net/news/version_7.17/){target="_blank"} · [7.16 已知漏洞公告](https://tails.net/security/known_security_vulnerabilities_in_7.16/){target="_blank"}

- <span class="urg-tag urg-tag--soon">儘快</span>例行排程版本，帶進 Tor Browser 的安全更新。Tails 另外發了一份 7.16 的已知漏洞公告，要求儘快升級。上游沒有提到已被實際利用。
- Tor Browser 升至 16.0.1，基底更新到 153.7.0esr，Mozilla 為這一版列了 81 個 CVE（見 [Tor 更新日誌](./tor.md)）。Tor 用戶端升至 0.4.9.16，那是只影響目錄權威的緊急釋出。
- 核心升到 6.12.116，涵蓋 Debian 11 月 2 日與 11 月 8 日的兩份核心安全公告（DSA-6602-1、DSA-6616-1）。7.16 那一則提到沒趕上的 ImageMagick（DSA-6593-1）這次也裝了修補後的版本，連同 11 月 4 日的後續公告（DSA-6611-1）一起涵蓋。
- 已知漏洞公告一樣沒有列出清單。7.17 的建置紀錄寫明 Debian 安全更新取自 11 月 10 日的快照，比對套件清單，zlib（DSA-6613-1）、NSS（DSA-6599-1）、vim（DSA-6600-1 與 6600-2）與 apt（DSA-6607-1）都是修補後的版本。公告本身只列了 Tor Browser、tor 與核心三項。
- 11 月 13 日的 tor 0.4.9.17 與同一天的核心公告（DSA-6628-1，6.12.117）都晚於這一版。
- 可從 Tails 7.0 以後版本自動升級。全新安裝會清除既有的 Persistent Storage。

## Tails 7.16

> 2026-10-30 · [上游公告](https://tails.net/news/version_7.16/){target="_blank"} · [7.15.1 已知漏洞公告](https://tails.net/security/known_security_vulnerabilities_in_7.15.1/){target="_blank"}

- <span class="urg-tag urg-tag--soon">儘快</span>例行排程版本，帶進 Tor Browser 與 tor 的安全更新。Tails 另外發了一份 7.15.1 的已知漏洞公告，要求儘快升級。上游沒有提到已被實際利用。
- Tor Browser 從 15.0.26 升至 16.0，基底換成 Firefox ESR 153，設定頁也跟著 Firefox 的改版全面重整，細節見 [Tor 更新日誌](./tor.md)。Tor 用戶端升至 0.4.9.15，那是加強中繼端阻斷服務防禦的安全釋出，逐條列在上游的 [ChangeLog](https://gitlab.torproject.org/tpo/core/tor/-/blob/tor-0.4.9.15/ChangeLog){target="_blank"}。
- 修好 Thunderbird 的 OpenPGP 功能（issue 21841）。
- 已知漏洞公告一樣沒有列出清單，7.15.1 的套件清單也已經從 Tails 網站撤下，這次無法逐份比對新納入的 Debian 公告。7.16 的建置紀錄（build manifest）寫明 Debian 安全更新取自 10 月 29 日的快照。10 月 23 日以後的公告裡，HEIF 與 AVIF 影像的 libheif（DSA-6583-1）與壓縮函式庫 brotli（DSA-6582-1）裝的都是修補後的版本，10 月 29 日 ImageMagick 函式庫的公告（DSA-6593-1）沒有趕上。
- 核心維持 6.12.113，Debian 11 月 2 日的核心安全公告（DSA-6602-1）晚於這一版。11 月 4 日的 tor 0.4.9.16 與 11 月 10 日的 Tor Browser 16.0.1 也都在這一版之後。
- 可從 Tails 7.0 以後版本自動升級。全新安裝會清除既有的 Persistent Storage。

## Tails 7.15.1

> 2026-10-23 · [上游公告](https://tails.net/news/version_7.15.1/){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>緊急釋出，目的是移除遭到入侵的憑證機構。上游寫明目前沒有發現出口節點利用這項攻擊。
- Tor Browser 升至 15.0.26，修補 CVE-2026-113470。eMudhra 這家憑證機構的中繼憑證遭到盜用，Mozilla 在 10 月 17 日封鎖了它的憑證，Tor Browser 15.0.26 同樣封鎖 eMudhra 的所有憑證（細節見 [Tor 更新日誌](./tor.md)）。
- 攻擊者握有遭盜用的中繼憑證，就能冒充任何網站，連線用了 HTTPS 也一樣。公告寫明出口節點、出口節點的網路業者或政府都有能力這樣做，onion 網站不受影響。
- Tor Browser 以外的應用程式靠 Debian 的 ca-certificates 套件判斷憑證是否可信，這一版也一併更新。對應的是 Debian 10 月 20 日的 DSA-6572-1，移除 emSign ECC Root CA - G3 與 Comodo AAA Services root 兩張根憑證，整個系統都不再信任 eMudhra 那一批憑證。
- 比對 7.15.1 的套件清單，7.15 未納入的幾份 Debian 公告這次都已納入。核心從 6.12.111 升到 6.12.113，涵蓋 10 月 16 日的核心安全公告 DSA-6568-1，curl（DSA-6558-1）、JPEG XL（DSA-6564-1）與 expat（DSA-6566-1）也都是修補後的版本。公告本身沒有提到這些套件。
- tor 維持 0.4.9.14，10 月 28 日的 0.4.9.15 晚於這一版。
- 可從 Tails 7.0 以後版本自動升級。全新安裝會清除既有的 Persistent Storage。

## Tails 7.15

> 2026-10-13 · [上游公告](https://tails.net/news/version_7.15/){target="_blank"} · [7.14 已知漏洞公告](https://tails.net/security/known_security_vulnerabilities_in_7.14/){target="_blank"}

- <span class="urg-tag urg-tag--soon">儘快</span>例行排程版本，帶進 Tor Browser 與 tor 的安全更新。Tails 另外發了一份 7.14 的已知漏洞公告，要求儘快升級。上游沒有提到已被實際利用。
- Tor Browser 從 15.0.24 升至 15.0.25，從 Firefox 158 backport 安全修補，細節見 [Tor 更新日誌](./tor.md)。Tor 用戶端升至 0.4.9.14，那是一次帶三個 TROVE 編號的安全釋出，逐條列在上游的 [ChangeLog](https://gitlab.torproject.org/tpo/core/tor/-/blob/tor-0.4.9.14/ChangeLog){target="_blank"}。
- 已知漏洞公告一樣沒有列出清單。拿 7.15 的套件清單對過 9 月 29 日之後的 Debian 安全公告，7.14 沒趕上的四份都裝進去了：OpenSSL（DSA-6531-1，13 個 CVE）、pcre2（DSA-6530-1）、WebKitGTK（DSA-6534-1，連同 10 月 2 日的回歸修正）與 libpng（DSA-6537-1）。
- 9 月 30 日之後新發的公告，裝進去的有五份。開啟檔案就可能觸發的是 LibreOffice（DSA-6543-1，6 個 CVE）、Ghostscript（DSA-6550-1）與 SVG 影像的 librsvg（DSA-6555-1），另外兩份是 xz-utils（DSA-6549-1）與讀寫 NTFS 磁碟的 ntfs-3g（DSA-6557-1）。後者跟 Tails 的用法直接相關，插上一顆來源不明的 Windows 隨身碟時，處理檔案系統的正是它。
- 核心維持 6.12.111，Debian 10 月 16 日的核心安全公告（DSA-6568-1）晚於這一版。curl（DSA-6558-1）、JPEG XL（DSA-6564-1）與 expat（DSA-6566-1）的公告也都在 10 月 14 日之後，7.15 裝的仍是修補前的版本。
- 更新部分韌體套件，改善較新硬體的顯示卡與 Wi-Fi 支援。
- 可從 Tails 7.0 以後版本自動升級。全新安裝會清除既有的 Persistent Storage。

## Tails 7.14

> 2026-09-30 · [上游公告](https://tails.net/news/version_7.14/){target="_blank"} · [7.13 已知漏洞公告](https://tails.net/security/known_security_vulnerabilities_in_7.13/){target="_blank"}

- <span class="urg-tag urg-tag--soon">儘快</span>例行排程版本，帶進 Tor Browser 與 tor 的安全更新。Tails 另外發了一份 7.13 的已知漏洞公告，要求儘快升級。上游沒有提到已被實際利用。
- Tor Browser 從 15.0.23 升至 15.0.24，基底換成 140.17.0esr 並從 Firefox 157 backport 安全修補，發布檔也改用新的 GPG 子金鑰簽署，細節見 [Tor 更新日誌](./tor.md)。
- Tor 用戶端升至 0.4.9.13，那是一次帶十個 TROVE 編號的安全釋出，其中一項讓惡意的 onion 服務有機會打破 Tor Browser 的第一方隔離，逐條列在上游的 [ChangeLog](https://gitlab.torproject.org/tpo/core/tor/-/blob/tor-0.4.9.13/ChangeLog){target="_blank"}。
- 已知漏洞公告同樣沒有列出清單，只指向 Tor Browser 的發布說明與 7.13 之後的 Debian 安全公告。拿 7.14 的套件清單對過 9 月 16 日之後發布的 Debian 公告，tor 之外裝進去的有九份。xdg-dbus-proxy（DSA-6510-1）的訊息過濾可以被繞過，惡意的 Flatpak app 可能在沙箱外執行任意程式碼。Flatpak 本身（DSA-6524-1）另有 8 個 CVE，後果是阻斷服務或資訊外洩。
- 開啟檔案就可能觸發的有四份：HEIF 與 AVIF 影像的 libheif（DSA-6523-1）、PostScript 與 PDF 的 Ghostscript（DSA-6516-1）、LibreOffice（DSA-6512-1）與 GIMP（DSA-6509-1），處理惡意檔案時可能執行任意程式碼。rsync（DSA-6527-1）升到 3.5.0，一次修了 33 個 CVE，整批的後果包含本機提權。另外兩份是 BIND 的 DNS 工具（DSA-6505-1）與核心。
- 核心從 6.12.107 升到 6.12.111，對應 Debian 9 月 29 日的核心安全公告 DSA-6528-1。
- 沒趕上這一版的有 Debian 9 月 30 日的 OpenSSL 公告（DSA-6531-1，13 個 CVE）與 9 月 29 日的 pcre2（DSA-6530-1），7.14 裝的仍是修補前的版本。WebKitGTK（DSA-6534-1）與 libpng（DSA-6537-1）的公告在 10 月 1 日，晚於 7.14 發布。
- 修掉以韓文啟動工作階段時預設鍵盤輸入法錯誤的問題。
- 可從 Tails 7.0 以後版本自動升級。全新安裝會清除既有的 Persistent Storage。

## Tails 7.13

> 2026-09-16 · [上游公告](https://tails.net/news/version_7.13/){target="_blank"} · [7.12 已知漏洞公告](https://tails.net/security/known_security_vulnerabilities_in_7.12/){target="_blank"}

- <span class="urg-tag urg-tag--soon">儘快</span>例行排程版本，帶進 Tor Browser 與 tor 的安全更新。Tails 另外發了一份 7.12 的已知漏洞公告，要求儘快升級。上游沒有提到已被實際利用。
- Tor Browser 從 15.0.21 升至 15.0.23，中間那一版 15.0.22 的變更一併帶進來。15.0.23 修掉兩個安全等級被繞過的問題，調到 Safer 的瀏覽器原本仍然執行得了 WebAssembly，另外從 Firefox 156 backport 安全修補，細節見 [Tor 更新日誌](./tor.md)。
- Tor 用戶端升至 0.4.9.12，那是一次帶七個 TROVE 編號的安全釋出，逐條列在上游的 [ChangeLog](https://gitlab.torproject.org/tpo/core/tor/-/blob/tor-0.4.9.12/ChangeLog){target="_blank"}。
- 已知漏洞公告本身沒有列出清單，只指向 Tor Browser 的發布說明與 7.12 之後的 Debian 安全公告。拿 7.13 的套件清單對過 9 月 3 日之後發布的 Debian 公告，裝進去的修補有四個。libevent（DSA-6493-1）有 8 個 CVE，DNS、RPC 與 bufferevent 有越界存取，evbuffer 有 use-after-free，可能被用來執行任意程式碼，tor 本身就連結這個函式庫。
- libde265（DSA-6486-1）的 H.265 解碼器與 GStreamer（DSA-6489-1）的 Opus 解碼器，處理惡意的影片或音訊檔時可能執行任意程式碼。jbig2dec（DSA-6488-1）負責解碼 PDF 裡常見的 JBIG2 影像，輸入檢查不足會造成阻斷服務。
- 核心是 6.12.107，對應 Debian 目前最新的核心安全公告 DSA-6477-1。7.12 當時用哪一版核心查不到，所以不算進 7.13 的變更。
- 關機流程簡化。7.10 起關機要在對話框裡確認，現在沒有程式需要關閉、也沒有文件需要儲存時會直接關機。
- 可從 Tails 7.0 以後版本自動升級。全新安裝會清除既有的 Persistent Storage。

## Tails 7.12

> 2026-09-03 · [上游公告](https://tails.net/news/version_7.12/){target="_blank"}

- <span class="urg-tag urg-tag--routine">一般</span>例行排程版本，非緊急安全釋出。公告沒有列出這一版修掉的漏洞，上游也沒有提到已被實際利用。
- Firefox 從 2026 年 9 月起改為兩週發布一次，Tor Browser 與 Tails 跟著改，7.12 是新節奏的第一版。往後的版本會來得更密，自動升級的提示也會更常出現。
- Tor Browser 升至 15.0.21，該版帶有從 Firefox 155 backport 的安全修補。
- Electrum 從 4.7.2 升至 4.8.1。
- 更新部分 firmware 套件，改善較新硬體的支援，包含顯示卡、Wi-Fi 等。
- 可從 Tails 7.0 以後版本自動升級。全新安裝會清除既有的 Persistent Storage。

## Tails 7.11

> 2026-08-19 · [上游公告](https://tails.net/news/version_7.11/){target="_blank"}

- <span class="urg-tag urg-tag--soon">儘快</span>例行排程版本，同時帶入 Linux 核心的安全更新。上游沒有提到這些漏洞有實際攻擊案例。
- Tor Browser 升至 15.0.20（基於 Firefox ESR 140.14）。
- 核心升至 6.12.101，涵蓋 Debian 安全公告 DSA-6415-1 的 28 個漏洞，影響包含提權、阻斷服務與資訊外洩。這一則以下的細節取自 Debian 的安全公告與 Tails 的原始碼倉庫，Tails 官方公告本身只寫了 Tor Browser 升級與 Persistent Storage 修正兩項。
- 修正部分電腦上 Persistent Storage 無法解鎖的問題。啟用流程原本會等待 `udevadm settle`，無關的硬體問題會讓這一步逾時或失敗，現已不再等待。
- 新增核心參數 `proc_mem.force_override=ptrace`，阻擋行程直接改寫自己的記憶體映射，提高提權漏洞的利用難度。
- 抗審查連線設定改為自動從 Tor Browser 匯入 Moat fronts 與 reflectors，減少因設定過期而連不上的情況。
- flatpak 套件跟進 Debian 安全更新，改以 1.16.6-1~deb13u2 為基礎。
- 可從 Tails 7.0 以後版本自動升級，若自動升級失敗可改用手動升級。全新安裝會清除既有的 Persistent Storage。

## Tails 7.10.1

> 2026-08-05 · [上游公告](https://tails.net/news/version_7.10.1/){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>緊急安全更新，修補 Linux 核心與 expat XML 函式庫的重大漏洞。
- 核心升至 6.12.100，修補 CVE-2026-64560。此漏洞可讓 Tails 內的 Tor Browser 取得管理員權限，造訪的惡意網站若成功利用，可能完整接管 Tails 並進行去匿名化。攻擊難度高，具備政府或商業駭客團隊等級的資源才辦得到，目前尚未發現實際被利用案例。
- expat XML 函式庫升至 2.8.2，修補 DSA-6404-1 這組漏洞。使用 expat 的應用程式（LibreOffice、Audacity、Git 等）被誘導開啟惡意檔案時，可能被用來取得管理員權限，後續同樣可能導致接管與去匿名化。目前尚未發現實際被利用案例。
- 移除未使用的 firmware，USB image 與自動升級檔各縮小 70 MB。
- 自動升級改用 zstd 壓縮加快啟動，與 Tails 7.0 起 USB image 的做法一致。
- 此版為安全專用釋出，沿用 7.10 的軟體組合。可從 Tails 7.0 以後版本自動升級。

## Tails 7.10

> 2026-07-23 · [上游公告](https://tails.net/news/version_7.10/){target="_blank"}

- <span class="urg-tag urg-tag--soon">儘快</span>例行排程版本，帶來新的關機流程與影片播放器。上游沒有提到這些變更牽涉實際攻擊案例。
- 改用 GNOME 標準關機流程。關機前會提醒尚未儲存的文件與開啟中的應用程式，並在 60 秒後自動關機。速度略慢，換來更好的資料保護。緊急關機選項仍保留，供需要快速斷電時使用。
- 影片播放器改用 Celluloid，更現代也更可靠，且不具網路存取權限。要線上看影片請改用 Tor Browser，或額外安裝 VLC。此播放器不支援 2011 年（含）以前製造的電腦。
- Tor Browser 升至 15.0.19。
- 更新部分 firmware，改善顯示卡、Wi-Fi 等較新硬體的支援。
- 可從 Tails 7.0 以後版本自動升級，若自動升級失敗可改用手動升級。全新安裝會清除既有的 Persistent Storage。

## Tails 7.9.1

> 2026-07-01 · [上游公告](https://tails.net/news/version_7.9.1/){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>緊急安全更新，修補 Linux 核心兩個本機提權漏洞。
- 修補 CVE-2026-43503（DirtyClone）與 CVE-2026-46331（PACKET_EDIT_MEME），核心升至 6.12.94。此類漏洞可讓 Tails 內的應用程式取得管理員權限，配合其他未知漏洞可能被用於完整接管 Tails 並進行去匿名化。目前尚未發現實際被利用案例。
- Tor Browser 升至 15.0.17。
- Tor 用戶端升至 0.4.9.11。
- 此版為安全專用釋出，除 Tor Browser、核心與 Tor 用戶端外沿用 7.9 的軟體組合。可從 Tails 7.0 以後版本自動升級。

## Tails 7.9

> 2026-06-18 · [上游公告](https://tails.net/news/version_7.9/){target="_blank"}

- <span class="urg-tag urg-tag--routine">一般</span>例行排程版本，非緊急安全釋出。上游沒有提到有實際攻擊案例，這一版本身也不是安全釋出。
- Tor Browser 升至 15.0.16。
- 更新部分 firmware 套件，改善較新硬體的支援，包含顯示卡、Wi-Fi 等。
- 修正在 Secure Boot 憑證已是最新的少數情境下，仍誤跳「憑證過期」通知的問題。
- 未變動 Linux 核心、Thunderbird 與 Debian 底層，沿用 7.8 的軟體組合。可從 Tails 7.0 以後版本自動升級。

## Tails 7.8.1

> 2026-06-04 · [上游公告](https://tails.net/news/version_7.8.1/){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>緊急安全更新，修補 Linux 核心重大漏洞與 Tor 用戶端的多個安全漏洞。
- 修補 Linux 核心漏洞 CVE-2026-43503（核心升至 6.12.90-2），此漏洞可讓 Tails 內的應用程式取得管理員權限，配合其他未知漏洞可能被用於完整接管 Tails 並進行去匿名化。目前尚未發現實際被利用案例。
- Tor 用戶端升至 0.4.9.9，修補多個安全漏洞。
- 此版為安全專用的緊急釋出，未變動 Tor Browser、Thunderbird 與 Debian 底層版本，沿用 7.8 的軟體組合。可從 Tails 7.0 以後版本自動升級。

## Tails 7.8

> 2026-05-21 · [上游公告](https://tails.net/news/version_7.8/){target="_blank"}

- <span class="urg-tag urg-tag--soon">儘快</span>Tor Browser 升至 15.0.14（基於 Firefox ESR 140.11）。上游沒有提到這些漏洞有實際攻擊案例。
- 修補 Linux 核心本機提權漏洞「Fragnesia」（同步緩解「Dirty Frag」）。此類漏洞可讓 Tails 內的應用程式取得管理員權限，配合其他未知漏洞可能被用於完整接管 Tails 並進行去匿名化。
- 修補 Flatpak 透過 Yelp 逃逸沙箱的問題，yelp 升至 42.2-4tails1。
- 修補 CVE-2026-46529（evince）、CVE-2026-41989（libgcrypt20）、CVE-2026-41054（haveged）。
- 移除內建 Thunderbird。仍可透過 Persistent Storage 的 additional software 自動安裝，每次啟動 Tails 時拉取 Debian 倉庫的最新版本。原因是 Tails 釋出節奏跟著 Firefox，Debian 的 Thunderbird 新版通常稍晚才到，過去導致 Tails 內建版本常帶已知漏洞。
- 底層升級至 Debian Trixie 13.5。
- Secure Boot CA 升級通知改為只在 Secure Boot 已啟用時才顯示，避免在停用情境下出現混淆訊息。
- WhisperBack 錯誤回報加入已安裝的 Flatpak 應用程式與 runtimes 清單。

## Tails 7.7.3

> 2026-05-12 · [上游公告](https://tails.net/news/version_7.7.3/){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>緊急安全更新，修補 Linux 核心與 Tor 相關元件的重大漏洞。
- 修補 Linux 核心漏洞「Dirty Frag」（核心升至 6.12.86），此漏洞可讓 Tails 內的應用程式取得管理員權限，配合其他未知漏洞可能被用於完整接管 Tails 並進行去匿名化。目前尚未發現實際被利用案例。
- Tor Browser 升至 15.0.12。
- Tor 用戶端升至 0.4.9.8。
- Thunderbird 升至 140.10.1。

## Tails 7.7.2

> 2026-05-04 · [上游公告](https://tails.net/news/version_7.7.2/){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>緊急安全更新，修補 Linux 核心漏洞「Copy Fail」（核心升至 6.12.85）。
- 此漏洞可讓 Tails 內的應用程式取得管理員權限，配合其他未知漏洞可能被用於完整接管 Tails 並進行去匿名化。目前尚未發現實際被利用案例。

## Tails 7.7.1

> 2026-04-30 · [上游公告](https://tails.net/news/version_7.7.1/){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>緊急安全更新，修補 Tor Browser 多個漏洞。上游明說目前尚未發現這些漏洞被實際利用。
- Tor Browser 升至 15.0.11，修補 Firefox 140.10.1 多個漏洞。
- Thunderbird 升至 140.10.0。
- 停止支援以 ISO 映像從 USB 隨身碟開機，ISO 映像僅供 DVD 與虛擬機使用，USB 隨身碟請改用 USB image（自 2019 年起為推薦做法）。

## Tails 7.6

> 2026-03-26 · [上游公告](https://tails.net/news/version_7.6/){target="_blank"}

- <span class="urg-tag urg-tag--routine">一般</span>例行排程版本，非緊急安全釋出。公告沒有列出這一版修掉的漏洞，上游也沒有提到已被實際利用。
- Tor 連線助理可以直接協助取得[橋接](../tools/tor-browser-advanced.md)。橋接是不公開列出的 Tor 中繼，網路封鎖 Tor 時可以當成連進 Tor 的第一站。選擇自動連線而連不上時，畫面會多出「依所在區域請求 Tor 橋接」的選項。
- Tails 透過 Tor Project 的 Moat API 下載較可能在當地有效的橋接，這段連線用網域前置（domain fronting，把連線偽裝成連向其他網站的技術）規避封鎖。Tails 以外的 Tor Browser 從 11.5 版起就用同一套做法。
- 內建的密碼管理器從 KeePassXC 改成 GNOME 的 Secrets。兩者的檔案格式相同，Secrets 會自動嘗試解鎖原本在 KeePassXC 使用的資料庫，螢幕小鍵盤、游標大小等無障礙功能也能再次搭配使用。仍需要 KeePassXC 進階功能的人，可以把它安裝成 Persistent Storage 的附加軟體（additional software）。
- Tor Browser 升至 15.0.8，Thunderbird 升至 140.8.0，Electrum 從 4.5.8 升至 4.7.0。
- 更新部分 firmware 套件，改善較新硬體的支援，包含顯示卡、Wi-Fi 等。
- 修正土耳其語環境下的自動升級，以及 Thunderbird 遷移通知裡「了解更多」按鈕的問題。
- 可從 Tails 7.0 以後版本自動升級。全新安裝會清除既有的 Persistent Storage。

## Tails 7.1

> 2025-10-14 · [上游公告](https://tails.net/news/version_7.1/){target="_blank"}

- <span class="urg-tag urg-tag--routine">一般</span>例行排程版本，非緊急安全釋出。公告沒有列出這一版修掉的漏洞，上游也沒有提到已被實際利用。
- Tails 裡的 Tor Browser 首頁改成離線頁面，外觀與 Tails 以外的 Tor Browser 首頁相近，啟動時不再載入 Tails 網站上的線上頁面。
- 開啟需要管理員密碼的應用程式、而歡迎畫面沒有設定管理員密碼時，提示訊息改寫得更清楚。
- Tor Browser 升至 14.5.8，Tor 用戶端升至 0.4.8.19，Thunderbird 升至 140.3.0。
- 移除 `ifupdown` 套件。
- Tor Browser 的新分頁不再顯示 Tor 連線不由 Tor Browser 管理的訊息（[#21215](https://gitlab.tails.boum.org/tails/tails/-/issues/21215){target="_blank"}）。
- 可從 Tails 7.0 以後版本自動升級。全新安裝會清除既有的 Persistent Storage。

## Tails 6.18

> 2025-07-25 · [上游公告](https://tails.net/news/version_6.18/){target="_blank"}

- <span class="urg-tag urg-tag--routine">一般</span>例行排程版本，非緊急安全釋出。公告沒有列出這一版修掉的漏洞，上游也沒有提到已被實際利用。
- 可以用 WebTunnel 橋接連上 Tor 網路。WebTunnel 把連線偽裝成一般的網頁流量，在 obfs4 橋接被封鎖的地方仍有機會連上。WebTunnel 橋接可以從 [Tor Project 的橋接發放網站](https://bridges.torproject.org/){target="_blank"}取得。
- Tor Browser 升至 14.5.5，Thunderbird 升至 128.12.0。
- 可從 Tails 6.0 以後版本自動升級。全新安裝會清除既有的 Persistent Storage。

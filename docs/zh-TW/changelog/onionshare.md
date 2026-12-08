---
title: OnionShare 更新日誌
description: OnionShare 各版本更新的中文重點整理，從上游 changelog 與安全公告翻譯而成，方便台灣與華語讀者掌握安全修補與新功能。
icon: material/share-variant
digest:
  name: OnionShare
  devices: [windows, mac, linux]
  basis: 有安全修補就標儘快
---

# :material-share-variant: OnionShare 更新日誌

[OnionShare](../tools/onionshare.md) 的版本發布整理，從上游 changelog 與安全公告條列摘譯。新版本永遠在最上面。

OnionShare 的發版節奏比 Tor Browser 與 Tails 慢很多，2.6.3 到 2.6.4 之間隔了十五個月。長時間沒有新版屬於正常狀態，重點放在每次釋出的安全修補有沒有打到自己的用法。

## 急迫程度怎麼判斷

- <span class="urg-tag urg-tag--soon">儘快</span>該版含安全修補。OnionShare 的服務在執行期間是對外可觸及的，修補通常關係到誰讀得到你分享的內容。
- <span class="urg-tag urg-tag--routine">一般</span>功能、相依套件與打包更新。

這一頁的「儘快」涵蓋所有安全修補，不分類別與嚴重度，篩選比[作業系統與瀏覽器](os-browsers.md)那一頁寬。看到儘快時要自己讀一下條目內容判斷輕重。

發版節奏慢，目前沒有出現過需要當天更新的等級，所以這一頁還沒有「立刻」。

## OnionShare 2.7.3

> 2026-11-23 · [上游發布頁](https://github.com/onionshare/onionshare/releases/tag/v2.7.3){target="_blank"} · [GHSA-c2xx-7wjr-f25x](https://github.com/onionshare/onionshare/security/advisories/GHSA-c2xx-7wjr-f25x){target="_blank"}

- <span class="urg-tag urg-tag--soon">儘快</span>修補一個接收模式的安全問題，影響 2.6.4 到 2.7.2。安全公告 GHSA-c2xx-7wjr-f25x 沒有 CVE 編號，嚴重度評為中等。公告附了在實際執行的服務上驗證過的重現步驟，沒有提到已被實際利用。
- 接收模式設成只收文字訊息、不收檔案時，OnionShare 拒收檔案之前會先把整個請求內容讀進記憶體，上傳大小上限的預設值又是不限制，取得接收網址的寄件人可以讓開著接收模式的電腦耗用大量記憶體。發布說明寫明單次請求的影響上限是 1 GB。這一版改成不必讀完請求內容就直接拒收。公告附的測試裡，有設上傳大小上限（2.7 新增）的服務會直接回應錯誤（HTTP 413），不會把整個請求內容讀進記憶體。
- 其餘的錯誤修正包含接收模式收到含非 ASCII 字元的檔名時改用轉寫保留可讀的檔名，以及自動改用其他 Tor 控制連接埠時陷入迴圈的問題。另外更新了 Tails 的網址、波斯文、阿爾巴尼亞文、法文與簡體中文的翻譯，以及相依套件。
- Tails 內建 Debian 打包的 2.6.3，不在這則公告的影響範圍。11 月 24 日的 Tails 7.18 另外修好了聊天功能在 Tails 上無法使用的問題（見 [Tails 更新日誌](./tails.md)）。

## OnionShare 2.7.2

> 2026-11-07 · [上游發布頁](https://github.com/onionshare/onionshare/releases/tag/v2.7.2){target="_blank"} · [GHSA-vc3q-8pwp-9hw6](https://github.com/onionshare/onionshare/security/advisories/GHSA-vc3q-8pwp-9hw6){target="_blank"}

- <span class="urg-tag urg-tag--soon">儘快</span>修補兩個安全問題，收在同一則安全公告 GHSA-vc3q-8pwp-9hw6，沒有 CVE 編號，嚴重度評為低。公告寫明問題是用自動化程式碼分析與 AI 審查找到、再人工讀程式碼確認，概念驗證沒有實際執行過，也沒有提到已被實際利用。
- 第一個只影響命令列版 `onionshare-cli`，2.6.1 到 2.7.1 都有，桌面版不受影響。分享模式預設會在檔案第一次下載完成後自動停止分享，命令列版會印出「Stopped because transfer is complete」，伺服器與 onion 服務卻沒有關掉，持有網址（與私鑰）的人仍然可以再下載。依賴自動停止來收掉分享的人，以為分享已經結束，實際上還開著。
- 第二個在聊天模式，影響 2.6.2 到 2.7.1。使用者名稱的檢查用的是清理過的版本，儲存與廣播出去的卻是原始輸入。夾帶非 ASCII 的相似字母或雙向文字控制字元（用來切換文字左右方向的隱形字元）的名稱，因此可以讓一個參與者以另一個人的名稱出現在聊天室裡，2022 年 CVE-2022-21696 的修補原本就是要防這件事。顯示時有做跳脫處理，沒有 HTML 注入的問題。公告只排除了桌面版受第一個問題影響，聊天模式的程式碼在桌面版與命令列版共用的 web 模組裡。
- 其餘是建置相關的錯誤修正（打包時從 Tor 封存檔取出 GeoIP 資料、可重現建置的計時器測試）、改用有範圍的 PySide6 列舉、新增匈牙利文翻譯與相依套件更新。

## OnionShare 2.7.1

> 2026-10-29 · [上游發布頁](https://github.com/onionshare/onionshare/releases/tag/v2.7.1){target="_blank"}

- <span class="urg-tag urg-tag--routine">一般</span>錯誤修正與相依套件更新，這一版本身沒有安全修補，也就沒有利用與否的問題。還停在 2.6.5 或更早的人請視同「儘快」，升上來會一併帶進 2.7 的安全修補（GHSA-2pj7-hh2q-hjrh），直接裝 2.7.1 即可。
- 修正 tor 的輸出塞滿子程序的管線、讓程式凍結的問題，Windows 上特別常見。分享單一檔案時不再壓縮，下載中斷之後也可以續傳（range request 的問題）。
- 另外修正三個當機或錯誤：回報沒有訊息的例外時不再因 KeyError 當機、`is_authenticated()` 改成正確地當方法呼叫、Flatpak 版拖放檔案跳出警告後不再當機，重新啟動也不會被鎖定檔擋住。

## OnionShare 2.7

> 2026-10-16 · [上游發布頁](https://github.com/onionshare/onionshare/releases/tag/v2.7){target="_blank"} · [GHSA-2pj7-hh2q-hjrh](https://github.com/onionshare/onionshare/security/advisories/GHSA-2pj7-hh2q-hjrh){target="_blank"}

- <span class="urg-tag urg-tag--soon">儘快</span>補完 2.6.4 那個符號連結（symlink）修補漏掉的一條路徑，影響 2.6.4 與 2.6.5，桌面版與 `onionshare-cli` 都受影響。安全公告只附了概念驗證，沒有提到已被實際利用。
- GHSA-2pj7-hh2q-hjrh 沒有 CVE 編號，嚴重度評為中等（CVSS 4.8）。2.6.4 的 CVE-2026-54706 擋住了資料夾裡的符號連結，分享內容只有單一檔案時走的是另一條下載路徑，那裡沒有檢查。分享的那個檔案本身是指向別處的符號連結時，取得 onion 網址的對方就能讀到 OnionShare 行程讀得到的任何本機檔案。開發者附註，這需要使用者分享錯檔案，或電腦已經遭到入侵才會發生。
- 新增下載模式，可以直接在 OnionShare 裡下載別人用 OnionShare 分享的檔案，不必另外開 Tor Browser。
- 連線設定支援 WebTunnel 橋接（各種傳輸的差別見 [Tor Browser 進階設定](../tools/tor-browser-advanced.md)）。內建的 meek-azure 依上游改名為 meek。
- 接收模式可以設定上傳大小的上限，分成單次上傳與整段服務期間兩種。開著接收模式等陌生人投件時，可以避免磁碟被塞滿。
- Linux 與 macOS 上的本機網頁伺服器改用 UNIX socket，不再開 TCP 連接埠。發布說明沒有交代改動的理由。內建 Tor 與 OnionShare 的快取從 `~/.config` 搬到 `XDG_CACHE_HOME`。
- 內建的 tor 升到 0.4.9.14，驗證 Tor 下載檔用的簽章公鑰也一併更新。修掉接收模式在自動停止的時間到了、大檔還在上傳時拋出例外，以及大檔案的壓縮進度條數值溢位等問題。
- 支援的平台沒有變動，仍是 Windows、macOS、Flatpak 與 Snap。

## OnionShare 2.6.5

> 2026-07-28 · [上游發布頁](https://github.com/onionshare/onionshare/releases/tag/v2.6.5){target="_blank"}

- <span class="urg-tag urg-tag--routine">一般</span>相依套件更新，涵蓋內建的 tor、Python 套件與網頁端相依。這一級是給已經裝了 2.6.4 的人看的，這一版本身沒有安全修補。
- 沒有新功能與行為變更。還停在 2.6.3 或更早的人請視同「儘快」，因為升上來會一併帶進 2.6.4 的兩個安全修補，直接裝 2.6.5 即可。

## OnionShare 2.6.4

> 2026-06-09 · [上游發布頁](https://github.com/onionshare/onionshare/releases/tag/v2.6.4){target="_blank"}

- <span class="urg-tag urg-tag--soon">儘快</span>修補兩個安全問題，影響 2.6.3 與更早的版本，桌面版與 `onionshare-cli` 都受影響，兩者共用同一份 web 模組。兩則安全公告都沒有提到已被實際利用。
- CVE-2026-54706（[GHSA-22p9-r2f5-22mf](https://github.com/onionshare/onionshare/security/advisories/GHSA-22p9-r2f5-22mf){target="_blank"}）：分享模式與網站模式會跟著資料夾裡的符號連結（symlink）走，把連結指向的檔案一併提供出去。分享的資料夾裡若有他人放進來或來源不明的符號連結，取得 onion 網址的對方就能讀到 OnionShare 行程權限範圍內的其他本機檔案。嚴重度評為中等，利用前提是對方要先有辦法把符號連結放進你分享的資料夾。
- CVE-2026-54707（[GHSA-v833-3823-cmhp](https://github.com/onionshare/onionshare/security/advisories/GHSA-v833-3823-cmhp){target="_blank"}）：接收模式勾選「停用檔案上傳」之後，限制沒有落實到實際寫檔那一段。送出特製的 multipart 請求仍會把檔案寫進磁碟，路由處理只是不把它計入上傳紀錄。設定成純文字訊息端點的服務因此可能被寫入非預期的檔案。同一版順手修掉空的 POST 請求會建立空資料夾的問題。
- 相依套件更新，包含內建的 tor 與 flatpak runtime。
- 連線 Tor 的等待期間改為顯示不確定進度並提示使用者，避免以為程式沒有反應。

## OnionShare 2.6.3

> 2025-02-25 · [上游發布頁](https://github.com/onionshare/onionshare/releases/tag/v2.6.3){target="_blank"}

- <span class="urg-tag urg-tag--routine">一般</span>CLI 新增 `--log-filenames`，分享模式與網站模式可以看到哪些網址被造訪過。這一版沒有安全修補。
- 儲存下來的持續性 onion 分頁，可在 OnionShare 啟動並連上 Tor 之後自動開始服務。
- 修好無法取得橋接、無法使用 meek 傳輸的問題，以及橋接查詢沒有回傳結果時的致命錯誤。
- 修好 CLI 關閉時執行緒競爭造成的 segfault，以及分享模式在有人造訪過之後自動停止計時器失效的問題。
- 介面新增愛爾蘭文、斯洛伐克文與坦米爾文，其他語言的翻譯也有增補。
- 文件補齊設定檔各欄位的說明，並加入用 systemd unit 維持持續性 onion 的範例。
- 打包：snap 支援 Ubuntu 24.04 以上，修正 ARM64 的 flatpak 打包，armhf 因為取不到 PySide6 套件暫停支援。

## OnionShare 2.6.2

> 2024-03-21 · [上游發布頁](https://github.com/onionshare/onionshare/releases/tag/v2.6.2){target="_blank"} · [上游的安全公告列表](https://github.com/onionshare/onionshare/security/advisories){target="_blank"}

- <span class="urg-tag urg-tag--soon">儘快</span>全部是安全修補，集中在接收模式與聊天模式的輸入處理。上游沒有提到這些問題已被實際利用。
- 歷史紀錄項目的路徑移除換行字元。
- 接收模式的文字訊息長度上限設為 524288 字元。
- 使用者名稱只允許特定 ASCII 字元並移除控制字元，另補上名稱驗證的例外處理，避免無聲加入聊天室。
- 收到 `disconnect` 事件時強制中斷該使用者的連線。
- 上游在 2026 年 11 月 23 日為這一版的安全修正補發了五則安全公告，來源是 Cure53 的安全審計（報告編號 TTP-03），都沒有 CVE 編號。兩項評為高，聊天室的參與者可以偽造斷線事件、繼續用原本的名稱收發訊息（GHSA-wh24-f3hg-r3h2），以及不出現在使用者清單、也不廣播加入訊息就進入聊天室旁聽（GHSA-r78w-rpvr-g57q）。一項評為中等，使用者名稱夾帶控制字元冒充他人（GHSA-9mxm-qp84-xgx6）。兩項評為低，是接收模式的文字訊息不限長度造成的阻斷服務，以及歷史紀錄的換行處理。還在用 2.6.1 以前版本開聊天室的人，參與者名單可能不完整。

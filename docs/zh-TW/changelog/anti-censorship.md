---
title: 抗審查傳輸更新日誌
description: Snowflake、WebTunnel、lyrebird 各版本的中文重點整理，說明每次更新對繞過封鎖有什麼影響，以及三種傳輸各自適合什麼情況。
icon: material/shield-key-outline
digest:
  name: 抗審查傳輸
  devices: [windows, mac, linux, android, relay]
---

# :material-shield-key-outline: 抗審查傳輸更新日誌

連不上 Tor 網路時要換的那幾種傳輸方式（pluggable transports）的版本整理。這裡的更新多半在調整偽裝手法，跟封鎖方的偵測是持續來回的過程，所以看更新的重點放在「偽裝有沒有跟上」，而不是安全修補。相關的使用說明見 [Tor Browser 進階設定](../tools/tor-browser-advanced.md)與 [Snowflake](../tools/tor-snowflake.md)。

新版本永遠在最上面。

## 三種傳輸適合什麼情況

- **Snowflake**：不需要事先取得橋接位址，在 Tor Browser 裡選了就能用，靠世界各地志工的瀏覽器當臨時中轉。適合封鎖不算嚴密、或臨時需要連線的情況。速度不穩定是它的常態。
- **WebTunnel**：把 Tor 流量包裝成一般的 HTTPS 網站流量，在只放行 443 埠又做深度封包檢測的網路裡最有機會。需要事先取得橋接位址。
- **obfs4**：老牌選項，把流量變成沒有特徵的隨機位元組。在已經針對它建立特徵庫的地區成功率會下降，執行它的程式現在是 lyrebird。

三種都在 Tor Browser 的連線設定裡，不必另外安裝。橋接位址可以從 [bridges.torproject.org](https://bridges.torproject.org/){target="_blank"} 或 Moat 自動取得。

## lyrebird 0.10.1

> 2026-12-01 · [ChangeLog](https://gitlab.torproject.org/tpo/anti-censorship/pluggable-transports/lyrebird/-/blob/main/ChangeLog){target="_blank"}

- ChangeLog 只寫了一句，相依套件的更新帶有安全修補。比對兩版的相依清單，內建的 Snowflake 函式庫升到 2.15.4，標為安全更新的是 pion/dtls，從 3.1.5 升到 3.1.13。DTLS 是運作在 UDP 上的 TLS 加密，Snowflake 用戶端透過 WebRTC 連到志工代理時就用它加密。上游沒有說明 pion/dtls 這些安全問題對 Snowflake 用戶端的實際影響，也沒有提到已被實際利用。
- pion/dtls 在 10 月 16 日公開六則安全公告，3.1.13 涵蓋其中四則。Critical 的那一則是交握（建立加密連線時雙方交換憑證與金鑰的步驟）的簽章演算法沒有跟憑證的金鑰類型核對，能攔截交握的攻擊者不需要私鑰就能冒充連線的對方（CVE-2026-135388），公告寫明在 WebRTC 裡比對憑證指紋也無法防範。另外三則讓攻擊者在交握階段耗盡 CPU 或記憶體（CVE-2026-135391、CVE-2026-135392、CVE-2026-135393）。
- 剩下兩則是繞過用戶端驗證的問題（CVE-2026-135389 為 Critical、CVE-2026-135390 為 High），修補版本是 pion/dtls 3.1.14，lyrebird 0.10.1 還沒有涵蓋。Snowflake 的設計本來就不信任中間的志工代理，WebRTC 裡傳的是已經用 Tor 加密過的流量。
- 截至 12 月 2 日，Tor Browser 還沒有帶進這一版，11 月 24 日的穩定版 16.0.3 內建的仍是 lyrebird 0.10.0，用的是 pion/dtls 3.1.5。Snowflake 本身的開發分支截至同一天也還是 3.1.5，自行架設 Snowflake 代理的人目前沒有新版可以升級。

## Snowflake 2.15.4

> 2026-11-18 · [ChangeLog](https://gitlab.torproject.org/tpo/anti-censorship/pluggable-transports/snowflake/-/blob/main/ChangeLog){target="_blank"}

- 兩項修正都在伺服器端，也就是 Snowflake 流量最後抵達的橋接。用 Tor Browser 內建 Snowflake 的人不需要做任何事。Tor Browser 16.0.3 內建的 Snowflake 仍是 2.15.3，12 月 1 日的 lyrebird 0.10.1 才換上這一版。上游沒有提到已被實際利用。
- 第一項修掉一個可以從遠端讓橋接異常終止的錯誤，起因是用戶端編號（ClientID）對照表淘汰舊項目時的處理（issue 40556）。第二項替 smux（在一條連線裡多工傳送多個串流的程式庫）的串流建立數量加上限制（issue 40552）。橋接由 Tor Project 營運，ChangeLog 沒有寫明伺服器端何時換上新版。
- ChangeLog 另外寫明相依套件的更新包含安全修補。比對兩版之間的提交，標為安全更新的有四個，壓縮函式庫 brotli（1.2.7）與 klauspost/compress（1.20.2），以及 Go 的 golang.org/x/text 與 golang.org/x/crypto（0.59.0）。

## lyrebird 0.10.0

> 2026-11-04 · [ChangeLog](https://gitlab.torproject.org/tpo/anti-censorship/pluggable-transports/lyrebird/-/blob/main/ChangeLog){target="_blank"}

- ChangeLog 只列了兩項，一是內建的 Snowflake 函式庫從 2.14.1 一次升到 2.15.3，另一項只修測試程式。Go 的版本需求也從 1.26.0 提高到 1.26.10。Snowflake 2.15.x 修的安全問題都在 Broker 與代理端，lyrebird 用的是用戶端。這一版沒有安全問題，也就沒有利用與否的問題。
- 用戶端這一側實際帶進來的是 2.15.0 的兩項，一是 NAT 配對改成 open、moderate、strict 三類，用戶端也支援新的分法（issue 40077），port-restricted NAT 後面的用戶端比較不會配到實際上連不通的代理（細節見下面的 Snowflake 2.15.0、2.15.1）。另一項是用戶端與代理改回 SDP munging（直接改寫 WebRTC 連線參數）的做法（issue 40561），ChangeLog 沒有說明原因。
- Tor Browser 從 11 月 10 日的穩定版 16.0.1 起內建這一版，10 月 29 日的 16.0 還是 0.9.0。16.0.1 的公告與變更清單都沒有列出這項升級，內建的版本是從 tor-browser-build 的建置設定（tor-browser-build#41911）與 Linux 版實際的執行檔確認的。本則原本寫成 16.0.1 內建 0.9.0，12 月 2 日更正。

## Snowflake 2.15.3

> 2026-10-28 · [ChangeLog](https://gitlab.torproject.org/tpo/anti-censorship/pluggable-transports/snowflake/-/blob/main/ChangeLog){target="_blank"}

- 兩項修正分別在 Broker 與代理端，用 Tor Browser 內建 Snowflake 的人不需要做任何事。上游沒有提到已被實際利用。
- Broker 那一項是外部安全稽核評為 High 的問題（issue 40553）。接收代理回覆的 `/answer` 端點不需要驗證，原本只檢查連線編號存在，沒有確認是否有用戶端正在等這份回覆。攻擊者可以不斷註冊編號、立刻送出回覆，讓處理程序一直停在等待狀態，耗盡 Broker 的記憶體。Snowflake 的配對因此停擺。Broker 由 Tor Project 營運，ChangeLog 沒有寫明伺服器端何時換上新版。
- 代理端修正一個死結。用 `-capacity` 限制同時服務人數的代理，運作一段時間後會停止接受新的用戶端，日誌也不再有任何紀錄（issue 40557）。回報的人從 2.14.1 開始遇到，自行架設代理又設了上限的人要升級。

## Snowflake 2.15.2

> 2026-10-20 · [ChangeLog](https://gitlab.torproject.org/tpo/anti-censorship/pluggable-transports/snowflake/-/blob/main/ChangeLog){target="_blank"}

- 只動到代理端，用 Tor Browser 內建 Snowflake 的人不需要做任何事。這一版沒有安全問題，也就沒有利用與否的問題。
- 代理用 `-outbound-address` 指定對外位址時，原本只替換 WebRTC 的本機候選位址（host candidate），透過 STUN 取得的那一組（srflx candidate）仍是另一個對外位址。這一版兩組都改用指定的位址（issue 40380），有多張網卡或多個對外 IP 的代理，用戶端看到的位址會跟設定一致。
- Go 的最低版本升到 1.26.10，並修正說明檔（man page）的檔案權限。

## Snowflake 2.15.0、2.15.1

> 2026-10-07 · [ChangeLog](https://gitlab.torproject.org/tpo/anti-censorship/pluggable-transports/snowflake/-/blob/main/ChangeLog){target="_blank"}

- 2.15.0 的修補大多落在 Broker（替用戶端與代理配對的中介伺服器）與代理端。Broker 由 Tor Project 營運，用 Tor Browser 內建 Snowflake 的人不需要做任何事，自己架設 Snowflake 代理的人要更新。上游沒有提到已被實際利用。
- Broker 恢復依 IP 限制代理輪詢的頻率（issue 40506）。頻率限制先前套用到所有端點，疑似拖慢用戶端配對而整個拿掉。沒有限制時，惡意代理可以頻繁輪詢，分到不成比例的用戶端，再丟棄或拖慢它們的連線。
- 外部安全稽核找到一個 Medium 等級的問題，代理可以用自己填的 Forwarded 標頭偽造來源 IP，繞過上面那項頻率限制，也能操弄 Tor Metrics 公布的代理數量與地區統計（issue 40564）。修正後 Broker 只採信反向代理附上的 X-Forwarded-For。
- NAT 配對從兩類改成三類（issue 40077）：open（沒有 NAT、full cone 或 restricted cone NAT）、moderate（port-restricted cone NAT）與 strict（symmetric NAT）。原本的分法會讓 port-restricted NAT 後面的用戶端配到 symmetric NAT 後面、實際上連不通的代理。手機代理越來越多、IPv4 位址越來越緊，這種配對失敗會跟著增加。
- 代理端與 Probetest 只接受第一個開啟的資料通道（issue 40554、40563）。代理端新增 `-interface` 選項，可以限定對外連線使用的網路介面（issue 40380）。
- 發布流程改用 goreleaser 產生 Debian 套件（issue 40409），Go 工具鏈升到 1.25。2.15.1 只修發布用的 tarball 建置映像檔，功能跟 2.15.0 相同。

## lyrebird 0.9.0

> 2026-10-06 · [ChangeLog](https://gitlab.torproject.org/tpo/anti-censorship/pluggable-transports/lyrebird/-/blob/main/ChangeLog){target="_blank"}

- 修掉 Snowflake 傳輸忽略代理設定的錯誤。在 Tor 裡設定上游代理時（例如 Tor Browser 連線設定裡的代理選項），透過 lyrebird 執行的 Snowflake 原本不會經過那個代理，只能透過代理上網的環境會因此無法連線。
- 發布流程改用 goreleaser 產生套件，相依套件同步更新。這一版沒有安全問題，也就沒有利用與否的問題。
- ChangeLog 上這一版標的日期是 9 月 21 日，那是修正合併的日子，版本標籤在 10 月 6 日才建立。截至 10 月 8 日，Tor Browser 還沒有帶這一版的新版本。之後 10 月 15 日的 Alpha 16.0a14 與 10 月 29 日的穩定版 16.0 都帶進了這一版。

## WebTunnel 0.0.7

> 2026-09-15 · [專案頁](https://gitlab.torproject.org/tpo/anti-censorship/pluggable-transports/webtunnel){target="_blank"}

- 只影響自架 WebTunnel 橋接的人，一般使用者不受影響。0.0.6 以來只有三個提交，都落在打包與建置：deb 的建置與上傳流程調整，容器映像檔加上 arm64 架構，用容器架橋接的人可以在 arm64 主機上直接取得映像檔。
- 這一版沒有安全修補，偽裝手法也沒有變動。WebTunnel 沒有維護獨立的 changelog，條目是從版本標籤與提交訊息整理的，細節比 Snowflake 與 lyrebird 少。

## WebTunnel 0.0.6

> 2026-07-23 · [專案頁](https://gitlab.torproject.org/tpo/anti-censorship/pluggable-transports/webtunnel){target="_blank"}

- 只影響自架 WebTunnel 橋接的人，一般使用者不受影響：加入 Debian 套件，架設橋接不必再自己編譯。
- WebTunnel 沒有維護獨立的 changelog，這一頁的條目是從版本標籤與提交訊息整理的，細節比其他兩個專案少。

## WebTunnel 0.0.5

> 2026-07-02 · [專案頁](https://gitlab.torproject.org/tpo/anti-censorship/pluggable-transports/webtunnel){target="_blank"}

- 只影響自架橋接的人：新增可信任代理跳數（Trusted Proxy Hops）設定。橋接架在 CDN 或反向代理後面時，這個設定決定要信任幾層轉發標頭，關係到記錄下來的用戶端位址正不正確。

## Snowflake 2.14.1

> 2026-06-25 · [ChangeLog](https://gitlab.torproject.org/tpo/anti-censorship/pluggable-transports/snowflake/-/blob/main/ChangeLog){target="_blank"}

- 檢查型別斷言，並驗證收到的 WebRTC offer 與 answer（issue 40546）。這類輸入來自對面的節點，沒有驗證就處理有機會讓代理端崩潰，回報者是 Bogdan Barchuk 與 Alexander Kucher。
- Probetest 加入以 SOCKS5 為基礎的互動連線測試，用來排查代理端連不上的問題。

## Snowflake 2.14.0

> 2026-06-09 · [ChangeLog](https://gitlab.torproject.org/tpo/anti-censorship/pluggable-transports/snowflake/-/blob/main/ChangeLog){target="_blank"}

- 更新 covert-dtls 並整理公開介面。covert-dtls 負責讓 DTLS 交握看起來像一般的 WebRTC 應用，是 Snowflake 避開特徵偵測的關鍵一環。
- covert-dtls 設定新增 `none` 選項，代理端可以關掉偽裝。
- 以下兩項只影響自己營運 Snowflake 代理或 Broker 的人。Broker 的輪詢間隔改為可從檔案載入並以毫秒表示，代理端不必再重新編譯就能調整回報頻率。
- 修掉 Broker 一個可能的 nil 指標解參考，以及計量啟動失敗時沒有回報監聽錯誤的問題。

## Snowflake 2.13.0

> 2026-04-08 · [ChangeLog](https://gitlab.torproject.org/tpo/anti-censorship/pluggable-transports/snowflake/-/blob/main/ChangeLog){target="_blank"}

- 代理端的 covert-dtls 預設值改為 `randomizemimic`（issue 40530），DTLS 交握的特徵每次都不一樣，比固定模仿單一實作更難被建成特徵。
- Broker 加入輪詢間隔欄位與 `NextPoll` 訊息，讓代理端知道下次該什麼時候回報。

## Snowflake 2.13.1、2.12.1

> 2026-03-10 · [ChangeLog](https://gitlab.torproject.org/tpo/anti-censorship/pluggable-transports/snowflake/-/blob/main/ChangeLog){target="_blank"}

- 兩個版本都只修發布流程使用的 Go 版本（分別是 1.24 與 1.23），功能沒有變動。

## lyrebird 0.8.1

> 2026-01-14 · [ChangeLog](https://gitlab.torproject.org/tpo/anti-censorship/pluggable-transports/lyrebird/-/blob/main/ChangeLog){target="_blank"}

- 修正 chrome120 模仿設定檔。lyrebird 用 uTLS 模仿特定瀏覽器的 TLS 指紋，模仿設定檔一旦跟真實的 Chrome 對不上，反而變成可辨識的特徵。
- lyrebird 是 obfs4、meek、WebTunnel 與 Snowflake 的統一執行程式，Tor Browser 內建的就是它。0.7.0 為 WebTunnel 加了憑證雜湊鏈釘選、多重伺服器名稱與 SNI 模仿選項，0.8.0 讓 meek 支援多組網址與 front 配對。

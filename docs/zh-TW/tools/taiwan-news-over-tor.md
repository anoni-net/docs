---
title: 經 Tor 可以看的台灣新聞網站
description: 在中國被封鎖的台灣新聞網站，有哪些用 Tor Browser 打得開。20 個實際測試過的網站，以及遇到驗證頁或拒絕連線時的處理方式。
icon: material/newspaper-variant-outline
---

# :material-newspaper-variant-outline: 經 Tor 可以看的台灣新聞網站

許多台灣的新聞網站在中國無法直接連線。連上 Tor 之後，封鎖就繞過去了，可是有些網站會擋下來自 Tor 的連線，畫面停在驗證頁或顯示拒絕存取。

下面 20 個網站，我們在 2026 年 12 月 13 日經由 Tor 測試過，首頁與文章都能閱讀。使用時開啟 Tor Browser，直接點連結即可。

還沒有安裝 Tor Browser 的話，先看[什麼是 Tor](./what-is-tor.md)。Tor 在你所在的地方連不上時，需要設定橋接（見 [Tor Browser 進階設定](./tor-browser-advanced.md#連線Connection-Assist-與橋接)）。

!!! warning "人在中國大陸的讀者"

    使用翻牆工具有被罰款的案例，網路業者也看得出你在使用 Tor。開始之前，先看[繞過工具本身的風險](../basics/network-censorship.md#繞過工具本身的風險)。

## 綜合新聞

- [自由時報](https://www.ltn.com.tw/){target="_blank"}
- [聯合新聞網](https://udn.com/){target="_blank"}
- [TVBS 新聞網](https://news.tvbs.com.tw/){target="_blank"}
- [三立新聞網](https://www.setn.com/){target="_blank"}
- [風傳媒](https://www.storm.mg/){target="_blank"}
- [上報](https://www.upmedia.mg/){target="_blank"}
- [Newtalk 新聞](https://newtalk.tw/){target="_blank"}
- [NOWnews 今日新聞](https://www.nownews.com/){target="_blank"}

## 深度報導與評論

- [報導者](https://www.twreporter.org/){target="_blank"}：非營利媒體，以調查報導與專題為主
- [公民行動影音紀錄資料庫](https://www.civilmedia.tw/){target="_blank"}：社會運動與公民行動的影音紀錄
- [美麗島電子報](https://my-formosa.com.tw/){target="_blank"}：政治評論與民調
- [芭樂人類學](https://guavanthropology.tw/){target="_blank"}：人類學者寫給一般讀者的文章

## 環境與族群議題

- [環境資訊中心](https://e-info.org.tw/){target="_blank"}
- [客新聞](https://hakkanews.tw/){target="_blank"}

## 財經與科技

- [數位時代](https://www.bnext.com.tw/){target="_blank"}
- [商業周刊](https://www.businessweekly.com.tw/){target="_blank"}
- [財訊](https://www.wealth.com.tw/){target="_blank"}
- [信傳媒](https://www.cmmedia.com.tw/){target="_blank"}

## 英文新聞

- [Taipei Times](https://www.taipeitimes.com/){target="_blank"}

## 事實查核

- [台灣事實查核中心](https://tfc-taiwan.org.tw/){target="_blank"}

## 打不開的時候

有些網站只擋一部分的 Tor 出口節點，換一個出口就能開啟。依序試試看：

1. **等驗證頁自動通過**：畫面寫著「Just a moment...」或「One moment, please...」時，先等十幾秒，有些網站不必點選就會放行
2. **換一條線路**：使用「New Tor Circuit for this Site」，頁面會經由另一個出口重新載入，可以多換幾次（位置見[身分隔離](./tor-browser-advanced.md#身分隔離New-Identity-與-New-Tor-Circuit)一節）
3. **檢查安全等級**：設成 Safest 會關閉 JavaScript，有些網站因此顯示空白，驗證頁也無法通過。調低之前，先看[安全等級](./tor-browser-advanced.md#安全等級Security-Level)的說明
4. **換一個網站**：重大新聞通常有好幾家報導，用標題的關鍵字到上面其他網站找

不要為了通過驗證而登入帳號。登入之後，網站就知道你是誰，Tor 隱藏的只剩下你的所在地。

## 名單的由來

我們從 [OONI](https://anoni.net/projects/asn-coverage/what-is-ooni/){target="_blank"} 的公開觀測資料，找出在中國被封鎖的台灣媒體、公民團體、政府與政黨網站，共 81 個，再經由 Tor 逐一測試：43 個打得開，16 個時好時壞，22 個打不開。

測試換過幾條不同的 Tor 線路，分別用程式與瀏覽器開啟首頁，再點進一篇文章。上面的 20 個，是從打得開的網站裡挑出以新聞、評論或查核為主的。列在這裡不代表社群認同它們的立場，沒有列出的也不代表打不開。

網站的設定會改變，名單會定期重新測試。發現連結打不開，或想建議加入其他網站，歡迎[告訴我們](https://anoni.net/contact/){target="_blank"}。

你負責管理的網站經過 Tor 打不開時，可以參考[網站開放 Tor 讀者的設定指南](https://anoni.net/join/allow-tor-readers/){target="_blank"}，開放讀者看文章，同時保留登入與後台的防護。

2026 年 12 月 13 日測試。

## 相關閱讀

- [網路封鎖的手法與繞過方式](../basics/network-censorship.md)：封鎖發生在哪裡，以及 VPN、Tor 各自適合的情況
- [Tor Browser 進階設定](./tor-browser-advanced.md)：橋接、安全等級與更換線路
- [手機上的 Tor](./tor-browser-mobile.md)：Android 與 iPhone 的安裝方式
- [RSS 訂閱入門](./rss.md)：不必逐一開網站，也能追蹤新文章

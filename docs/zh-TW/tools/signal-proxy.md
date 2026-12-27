---
title: Signal Proxy
description: Signal 在伊朗、中國、俄羅斯這些地區被封鎖，proxy 讓當地使用者把連線繞回 Signal 伺服器。說明運作方式、使用者怎麼套用，以及營運者看得到什麼。
icon: material/transit-connection-variant
---
# :material-transit-connection-variant: Signal Proxy

Signal Proxy 是一台架在沒有封鎖地區的轉接伺服器。被封鎖地區的使用者把它填進 Signal App，App 的連線先送到這台伺服器，再由它轉給 Signal 的正式伺服器。這條連線在當地網路上看起來跟一般的 HTTPS 網站很像，但網路供應商仍可能看出你在用 Signal，見[使用前要知道的事](#使用前要知道的事)。

這一頁寫給需要用 proxy 連線的人。想架一台提供給被封鎖地區的人，準備、步驟與風險評估寫在社群首頁的 [Signal Proxy 架設指南](https://anoni.net/join/setup-signal-proxy/){target="_blank"}。

## Signal 為什麼在有些地方連不上

Signal 的伺服器位址固定，封鎖起來相當直接。常見手法是把 Signal 的網域從 DNS 回應裡移除、把伺服器 IP 放進黑名單，或在 TLS 握手時讀 SNI 欄位認出目的地再切斷連線。App 的表現就是一直停在「連線中」，訊息送不出去。

幾個已知的封鎖時間點：

- **伊朗**：2021 年 2 月起大規模封鎖，Signal 為此在官方部落格[向社群徵求 proxy 志工](https://signal.org/blog/help-iran-reconnect/){target="_blank"}。
- **中國**：2021 年 3 月起需要 proxy 或其他繞行工具才能使用。2024 年 4 月 App Store 中國區也應主管機關要求下架 Signal。
- **俄羅斯**：2024 年 8 月起受到主管機關限制。

Proxy 處理的是連線這一段。註冊需要的簡訊驗證碼走電信網路，proxy 幫不上忙，主要場景是已經有帳號的人在封鎖環境裡重新連上服務。

## Proxy 怎麼運作

Signal 官方的做法叫做 TLS proxy，跟一般的 HTTP proxy 有明顯差別。連上一般 HTTP proxy 時，客戶端會先送出一段明文的 `CONNECT` 請求說明要連去哪裡，審查系統看到這段就知道有人在用 proxy。Signal TLS Proxy 沒有這個步驟，整段連線從第一個封包開始就是加密的 HTTPS 流量，每台 proxy 都配有效的 TLS 憑證，在線路上跟一般網站瀏覽難以區分。

伺服器端只把流量轉給 Signal 的伺服器，非 Signal 的流量會被擋掉。它不是一個通用的翻牆代理，做不到用它去連其他被封鎖的網站。

端對端加密在這個過程中完全不受影響。訊息在你的裝置上加密、在對方裝置上解密，proxy 中間看到的是一段它讀不了的 TLS 流量。

### 擋得住哪一種封鎖

TLS proxy 對付的是「Signal 的伺服器位址被封」這一類手法。審查系統靠 DNS、IP 黑名單、SNI 過濾認出目的地時，把連線導向一台還沒被列管的伺服器就繞得過去。

審查強度更高的環境要另外評估。中國的防火長城會做主動探測（active probing，主動連向可疑的伺服器測試它是不是 proxy），DPI 的辨識能力也比多數地區強，Signal Proxy 在這種環境不保證能用。當地使用者手邊需要有備援方案，可以看 [WebTunnel 橋接](https://anoni.net/join/setup-tor-webtunnel/){target="_blank"}、[Tor Browser 的橋接](./tor-browser-advanced.md#連線Connection-Assist-與橋接)，以及 [VPN 的風險與選擇](./vpn-guide.md) 裡的混淆協議一節。

## 使用者怎麼套用 proxy

### 用分享連結一鍵設定

Signal 的 Android 與 iOS App 都註冊處理 `signal.tube` 這個網域的連結。營運者提供的分享連結長這樣：

```
https://signal.tube/#proxy.example.com
```

在手機上點這個連結，Signal App 會接手並自動把 `#` 後面的主機名稱填進 proxy 設定。這是最不容易出錯的方式，也不需要記選單在哪裡。

### 手動填入

取得的是主機名稱而非連結時，在 Signal 設定裡找到代理伺服器（Proxy）欄位填入。Android 在「數據與儲存空間」底下，iOS 在「隱私權」的「進階」底下。App 版本改版時選單位置可能調整，找不到的話以官方的 [Proxy Support 說明](https://support.signal.org/hc/en-us/articles/360056052052-Proxy-Support){target="_blank"} 為準。

填的內容只有主機名稱（`proxy.example.com`），不要加 `https://` 或連接埠。存檔後 App 會嘗試連線，接上以後主畫面上方會出現連線標示。

### 取得連結之後

一台 proxy 的 IP 被審查者發現就會進黑名單，所以手邊最好有兩三個不同來源的位址備用。營運者換 IP 或重建服務時，舊的連結會失效，需要重新索取一份。

## 使用前要知道的事

- **proxy 營運者看得到你的 IP 與連線時間**。看不到訊息內容、對象、群組成員，這些都在端對端加密裡面。用誰的 proxy，等於把「某個 IP 在某個時間連了 Signal」的紀錄交給誰保管。
- **網路供應商**：proxy 不會隱藏你在用 Signal。經過 proxy 的連線看起來像一般網站，但 Signal 仍會有一部分網域查詢走手機原本的 DNS，網路供應商可能會看到 Signal 的網域[^signal-dns]。位址已經公開的 proxy，連線本身也可能被認出來。使用 Signal 在當地已構成風險時，proxy 解決不了這個問題。需要連使用行為都藏起來，要看 [Tor Browser 進階設定](./tor-browser-advanced.md) 或行動裝置上的 Orbot 這類方案。
- **公開張貼的連結壽命較短**。Signal 官方建議公開宣布自己架了 proxy，位址則透過私訊給需要的人。一個位址在社群平台被大量轉貼，通常很快就會被封。
- **來源可信度要能追溯**。任何人都能架一台 proxy，位址最好來自你認得的組織或個人，而非來路不明的清單。

!!! info "台灣讀者用不到，但可以提供"

    台灣的網路環境沒有針對 Signal 的封鎖，本地使用不需要 proxy。台灣讀者可以做的是架一台提供給被封鎖地區的人（見 [Signal Proxy 架設指南](https://anoni.net/join/setup-signal-proxy/){target="_blank"}），跟 [Tor Snowflake](https://anoni.net/join/tor-snowflake/){target="_blank"}、[WebTunnel 橋接](https://anoni.net/join/setup-tor-webtunnel/){target="_blank"} 是同一類的貢獻。

## anoni.net 社群的 proxy

!!! warning "規劃中，尚未上線"

    社群正在評估架設一台公開的 Signal Proxy。服務上線後，這一節會補上分享連結、取得位址的管道，以及更換位址時的通知方式。在此之前這頁只是說明文件，沒有可用的位址可以取得。

現在就需要 proxy 的話，社群成員 Toomore 個人維運一台公開的 [Signal Proxy](https://toomore.net/signal-proxy.html#zh-hant){target="_blank"}，位址、設定步驟與記錄哪些資料都寫在那一頁。這台不是社群的服務，位址已經公開，在部分地區可能連不上。

## 自己架一台

Signal 官方維護 [Signal-TLS-Proxy](https://github.com/signalapp/Signal-TLS-Proxy){target="_blank"}，用 Docker Compose 包好。架設的做法整理在社群首頁的 [Signal Proxy 架設指南](https://anoni.net/join/setup-signal-proxy/){target="_blank"}，下面各項對應到那一頁的小節。

### 需要準備的東西

VPS、網域與 Docker 的條件，見[架設前的準備](https://anoni.net/join/setup-signal-proxy/#架設前的準備){target="_blank"}。

### 架設步驟

從 clone 到取得分享連結的指令，見[架設步驟](https://anoni.net/join/setup-signal-proxy/#架設步驟){target="_blank"}。

### 維運紀律

官方的穩定性政策與更新方式，見[更新與監控](https://anoni.net/join/setup-signal-proxy/#更新與監控){target="_blank"}。

### 分發策略

位址如何給出去才不會很快被封，見[位址的分發](https://anoni.net/join/setup-signal-proxy/#位址的分發){target="_blank"}。

### 在台灣架的風險評估

法律風險與主機商條款，見[在台灣架設的風險評估](https://anoni.net/join/setup-signal-proxy/#在台灣架設的風險評估){target="_blank"}。

## 常見問題

??? question "跟 VPN 差在哪？"

    VPN 把整台裝置的流量都導過去，Signal Proxy 只服務 Signal 一個 App 的連線。範圍小帶來兩個好處，一是設定在 App 內完成，不影響其他網路使用，二是流量特徵單純，比 VPN 難被辨識。需要繞行的是整體網路存取而非單一 App 時，[VPN 的風險與選擇](./vpn-guide.md) 那篇比較適合。

## :material-chat-question: 一同瞭解

<div class="grid cards" markdown>

- [:material-chat-question: 匿名通訊工具比較](./messaging-comparison.md)
- [:material-chat-question: 網路自由為什麼重要](https://anoni.net/about/internet-freedom/){target="_blank"}
- [:material-chat-question: 端對端加密的保護範圍](../basics/e2ee.md)

</div>

## :fontawesome-solid-diagram-project: 下一步可參與的專案

<div class="grid cards" markdown>

- [:material-transit-connection-variant: Signal Proxy 架設指南](https://anoni.net/join/setup-signal-proxy/){target="_blank"}
- [:material-snowflake: Tor Snowflake 橋接點](https://anoni.net/join/tor-snowflake/){target="_blank"}
- [:material-tunnel-outline: Tor WebTunnel 橋接架設指南](https://anoni.net/join/setup-tor-webtunnel/){target="_blank"}
- [:material-server-network: Tor Relay 架設指南](https://anoni.net/join/setup-tor-relay/){target="_blank"}

</div>

[^signal-dns]: 依 2026-12-28 讀到的 Signal 原始碼，沒有實機測試。[Android 版](https://github.com/signalapp/Signal-Android/blob/c05596c69b6af86bd7383ff32c30090f6d80d0d2/app/src/main/java/org/thoughtcrime/securesms/push/SignalServiceNetworkAccess.kt#L46){target="_blank"}查詢伺服器的網域時先用系統的 DNS，設了 proxy 也一樣。[iOS 版](https://github.com/signalapp/Signal-iOS/blob/8bbac7867195482f5f91d51aa5f2d93d323adeda/SignalServiceKit/Network/OutageDetection.swift){target="_blank"}平常把網域交給 proxy 處理，連不上 Signal 時會查詢 `uptime.signal.org`。

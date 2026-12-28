---
title: 加密 DNS 怎麼選、怎麼確認真的生效
description: DoH、DoT、DoQ 的差別，resolver 業者的挑選準則，各平台的欄位收什麼、失敗時會不會靜默退回明文，以及設完之後怎麼實測。
icon: material/dns
---

# :material-dns: 加密 DNS 怎麼選、怎麼確認真的生效

在手機的 Wi-Fi 設定裡把 DNS 那一欄填成 `1.1.1.1`，是很多人做過的第一個隱私設定。這個動作換掉的是回答你的那台伺服器，查詢有沒有加密，要看系統與那家 resolver 能不能配合。配合不上時，查詢仍然以明文送出去，路徑上的設備照樣讀得到你問過哪些網域。Android 9 起的私人 DNS 預設是自動模式，resolver 支援 DoT 就升級成加密[^android-dot]。iOS 16 與 macOS 13 起，則是 resolver 用 DDR（Discovery of Designated Resolvers）公布了自己的加密端點，系統才可能自動改走加密[^ddr]，2026 年 12 月實測 Cloudflare 與 Quad9 有公布，Quad101 沒有。DNS 位址是內網 IP（例如家用路由器的 `192.168.x.x`）時，DDR 不適用[^ddr]。只填 IP 能不能加密取決於這些條件，不能當成保證。

要不要換，看你想解決什麼，想讓電信商看不到你查詢過哪些網域，加密 DNS 有效，代價是換一家業者保管這批紀錄。想繞過封鎖，需先確認封鎖在哪一層。想匿名，加密 DNS 做不到，理由寫在 [常被誤認為匿名的網路](../basics/mistaken-for-anonymity.md)。

這頁不寫各平台的逐步設定畫面，那類步驟隨系統版本改變，網路上的轉貼往往沒跟著更新。給的是不管在哪個平台都用得上的東西：各家欄位收什麼形狀、失敗時會不會靜默退回明文，以及設完之後怎麼實測。

!!! tip "時間有限的話，先看這幾點"

    - 要確保加密，就指定主機名稱或網址。多數平台的一般 DNS 欄位只收 IP，填進去不保證加密。Windows 11 也是填 IP，但可以另外開啟 DoH
    - 加密之後，看得到你查詢的人從電信商換成 resolver 業者，人數變少，沒有歸零
    - 挑 resolver 就是挑一個你願意信任的紀錄保管者，看司法管轄、記錄政策、有沒有獨立稽核、過不過濾
    - **設定顯示已開啟不代表正在加密**：Windows 打開退回明文的選項時、Firefox 模式 `2`、Chrome 的自動模式，都會在失敗時退回明文，而且通常不會通知你
    - 系統層與瀏覽器層是兩份設定，只改一邊，另一邊維持原狀
    - 設完一定要實測，看你自己填了什麼是檢查不出靜默退回的

## 沒有加密時，路徑上的人看得到什麼、能改什麼

DNS 查詢預設走第 53 埠的明文，你的裝置每問一次「這個網域的 IP 是多少」，從家用路由器、電信商到中間任何一段線路上的設備，都讀得到完整的網域名稱。累積下來的查詢紀錄就足以還原你在什麼時間造訪過哪些站，跟連線內容有沒有加密無關。網域查詢屬於哪一類暴露，寫在 [Metadata 是什麼，為什麼重要](../basics/metadata.md)。

路徑上的人除了讀得到查詢，也能改掉回應。常見的 DNS 層封鎖就是對特定網域回一個錯的位址，或者回應網域不存在，連線直接失敗。後面談的過濾型 resolver、量測污染，全部建立在這個機制上。

## DoH、DoT、DoQ 的差別

三種都是把查詢加密，差別在外面包了什麼協定，直接影響它在受限網路裡會不會被擋掉。

| 協定 | 規格 | 走哪裡 | 在網路上的樣子 |
|---|---|---|---|
| **DoH**（DNS over HTTPS） | `RFC 8484` | HTTPS，通常第 443 埠 | 跟一般網頁流量共用連接埠，按埠號全面封鎖擋不掉 |
| **DoT**（DNS over TLS） | `RFC 7858` | 第 853 埠上的 TLS | 專用埠，一眼可辨識，管理者容易允許或封鎖 |
| **DoQ**（DNS over QUIC） | `RFC 9250` | QUIC，UDP 第 853 埠 | 雖然用 QUIC，走的是專用的 UDP 853 埠，跟一般 HTTP/3（UDP 443）可按埠號分開 |

DoQ 是 2022 年才定稿的規格，支援的作業系統與 resolver 還不普及。

DoH 常被說成抗封鎖能力最好，這句話要限縮。它擋住的只有按埠號全面封鎖這一種手法，DoH 連線自己的 TLS 握手裡帶著 resolver 的網域名稱，按 SNI 或按 IP 封鎖特定 resolver 一樣做得到。在會針對加密 DNS 進行封鎖的網路裡，不要假設 DoH 一定連得上。

還有一種 ODoH（Oblivious DoH，`RFC 9230`，目前是實驗性規格）針對的正是下一節的問題，它用一個代理把兩件事拆開，讓「知道你是誰」跟「知道你問了什麼」落在不同的伺服器上，規格的說法是不讓任何單一伺服器同時掌握客戶端 IP 位址與查詢內容[^odoh]。目前部署的業者少，較知名的是 Apple 的 iCloud 私密轉送，官方說明寫明它用 ODoH 處理 DNS 查詢[^private-relay]，可以當成一個發展方向留意。

## resolver 是你新的觀察者

加密之後，你的每一筆查詢完整交給一家業者，它知道是誰在問、問了什麼、什麼時候問。

### 司法管轄在哪

業者能被誰用法律手段要求交出資料或配合封鎖，取決於它在哪裡註冊、伺服器放在哪。Quad9 是有真實案例可看的一家，這幾年在歐洲多次面對要求它封鎖網域的訴訟，德國 Sony Music 那件打到 2023 年 12 月有了對它有利的結果，2024 年 12 月法國的 Canal+ 在巴黎法院取得判決，Quad9 當時依判決封鎖了對方指定的網站，而且因為不區分使用者所在地，是對所有使用者一起封鎖[^quad9-press]。之後運動賽事版權方 beIN 也在法國要求它封鎖網域，法院支持對方、Quad9 被處罰款，它在 2026 年 11 月 24 日停止對法國使用者提供服務，依 IP 的地理位置拒絕查詢，官方也承認這種判斷不精確，會誤擋也會漏掉[^quad9-france]。Cloudflare 同樣因為法院的封鎖命令，宣布 2027 年 1 月 9 日起停止在比利時提供 `1.1.1.1`[^cf-belgium]。註冊在瑞士並不等於免疫於其他國家的法院命令。

### 記錄什麼、留多久

承諾的細節比「我們不記錄」這句話重要，Cloudflare 對 `1.1.1.1` 的承諾包含不販售或分享使用者個人資料、不用於投放廣告，使用者的 IP 位址不會寫進長期儲存（non-volatile storage），相關紀錄在 25 小時內刪除。例外是隨機抽樣的網路封包，最多占全部流量的 0.05%，只用於網路除錯與防禦阻斷服務攻擊[^cf-privacy]。

### 有沒有獨立稽核

自己說跟第三方查過是兩件事，Cloudflare 表示已委託四大會計師事務所之一稽核並公開報告[^cf-privacy]。這類報告查核的是過去某段期間的做法，不是持續保證。

### 過不過濾

見下一節。

### 過濾型 resolver 的兩面

過濾型 resolver 對被擋的網域回傳一個不通的位址、回應網域不存在，或者導向公告頁面。Cloudflare 會回 `0.0.0.0`[^cf-ip]，Quad9 回應網域不存在（NXDOMAIN）[^quad9-faq]，Quad101 的條款寫明會導向公告頁面[^quad101-terms]。這確實擋得住一部分惡意網域，對家庭與小型組織是低成本的防護。它跟 DNS 層審查是同一個技術動作，差別只在由誰決定，姊妹頁 [常被誤認為匿名的網路](../basics/mistaken-for-anonymity.md) 對這一層有完整討論。

完整的封鎖清單與分類方法通常不公開，你不會事先知道哪些網域被歸進去，遇到誤擋時多半得從「這個網站怎麼連不上」開始查。Quad9 的官網可以逐一查詢某個網域有沒有被擋[^quad9-privacy]。另一個代價落在量測上，執行 OONI Probe 時被過濾掉的網域會被記成異常，來源是你自己的 resolver，跟當地網路無關。

家裡有需要保護的成員時，過濾型 resolver 是合理選擇，同一台裝置若還要拿來判斷網路有沒有被封鎖，量測前需先關閉。

<!-- 舊錨點：2026-12 小標題從四家改為三家，保留給外部連結 -->
<a id="逐一對過官方文件的四家"></a>

### 逐一對過官方文件的三家

只收三家，因為這三家的位址、加密端點與政策逐一對過它們自己的文件。查證日 `2026-12`。原本也在表上的 Mullvad 已於 2026 年 11 月 2 日停止公共加密 DNS，改為出資贊助 Quad9，之前設過 `dns.mullvad.net` 等主機名稱，或 `194.242.2.x` 位址的裝置需要換掉[^mullvad]。

| 服務 | 司法管轄 | 記錄政策 | 獨立稽核 | 不過濾的位址與端點 | 過濾選項 |
|---|---|---|---|---|---|
| **Cloudflare** | 美國。2027 年 1 月 9 日起停止在比利時提供服務[^cf-belgium] | 使用者 IP 不寫進長期儲存（隨機抽樣的封包除外），紀錄 25 小時內刪除[^cf-privacy] | 有，四大之一[^cf-privacy] | `1.1.1.1`、`1.0.0.1`、`2606:4700:4700::1111` | `1.1.1.2` 擋惡意軟體、`1.1.1.3` 再加擋成人內容。加密端點 `security.cloudflare-dns.com`、`family.cloudflare-dns.com`，DoH 網址在主機名稱後面加上 `/dns-query`[^cf-families] |
| **Quad9** | 瑞士，基金會設於蘇黎世。曾在德國、法國被訴要求封鎖網域[^quad9-press]，2026 年 11 月起停止對法國提供服務[^quad9-france] | 一般情況下不收集、不記錄使用者 IP，只在記憶體中留到送出回覆或連線關閉，疑似攻擊時適用另一份政策。保留的統計可能包含被查詢的網域名稱與次數，來源最細到 IPv4 /24、IPv6 /56 網段與所屬的 ASN（網路業者編號）[^quad9-privacy] | 未於本次查證的頁面載明 | `9.9.9.10`、`149.112.112.10`、`dns10.quad9.net`、`https://dns10.quad9.net/dns-query` | `9.9.9.9`（預設位址）擋惡意軟體、`9.9.9.11` 再加 ECS[^quad9]。2026 年 6 月 15 日起每個位址都驗證 DNSSEC，`9.9.9.10` 也包括在內[^quad9-dnssec] |
| **Quad101** | 臺灣，由 TWNIC 營運 | 暫時性紀錄最長保留 30 天，因法律義務或配合事件調查可延長，內容含來源與目的 IP、查詢網域與時間[^quad101-privacy] | 未於本次查證的頁面載明 | 沒有不過濾的選項。`101.101.101.101`、`101.102.103.104`、`2001:de4::101`、`2001:de4::102`，官網說明支援 DoH 與 DoT 但未公布端點[^quad101] | 預設過濾釣魚、惡意軟體、殭屍網路 C&C，以及「違反適用法令之內容網域」[^quad101-terms] |

這張表有兩個容易誤解的地方。第一，Quad9 對外主打的 `9.9.9.9` 是**有過濾**的那一組，不想要過濾需改用 `9.9.9.10`，預設值跟 Cloudflare 剛好相反。第二，Quad9 的 `9.9.9.11` 多出來的 ECS（EDNS Client Subnet）會把你 IP 位址的一段前綴附在查詢裡送給權威伺服器，用途是讓 CDN 選近一點的節點，代價是原本只有 resolver 知道的來源資訊，上游也拿得到一部分，以隱私而言那是減項。

Quad101 是表中唯一的臺灣在地選項，細節見下面的在地脈絡。其他營運者還有 AdGuard、NextDNS、Control D、DNS4EU 等，位址與端點請直接從各家官方文件取得，這類資訊變動時網路上的轉貼往往沒跟著更新。Google 的 `8.8.8.8` 在台灣使用率很高，它同樣提供 DoH（`https://dns.google/dns-query`）[^google-doh] 與 DoT（`dns.google`）[^google-dot]，沒有列進上表是因為這次沒有逐一核對它的政策，不是因為判定它不合格。

## 自架不等於沒有代價

自行架設一台遞迴 resolver（自己一路向根伺服器、頂級網域伺服器、權威伺服器問到底的那種，例如 Unbound、Knot Resolver），確實沒有任何業者收下你的查詢。這個選項有兩個代價，第二個常被忽略而且更嚴重。

你的查詢直接以自己的 IP 送到各家權威伺服器，你成為網路上唯一發出這批查詢的來源。用公共 resolver 時你的查詢混在幾百萬人裡面，自架把這層混雜拿掉了。

更關鍵的是，**遞迴解析對外送出的查詢絕大多數仍然走明文第 53 埠**。權威伺服器普遍不支援加密傳輸，RIPE Labs 2026 年的量測裡，權威伺服器支援加密查詢的網域不到 1%[^adox]，所以自架之後，你的電信商重新看得到你要查的絕大多數網域，只是對象從一台 resolver 換成眾多權威伺服器。如果你的威脅模型裡最在意的是電信商，自架遞迴 resolver 的暴露反而比用一家可信業者的 DoH 更差。

要判斷哪一種合適，先看 [威脅模型如何建立](../basics/threat-model.md)。想要不信任單一業者又不讓電信商看到，該找的方向是上面提過的 ODoH 這類設計，不是自架遞迴解析。

（dnscrypt-proxy 常跟 Unbound 一起被提到，但它是本機的轉送代理，把查詢加密後交給上游的公共 resolver，仍然有業者收下你的查詢，跟這一節談的自架是兩回事。它支援 ODoH 與匿名中繼（Anonymized DNS），想走上面說的拆開路線，它是現成的客戶端[^dnscrypt-proxy]。）

## 加密 DNS 遮不到什麼

加密 DNS 遮住的只有網域查詢那一段。你接著建立 TLS 連線時，握手中的 SNI（Server Name Indication，在 TLS 握手裡以明文帶出目標網域的欄位）仍然帶著網域名稱，路徑上的人從那裡一樣讀得到。就算 SNI 被解決，你連上的目的 IP 位址仍然在封包裡。

Encrypted Client Hello（ECH）是為 SNI 這一段設計的，2026 年 3 月定稿為 `RFC 9849`[^ech]。站上對它的評估寫在 [Metadata 是什麼，為什麼重要](../basics/metadata.md)，它需要伺服器端支援，也可能被中間設備阻擋，還不能假設每條連線的 SNI 都被保護。反過來說，ECH 要生效需要先取得伺服器公布的設定，而那份設定通常透過 DNS 取得，所以加密 DNS 是 ECH 的前提之一，兩者是搭配關係，規格本身也寫明 ECH 要搭配加密 DNS 才是有效的隱私保護[^ech]。

Tor Browser 不使用系統的 DNS 設定。Tor 的 SOCKS 介面直接收主機名稱，由 Tor 網路內部完成解析，規格給的理由是客戶端自己查 DNS 的話，DNS 伺服器就會知道它想連到哪些位址[^tor-socks]。為了 Tor 調整系統 DNS 沒有效果，Tor Browser 的流量本來就不經過那份設定，同一台裝置上其他 App 才受影響。這句話只對 Tor Browser 成立，Orbot 的 VPN 模式、Tails、Whonix 的解析路徑各不相同，要照各自的文件確認。

## 各平台填什麼、失敗時會如何

欄位收什麼形狀，決定你能不能直接指定要加密。失敗時會不會退回，決定你能不能相信那個「已開啟」的顯示。

| 平台 | 加密 DNS 填什麼 | 失敗時 |
|---|---|---|
| **Android 私人 DNS**（指定主機名稱） | 主機名稱，走 DoT，Android 9 起支援[^android][^google-dot]。Android 11 起，Google 與 Cloudflare 在支援名單上，可改走 DoH3[^android-doh3] | 連不到就把網路標記為無法上網，不退回明文[^android-dot] |
| **Android 私人 DNS**（自動） | 不必填 | 網路的 resolver 支援時才升級為加密，不支援則維持明文[^android-dot] |
| **iOS** | 內建 Wi-Fi 設定的 DNS 欄位只收 IP，也套用不到行動網路，resolver 有公布 DDR 時才可能自動升級[^ddr]。要確保加密得裝業者的 App 或設定描述檔[^cf-ios]，描述檔用的 DNSSettings 格式自 iOS 27 起被 Apple 標為淘汰，改用新的宣告式設定[^apple-dns] | 依所裝的 App 而定。只填 IP 而沒有升級成功時，維持明文 |
| **macOS** | 網路設定的 DNS 欄位同樣填 IP，也要 resolver 有公布 DDR 才可能自動升級[^ddr]，要確保加密得另外處理[^cf-macos] | 依做法而定。只填 IP 而沒有升級成功時，維持明文 |
| **Windows** | 填 IP，再從 DoH 選單開啟加密，Windows 10 的設定畫面沒有這個選單[^win11-dns]。Windows 11 的自動範本會用預設的設定或試著自動探索，手動範本則是自己填 DoH 網址[^win11-dns] | 打開「退回明文」（Fallback to plaintext）時，DoH 送不出去就改用明文[^win11-dns]，微軟的 Windows Server 文件明白寫著這種情況不會給你任何通知[^ms-doh] |
| **Firefox** | 選 resolver 並設定解析模式 | 模式 `2` 解析失敗時退回系統原生的解析器，模式 `3` 只用加密不退回[^mozilla-trr] |
| **Chrome** | 選現有供應商或自訂供應商 | 自動模式遇到問題會改用未加密，選了自訂供應商就不會退回[^chrome-dns] |

**Windows 11 填 IP 也能指定加密**，靠的是 DoH 選單的自動範本或你自己填的範本，Windows 10 沒有這個設定。**iOS 沒有內建的加密 DNS 欄位**，在 Wi-Fi 設定裡填 IP 不保證加密，只有那家 resolver 公布了 DDR 紀錄才可能自動升級[^ddr]（實測 Cloudflare 與 Quad9 有，Quad101 沒有），而且行動網路完全沒被涵蓋。**很多設定會靜默退回明文**，Windows 打開退回明文時、Firefox 模式 `2`、Chrome 自動模式都是，Android 指定主機名稱的嚴格模式反而是少數失敗就直接斷掉的做法。

Firefox 另外有一個機制，網路可以透過一個特定的查詢回應讓它自行停用加密 DNS，官方的診斷代碼裡稱為 canary heuristic[^firefox-trr-skip]。企業網路會用到它，代價是你的瀏覽器可能在你不知情的狀況下退回明文。這只影響由 Firefox 預設替你開啟的情況，你自己改過模式或供應商，這項偵測就會停用[^mozilla-trr]。

## 怎麼確認你設對了

### 看你填進去的是什麼形狀

對照上一張表，看你填的欄位收的是主機名稱、網址、還是 IP。填主機名稱或網址是直接指定加密，只填 IP 則不保證。Windows 11 看的是 DoH 有沒有開啟、退回明文有沒有關掉。

### 看你改的是哪一層

系統設定與瀏覽器設定各自獨立，瀏覽器開了 DoH，其他 App 的查詢仍然走系統設定。家用路由器與 DHCP 是第三層，在路由器上填 `9.9.9.9`，由路由器代為轉送的查詢多半沒有加密，因為多數消費級路由器不會替你做 DoT 或 DoH，而且內網到路由器那一段本來就是明文。要涵蓋整個家或整間辦公室，得確認那台設備自己支援加密上游。

### 實測一次

前兩項查的是你填了什麼，查不出靜默退回、瀏覽器另有一份正在運作、或某個 App 硬寫死了 resolver。Cloudflare 與 Quad9 都有檢測方法，各自只能確認自家服務的加密狀態。Cloudflare 的 [one.one.one.one/help](https://one.one.one.one/help){target="_blank"} 會列出你是否正在用 `1.1.1.1`、有沒有走 DoH 或 DoT。Quad9 的 [on.quad9.net](https://on.quad9.net/){target="_blank"} 只回答你有沒有在用 Quad9，要看加密得查 `proto.on.quad9.net` 的 TXT 紀錄，例如在 Windows PowerShell 執行 `Resolve-DnsName -Type TXT proto.on.quad9.net`，回 `doh` 代表走 DoH[^quad9-win11]。要看的是回報的 resolver 跟加密狀態，是否等於你設的那一家。在你平常用的瀏覽器與其他 App 環境下各測一次，兩邊結果可能不同。

## 什麼時候會失效

### 企業或校園網路

內部網域要靠內部 DNS 才解析得到，加密 DNS 把查詢送到外面，內部資源就找不到。多數作業系統允許針對特定網路關閉加密 DNS，或設定讓特定網域走內部解析，組織規模的正解是條件轉送或分割解析，不是叫所有人自己關掉。

### 登入頁攔截（captive portal）

旅館、機場的 Wi-Fi 要先開啟一個頁面登入，登入前網路多半擋掉往外的連線，加密 DNS 因此解析不出來，登入頁也就無法出現。現在多數作業系統會自己偵測並處理，真的需要手動關掉時要記得兩件事：關掉期間你的查詢對這個網路完全可讀，不要在那段時間做敏感操作。登入完立刻確認已經開回來，這一步很容易忘記。

### 加密 DNS 本身被封鎖

DoT 的第 853 埠很容易被擋掉。DoH 混在 HTTPS 裡比較難用埠號擋，網路管理者仍可以直接封鎖特定 resolver 的 IP 與網域。

## 台灣的在地脈絡

台灣讀者換掉 DNS 的常見動機是解析比較快，或者某些網域在電信商的 resolver 上連不到。第二個動機要看封鎖發生在哪一層，DNS 層的封鎖換 resolver 有用，IP 或 SNI 層的封鎖換誰回答你都連不上。

換掉之前值得知道你會一併失去什麼，中華電信 HiNet 寬頻版的色情守門員（申租才有，官方說明改用非 HiNet 的 DNS 就無法過濾[^hinet-filter]），以及依《詐欺犯罪危害防制條例》第 42 條等規定下令、由 TWNIC 協調各家業者以 DNS RPZ 執行的停止解析[^fraud-law][^twnic-rpz]，都是在 DNS 這一層運作的，社群首頁的 [什麼是 OONI](https://anoni.net/projects/asn-coverage/what-is-ooni/){target="_blank"} 對相關機制與它們在觀測資料裡的樣子有完整說明。換到境外 resolver 之後，上述封鎖會一起失效，失去的是那些封鎖原本擋下的詐騙網域與不當內容，換來的是不受誤擋影響。停止解析擋錯過正常的網站，2026 年 12 月 23 日就有許多使用 CloudFront 的網站一起連不上（見[正常網站的誤擋](../basics/network-censorship.md#正常網站的誤擋)）。同時用了加密，才換得到查詢不被電信商看到。家裡有長輩或小孩的話，這個取捨要自己衡量，過濾型 resolver 是一個折衷。

想用臺灣機構營運的公共 resolver，可以考慮 TWNIC 的 Quad101，位址 `101.101.101.101` 與 `101.102.103.104`，啟用 DNSSEC 驗證[^quad101]。想避開停止解析的誤擋時，換成 Quad101 沒有幫助，因為它的條款寫明會封鎖執法機關或主管機關指認的網域[^quad101-terms]。2026 年 12 月 28 日實測一個被停止解析的網域，Quad101 回傳的是封鎖公告頁的位址，Cloudflare 回傳正常的位址。

用這頁的四項準則看 Quad101，還要先了解以下幾點。

它沒有不過濾的版本，官網列出的過濾範圍除了釣魚、惡意軟體、殭屍網路 C&C 三類，還有一類是「違反適用法令之內容網域」[^quad101-terms]，最後這一類比前三類寬得多，而且沒有公布清單，你無法事先知道涵蓋哪些網域。要拿它來判斷網路有沒有被干擾，或者要執行 OONI Probe，這個性質會直接影響結果。

紀錄保留期間也長於境外那兩家，官方說明是僅保留最低限度的查詢資料，暫時性紀錄最長 30 天，因法律義務或配合事件調查可延長，內容包含來源與目的 IP、連接埠、查詢類型、網域名稱、時間戳與回應資料，長期保留的則是排除個人資訊的抽樣[^quad101-privacy]。對照 Cloudflare 對 `1.1.1.1` 承諾的 25 小時內刪除，差距在這裡。

加密端點則沒有列在官網上，官網說明支援 DoH 與 DoT，卻沒有給出主機名稱或網址[^quad101-terms]。照前面說過的邏輯，只填 `101.101.101.101` 這個 IP 不保證加密。2026 年 12 月實測，它沒有公布 DDR 紀錄，Apple 系統不會自動升級，查詢仍是明文。Android 私人 DNS 的自動模式則是 resolver 支援 DoT 就會升級[^android-dot]。同月實測另有可用的 DoH 與 DoT 端點，但現在的官網沒有列出，這裡也不列，想用加密請先向 TWNIC 確認。

選 Quad101 等於把紀錄交給臺灣的機構保管，官網說海外也設有服務節點[^quad101]，沒有承諾資料只留在境內。代價是接受一組包含法令遵循在內的過濾，以及長於境外那兩家的紀錄保留期間。這個取捨沒有標準答案，但它跟表上另外兩家不是同一種產品，選之前先知道差在哪裡。

執行 OONI Probe 的人要特別留意。依 `ts-017` 規格，網路連線測試（Web Connectivity）先用系統 resolver 解析網域，再跟測試輔助伺服器解出來的結果比對，位址或 ASN 對得上才算一致[^ooni-wc]。

裝置上任何第三方 resolver 都會影響結果，而且方向不同。過濾型 resolver 讓被擋的網域解到 `0.0.0.0`、公告頁面的位址，或回應網域不存在，量測看起來像當地網路遭到干擾，那是假陽性，至少會有人去查。不過濾的境外加密 resolver 更麻煩，它會直接繞過電信商在 DNS 層真正的封鎖，量測可能顯示一切正常，很難發現漏掉了什麼。社群長期在整理 [ASN 多樣性與台灣的觀測缺口](https://anoni.net/projects/asn-coverage/asn-diversity/){target="_blank"}，量測的目標就是台灣本地網路的 DNS 行為，所以量測時請使用該網路 DHCP 發下來的 resolver，關掉所有第三方加密 DNS，不分過不過濾。

三個容易漏掉的地方：手機的 Android 私人 DNS 是全系統設定，跨 Wi-Fi 與行動網路都生效。家裡的 Pi-hole 或 AdGuard Home 會讓裝置上明明沒設定卻已經被過濾。筆電整理乾淨了不代表手機也是。

## 帶走的檢查清單

設定完成後依這三題確認一遍，三題都答得出來才算設好。

1. 我填的欄位收的是主機名稱或網址嗎（只填 IP 不保證加密，Windows 11 看 DoH 有沒有開、退回明文有沒有關）
2. 系統、瀏覽器、路由器這三層我都確認過了嗎
3. 檢測頁回報的 resolver 與加密狀態，跟我設的那一家對得上嗎

執行 OONI Probe 之前，把上面三題反過來做一次，關掉所有第三方 resolver，手機與筆電各一份，並確認家裡的路由器沒有另外掛過濾。

## 常見問題

??? question "用電信商的 DNS 是不是最糟的選項"

    不一定。電信商本來就看得到你連上的每一個目的 IP，換掉 DNS 並不會讓它看不到你去了哪裡。改用加密 DNS，它少看到的是 DNS 查詢這一份，連線的 SNI 多半仍帶著網域名稱。換到境外 resolver 等於多一個原本看不到你的對象開始看得到，先想清楚你比較不希望被誰掌握。

??? question "加密 DNS 與 VPN 同時啟用會如何"

    通常由 VPN 決定。多數 VPN 客戶端會接管整台裝置的 DNS，把查詢送進隧道交給它自己的 resolver，你另外設的加密 DNS 可能完全不生效。這本身不算壞事，因為查詢已經在隧道裡，但你信任的對象變成 VPN 業者。例外是瀏覽器自己開的 DoH 與 Android 私人 DNS，它們可能繞過 VPN 的 DNS，這時看得到查詢的仍是你另外設的那家業者。Mullvad 的 Android 說明就寫明，想用它 App 裡的 DNS 設定要先關掉這兩項[^mullvad-android]。要確認實際狀況，用上面那幾個檢測頁在 VPN 開啟時測一次，看它回報的是誰。VPN 的取捨見 [VPN 的風險與選擇](./vpn-guide.md)。

??? question "設了會不會變慢"

    加密會多一次握手，第一次查詢通常慢一點，之後連線重用則相近。實際感受更取決於那家 resolver 在你這條線路上的距離，境外業者不一定比電信商快。想追求速度的話自己實測比看評測可靠，同一條線路不同時段的差異就不小。

??? question "組織要統一換，該怎麼部署"

    先決定改在哪一層，改在每台裝置上最可靠但要逐台管，用行動裝置管理（MDM）統一推送設定可以省下這道工，Apple 的 DNSSettings 描述檔經 MDM 安裝時只套用到受管理的 Wi-Fi 網路[^apple-dns]。改在路由器最為簡便，前提是那台設備自己支援加密上游，否則對外那段仍是明文。另外要處理內部網域的解析，正解是條件轉送或分割解析，讓內部網域走內部 DNS、其餘走加密上游。備援也要想清楚，填第二家等於把查詢分給兩家業者，隱私承諾直接打折。

??? question "免費的 resolver 為什麼免費"

    各家的位置不同，Cloudflare 是基礎設施業者，順帶取得網路效能的量測資料，匿名化的紀錄也依研究合作協議開放 APNIC 有限度查詢[^cf-privacy]。Quad9 是瑞士的非營利基金會，靠捐款與贊助營運，不含個人資料的彙整資料有時也會收費授權[^quad9-privacy]。Mullvad 本業是付費 VPN，原本也免費公開提供 resolver，2026 年 11 月收掉，改為出資贊助 Quad9。直接看它的記錄政策與資金來源，不要以收不收費作為判斷依據。

??? question "DNSSEC 跟加密 DNS 是同一件事嗎"

    兩件事。加密 DNS 讓傳輸過程不被讀取，DNSSEC 用簽章證明回應沒有被竄改。要注意兩個前提：驗證通常發生在 resolver 那一端，你的裝置取得的只是一個「已驗證」的標記，沒有加密傳輸的話那個標記本身也可能被路徑上的人偽造。DNSSEC 只保護有簽章的網域，很多常見網域並沒有簽，APNIC 2024 年的統計裡，前 100 萬個網域只有約 9.4% 有有效簽章[^apnic-dnssec]，對沒簽的網域它不提供任何保護。

## :material-chat-question: 一同瞭解

<div class="grid cards" markdown>

- [:material-incognito-off: 常被誤認為匿名的網路](../basics/mistaken-for-anonymity.md)
- [:material-file-tree: Metadata 是什麼，為什麼重要](../basics/metadata.md)
- [:material-vpn: VPN 的風險與選擇](./vpn-guide.md)

</div>

## :fontawesome-solid-diagram-project: 下一步可參與的專案

<div class="grid cards" markdown>

- [:material-access-point-network: 什麼是 OONI](https://anoni.net/projects/asn-coverage/what-is-ooni/){target="_blank"}
- [:material-chart-bar: 台灣 ASN 涵蓋率](https://anoni.net/projects/asn-coverage/asn-diversity/){target="_blank"}
- [:material-shield-account-outline: 個人隱私指引](https://anoni.net/join/privacy-guide/){target="_blank"}

</div>

[^cf-ip]: [1.1.1.1 IP addresses](https://developers.cloudflare.com/1.1.1.1/ip-addresses/){target="_blank"} 與 [1.1.1.1 Setup](https://developers.cloudflare.com/1.1.1.1/setup/){target="_blank"} - Cloudflare 開發者文件，`0.0.0.0` 的說明在後者。
[^cf-families]: [1.1.1.1 Setup](https://developers.cloudflare.com/1.1.1.1/setup/){target="_blank"} - Cloudflare 開發者文件，for Families 的 DoH 與 DoT 端點在此頁。
[^cf-privacy]: [1.1.1.1 Public DNS Resolver privacy](https://developers.cloudflare.com/1.1.1.1/privacy/public-dns-resolver/){target="_blank"} - Cloudflare 開發者文件。
[^cf-belgium]: [Cloudflare's forced withdrawal of 1.1.1.1 from Belgium](https://blog.cloudflare.com/1111-withdrawal-from-belgium/){target="_blank"} - Cloudflare 官方部落格（2026-12-10），停止日期與法院命令的說明在此頁。
[^cf-ios]: [Set up 1.1.1.1 on iOS](https://developers.cloudflare.com/1.1.1.1/setup/ios/){target="_blank"} - Cloudflare 開發者文件，手動設定只提供 IP 位址，加密需另裝 App。
[^cf-macos]: [Set up 1.1.1.1 on macOS](https://developers.cloudflare.com/1.1.1.1/setup/macos/){target="_blank"} - Cloudflare 開發者文件。
[^quad9]: [Service Addresses and Features](https://quad9.net/service/service-addresses-and-features/){target="_blank"} - Quad9 官方站。
[^quad9-press]: [Quad9 Faces New DNS Censorship Legal Challenge in France from Canal+](https://quad9.net/news/press/quad9-faces-new-dns-censorship-legal-challenge-in-france-from-canal/){target="_blank"} - Quad9 官方新聞稿（2024-12-10），德國 Sony Music 案於 2023 年 12 月取得有利結果、巴黎法院判決與全面封鎖的說明都在此頁。
[^quad9-privacy]: [Data and Privacy Policy](https://quad9.net/privacy/policy/){target="_blank"} - Quad9 官方隱私政策（1.1 版，2026-06-24 發布），IP 位址的處理方式在第 1.0 與 2.1 節。
[^quad9-dnssec]: [Quad9 Enables DNSSEC on All Service Endpoints](https://quad9.net/news/blog/quad9-enables-dnssec-on-all-service-endpoints/){target="_blank"} - Quad9 官方部落格（2026-04-09），`9.9.9.10` 自 2026-06-15 起啟用 DNSSEC 驗證的說明在此頁。
[^mullvad]: [Shutting down our public encrypted DNS servers and sponsoring Quad9 instead](https://mullvad.net/en/blog/2026/9/3/shutting-down-our-public-encrypted-dns-servers-and-sponsoring-quad9-instead/){target="_blank"} - Mullvad 官方部落格（2026-09-03），停止日期與改用 Quad9 的說明在此頁。
[^android]: [Manage advanced network settings on your Android phone](https://support.google.com/android/answer/9654714){target="_blank"} - Google 支援文件。
[^android-dot]: [DNS over TLS support in Android P](https://android-developers.googleblog.com/2018/04/dns-over-tls-support-in-android-p.html){target="_blank"} - Android Developers Blog，自動升級與指定主機名稱兩種模式的差別在此頁。
[^google-dot]: [DNS-over-TLS](https://developers.google.com/speed/public-dns/docs/dns-over-tls){target="_blank"} - Google Public DNS 文件，Android 9 起支援 DoT 的說明在此頁。
[^ms-doh]: [Secure DNS Client over HTTPS (DoH)](https://learn.microsoft.com/en-us/windows-server/networking/dns/doh-client-support){target="_blank"} - Microsoft Learn（Windows Server 2022 文件），已知 DoH 伺服器清單、三種加密設定與不通知的說明在此頁。
[^mozilla-trr]: [DNS over HTTPS (Trusted Recursive Resolver)](https://source.firefox.dev/docs/networking/dns/dns-over-https-trr.html){target="_blank"} - Firefox 原始碼文件，解析模式 `2`、`3` 的定義在此頁。
[^firefox-trr-skip]: [TRR Skip Reasons](https://source.firefox.dev/docs/networking/dns/trr-skip-reasons.html){target="_blank"} - Firefox 原始碼文件，canary heuristic 的診斷代碼在此頁。
[^chrome-dns]: [Use secure DNS in Chrome](https://support.google.com/chrome/answer/10468685){target="_blank"} - Google Chrome 說明，自動模式與自訂供應商的退回行為差別在此頁。
[^tor-socks]: [SOCKS extensions](https://spec.torproject.org/socks-extensions.html){target="_blank"} - Tor 規格文件。
[^odoh]: [RFC 9230: Oblivious DNS over HTTPS](https://www.rfc-editor.org/rfc/rfc9230.html){target="_blank"} - IETF。
[^quad101]: [Quad101](https://101.101.101.101/){target="_blank"} - TWNIC 營運的公共 DNS 服務。
[^quad101-terms]: [Quad101 服務條款](https://101.101.101.101/ann1.html){target="_blank"} - TWNIC，過濾範圍四類的列舉在此頁。
[^quad101-privacy]: [Quad101 隱私權政策](https://101.101.101.101/ann2.html){target="_blank"} - TWNIC，紀錄保留期間與 DNSSEC 驗證的說明在此頁。
[^ooni-wc]: [ts-017-web-connectivity](https://github.com/ooni/spec/blob/master/nettests/ts-017-web-connectivity.md){target="_blank"} - OONI 測試規格。
[^ddr]: [RFC 9462: Discovery of Designated Resolvers](https://www.rfc-editor.org/rfc/rfc9462.html){target="_blank"} - IETF，與 [Improve DNS security for apps and servers](https://developer.apple.com/videos/play/wwdc2022/10079/){target="_blank"} - Apple WWDC22，iOS 16 與 macOS Ventura 自動改用加密 DNS 的說明在後者。
[^private-relay]: [iCloud Private Relay Overview](https://www.apple.com/icloud/docs/iCloud_Private_Relay_Overview_Dec2021.pdf){target="_blank"} - Apple（2021-12），DNS 查詢使用 ODoH 的說明在此文件。
[^quad9-france]: [Quad9 Service Deactivation in France](https://quad9.net/news/blog/quad9-service-deactivation-in-france/){target="_blank"} - Quad9 官方部落格（2026-11-24），beIN 的封鎖要求、罰款與停止服務的說明在此頁。
[^quad9-faq]: [FAQs](https://docs.quad9.net/FAQs/){target="_blank"} - Quad9 文件，被擋網域回應 NXDOMAIN 的說明在此頁。
[^quad9-win11]: [Windows 11 (Encrypted)](https://docs.quad9.net/Setup_Guides/Windows/Windows_11_%28Encrypted%29/){target="_blank"} - Quad9 文件，用 `proto.on.quad9.net` 確認加密的方法在此頁。
[^google-doh]: [DNS-over-HTTPS (DoH)](https://developers.google.com/speed/public-dns/docs/doh){target="_blank"} - Google Public DNS 文件。
[^adox]: [ADoX Deployment in the Wild](https://labs.ripe.net/author/yevheniya-nosyk/adox-deployment-in-the-wild/){target="_blank"} - RIPE Labs（2026-04-24），權威伺服器支援加密的網域比例在此文。
[^dnscrypt-proxy]: [dnscrypt-proxy](https://github.com/DNSCrypt/dnscrypt-proxy){target="_blank"} - GitHub，支援 ODoH 與 Anonymized DNS 的說明在 README。
[^ech]: [RFC 9849: TLS Encrypted Client Hello](https://www.rfc-editor.org/rfc/rfc9849.html){target="_blank"} - IETF（2026-03）。
[^android-doh3]: [DNS-over-HTTP/3 in Android](https://security.googleblog.com/2022/07/dns-over-http3-in-android.html){target="_blank"} - Google Security Blog（2022-07）。
[^apple-dns]: [DNSSettings](https://developer.apple.com/documentation/devicemanagement/dnssettings){target="_blank"} - Apple 開發者文件，iOS 27 起標為淘汰、改用 `com.apple.configuration.network.dns-settings` 的說明在此頁。
[^win11-dns]: [Essential network settings and tasks in Windows](https://support.microsoft.com/en-us/windows/experience/connectivity-networking/essential-network-settings-and-tasks-in-windows){target="_blank"} - Microsoft 支援，Windows 11 的自動範本、手動範本、退回明文選項，以及 Windows 10 沒有這個設定的說明都在此頁。
[^hinet-filter]: [常見問題](https://familycare.hinet.net/faq){target="_blank"} - 中華電信色情守門員，改用非 HiNet DNS 就無法過濾的說明在此頁。
[^fraud-law]: [詐欺犯罪危害防制條例 第 42 條](https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0080226&flno=42){target="_blank"} - 全國法規資料庫。
[^twnic-rpz]: [TWNIC 依法執行主管機關命令，啟動 DNS RPZ 技術屏蔽措施](https://twnic.tw/blog/contents.php?id=69){target="_blank"} - TWNIC（2025-12-04）。
[^mullvad-android]: [Using Mullvad VPN on Android](https://mullvad.net/en/help/using-mullvad-vpn-on-android){target="_blank"} - Mullvad 說明，要使用者關閉私人 DNS 與瀏覽器安全 DNS 的說明在此頁。
[^apnic-dnssec]: [Calling time on DNSSEC?](https://blog.apnic.net/2024/05/28/calling-time-on-dnssec/){target="_blank"} - APNIC Blog（2024-05-28），前 100 萬個網域約 9.4% 有有效簽章的數字在此文。

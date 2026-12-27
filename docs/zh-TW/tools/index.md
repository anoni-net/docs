---
title: 工具層
subtitle: 工具的挑選、比較與安全強化
description: 匿名網路工具的入門索引，依連線、環境、觀測、日常基本功四個層次分群，幫你判斷自己這個情境該先讀哪幾篇。
icon: material/toolbox-outline
---

# :material-toolbox-outline: 工具層

這個分類介紹幾個在匿名網路討論中最常被提到的工具（還沒看過[概念層](../basics/index.md)的話，可以先翻一下打底）。文章按連線、環境、觀測、日常基本功四個層次排列，每個層次解決一類問題，挑跟你情境相關的那一群開始讀就好，不必整本看完。動工具之前可以先看 [威脅模型如何建立](../basics/threat-model.md)，確認自己在抗誰，避免把工具直接當答案的誤區。

## 四個層次的關係 { #先看這篇 }

<figure markdown="span">
    <img class="diagram-tall" src="https://assets.anoni.net/diagrams/tool-layers-v4.zh-TW.svg"
        alt="四個工具層的結構關係。連線層的 Tor 工具家族是核心，環境層的匿名作業系統把整個連線層包在裡面，讓系統預設走 Tor 而且關機不留痕跡。觀測層獨立在旁邊，記錄的是連線遇到了什麼，把封鎖與降速轉成有時間、地點、ASN 的公開資料，它不保護連線。日常隱私基本功橫跨在最底下，通訊軟體、密碼管理與匿名支付這些不管你用哪一層都要。四層不是階梯，挑跟情境相關的那一群讀就好。">
    <figcaption>四層之間，哪一層包住哪一層。四層不是階梯，也沒有先後順序。挑跟你情境相關的那一群讀就好，判斷依據回到威脅模型。</figcaption>
</figure>

環境層把連線層整個包在裡面，所以裝了 Tails 等於同時有了連線層。觀測層獨立在旁邊，記錄連線遇到了什麼，本身不保護連線。日常基本功橫跨在最底下，不管上面用哪一層都要。匿名、隱私與規避審查的差別，以及新聞媒體、公民團體為什麼需要匿名網路，寫在社群首頁的[匿名網路](https://anoni.net/about/anonymity-network/){target="_blank"}。

## 連線層：Tor 工具家族

想匿名瀏覽、傳檔的人，從這群開始。其中 Signal Proxy 與 VPN 兩篇不屬於 Tor 家族，同樣是繞行封鎖會用到的連線工具，放這裡對照著讀。想開一個瀏覽器分頁，替受審查地區的人轉發 Tor 連線，見社群首頁的 [Tor Snowflake 橋接點](https://anoni.net/join/tor-snowflake/){target="_blank"}。

- [什麼是 Tor](./what-is-tor.md)：Tor 如何使用、跟 VPN 差在哪、什麼時候不該用。
- [Tor Browser 進階設定](./tor-browser-advanced.md)：橋接、安全等級、Onion 站點與身分隔離。
- [手機上的 Tor](./tor-browser-mobile.md)：Android 的官方 Tor Browser 與 iOS 的 Onion Browser，安裝、第一次啟動、確認連線真的經由 Tor，以及什麼時候該改用電腦。
- [經 Tor 可以看的台灣新聞網站](./taiwan-news-over-tor.md)：在中國被封鎖、經 Tor 實際測試過打得開的 20 個網站，以及打不開時的處理方式。
- [Signal Proxy](./signal-proxy.md)：Signal 被封鎖的地區怎麼用 proxy 連回服務，以及營運者看得到什麼。
- [OnionShare](./onionshare.md)：透過 Tor 起臨時 onion service，匿名傳檔、收檔、架站、聊天。
- [VPN 的風險與選擇](./vpn-guide.md)：VPN 的具體風險、怎麼挑值得信任的服務、各地能不能用，以及什麼時候該改用 Tor。
- [加密 DNS 怎麼選、怎麼確認真的生效](./encrypted-dns.md)：DoH、DoT、DoQ 的差別，resolver 業者的挑選準則，各平台的欄位收什麼、失敗時會不會靜默退回明文。

## 環境層：匿名作業系統

要把整個作業系統一起切開的高敏感任務（採訪、處理外來檔案、行動現場），從這群開始。

- [什麼是 Tails](./what-is-tails.md)：從 USB 啟動、預設走 Tor、關機後不留痕跡的可攜式系統，以及何時該改用 Tails。跟 Whonix、Qubes 的比較在社群首頁的[技術文章](https://anoni.net/articles/tails-vs-whonix-vs-qubes/){target="_blank"}。
- [GrapheneOS：高度隱私的行動作業系統](./grapheneos.md)：把 Android 安全強化並去 Google 化的手機系統，以及 Google 收緊 AOSP 後它面臨的處境。

## 觀測層：網路審查的可驗證紀錄

想確認自己遇到的是否為封鎖，見[網路封鎖的手法與繞過方式](../basics/network-censorship.md#封鎖的確認方式)，裡面寫了 OONI Probe 的用法與結果的讀法。

想把「連不上」、「跑很慢」變成可引用的公開資料，或想發起封鎖測量活動的人，相關的工具放在社群首頁的 [OONI 觀測涵蓋率](https://anoni.net/projects/asn-coverage/){target="_blank"}底下，包含[什麼是 OONI](https://anoni.net/projects/asn-coverage/what-is-ooni/){target="_blank"} 與 [OONI Run v2 操作說明](https://anoni.net/projects/asn-coverage/ooni-run-v2/){target="_blank"}。想盤點某國有多少 Tor 中繼、頻寬多大、落在哪些電信網路，可以用社群自架的 [AI 助理的 Tor 節點查詢](https://anoni.net/projects/onionoo-mcp/){target="_blank"}。

## 日常隱私基本功

想從通訊、協作、帳號、金流、AI 使用先補齊基礎的人，從這群開始。各篇主題彼此獨立，不必照順序。

- [手機隱私設定逐步指引](./phone-privacy-settings.md)：拿著自己的手機照編號調整，iPhone、Android、Samsung Galaxy 各有對照的路徑，約三十分鐘。
- [社群平台的隱私設定](./social-media-settings.md)：LINE、Facebook、Instagram、Threads 上決定同事、前任、家人與陌生人能不能找到你、看得到你什麼的設定，以及 Facebook 社團的管理方式。
- [藍牙追蹤器的偵測與處理](./bluetooth-tracker.md)：AirTag 這類追蹤器被偷放進包包或車上時，iPhone 與 Android 偵測得到哪些、收到警示後如何找出來，以及找到之後先顧安全再決定是否停用。
- [網路釣魚的辨識與防範](./phishing.md)：假登入頁與魚叉式釣魚如何運作，更新、密碼管理器、passkey、附件與郵件圖片這幾項防範，以及輸入了密碼之後的處理。
- [裝置加密與資料抹除](./device-encryption.md)：Windows、Mac、Linux、iPhone、Android 的全碟加密，復原金鑰存在哪裡，以及出售或送出裝置前的清除。
- [裝置被檢查或拿走時的準備](./device-checks.md)：臨檢、出入境與活動現場之前要移走哪些內容、何時需要另一支手機、當天的鎖定方式，以及拿回裝置之後的處理。
- [親友與夥伴的聯絡約定](./contact-plan.md)：失聯多久要開始找人、備援的聯絡管道、確認本人的方式，以及群組的規則。
- [檔案與照片交出前的處理](./share-files.md)：遮住畫面裡的人與地點、清除位置與作者資訊，以及各種傳送方式的差別。
- [共用裝置與帳號的隱私](./shared-home.md)：跟家人、伴侶或室友共用時，對方可以看到的內容、會被發現的更動，以及帳號與電腦的分開方式。
- [惡意軟體的防範與處理](./malware.md)：常見的傳播方式、防毒與安裝來源、入侵跡象，以及發現之後先斷網、換裝置改密碼、重灌系統的順序。
- [網路銀行盜轉的防範](./online-banking.md)：台灣近期網銀盜轉的三種情形、銀行正在更換的驗證方式、可以更改的轉帳與通知設定，以及出現不明轉帳時的處理順序。
- [匿名通訊工具比較](./messaging-comparison.md)：Signal、SimpleX、Session、Briar、Matrix 的端對端加密、Metadata 與身分模型差異。
- [Signal 的設定與群組管理](./signal-guide.md)：註冊鎖、電話號碼的顯示、自動銷毀訊息、通知與備份這幾項值得調整的設定，以及大型群組的權限、管理員與群組規則。
- [什麼是 CryptPad](./what-is-cryptpad.md)：伺服器讀不到內容的線上協作辦公套件，文件在瀏覽器端就完成加密，社群自架網站有完整正體中文介面。
- [密碼管理器入門](./password-manager.md)：Bitwarden、KeePassXC、1Password、Apple Passwords 的取捨，加上 TOTP、Passkey、硬體金鑰。
- [Asian Diceware 密語字典](./asian-diceware.md)：社群參考 EFF 做的 7776 字密語詞表，混入亞洲外來語，教你怎麼用骰子或安全亂數產生好記又夠強的密語。
- [什麼是 age](./what-is-age.md)：規格一頁、金鑰一行、沒有選項的檔案加密格式。怎麼用、格式長什麼樣、跟 PGP 差在哪，以及站上的檔案加密工具為什麼選它。
- [PGP 加密郵件入門](./pgp.md)：記者或組織請你用 PGP 加密寄信時，在 Thunderbird 建立金鑰、匯入對方的公鑰、核對指紋並寄出加密信，Proton Mail 要補的設定，以及 PGP 無法保護的部分。
- [郵件別名怎麼用，以及它把信任交給誰](./email-alias.md)：轉寄服務、自有網域 catch-all 與加號子地址的差別，別名把往來紀錄集中到誰手上，以及台灣哪些場合用得上、哪些場合接不上。
- [RSS 訂閱入門](./rss.md)：不必註冊帳號、依發布時間排列的網站追蹤方式，閱讀器如何挑選、本機與雲端閱讀器的取捨，以及經由 Tor 讀取 onion 版本的 feed。
- [加密貨幣的隱私光譜](./crypto-privacy-spectrum.md)：BTC、Monero、Zcash、穩定幣的隱私差異與自管錢包、multisig。
- [用 AI 工作時怎麼避免資料外洩](./ai-privacy.md)：貼進去的內容去了哪裡、消費版與企業版的分野、刪除對話為什麼不等於資料消失、你沒有主動貼卻也送出去的那些，以及中國境內服務的另一套框架。

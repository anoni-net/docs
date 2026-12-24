---
title: 從你的身分開始
subtitle: 依身分挑一條閱讀路徑
description: 依照一般大眾、公民團體、新聞媒體、獨立記者、開源科技開發者五種身分，各給一條起步的閱讀路徑。每條路徑都指向站上既有的文章，分成二十分鐘與一週兩種深度。
icon: material/sign-direction
# 公民團體、新聞媒體、獨立記者三條路徑 2026-12 併進本頁（toomore/anoni-net-ws#544），
# 各自一個 ## 小節。hooks/offline_index.py 依這份清單從小節裡的連結解析出「把一條
# 路徑存進裝置」要存的頁面，caution 決定按鈕旁的敏感提醒（三條都含場景頁）。
# id 對到小標的 {#id}，卡片連結與 redirect_maps 也用同一組。
offline_paths:
  - id: civil-society
    caution: true
  - id: media
    caution: true
  - id: independent-journalist
    caution: true
---

# :material-sign-direction: 從你的身分開始

站上的頁面不少，第一次進來很難判斷哪幾篇跟自己有關。下面依身分各給一條起步路徑，二十分鐘的版本先讀三篇，一週的版本再補十篇上下。公民團體、新聞媒體、獨立記者三條寫在本頁，一般大眾另成一頁。開發者那張卡片連到社群首頁的參與頁，依手上的資源分成四條參與路線。

每條路徑都指向站上既有的文章，本身不寫新的內容。想直接找某個風險的完整處理流程，到[場景](../scenarios/index.md)看，那裡按處境分篇。

## 五個入口

<div class="grid cards" markdown>

- :material-account-outline:{ .lg .middle style="color: var(--cat-privacy);" } **一般大眾**

    ---

    沒有特殊處境，只是不想被平台與廣告商過度側寫。從最低成本的調整開始，其他四種身分同樣要做到。

    [:octicons-arrow-right-24: 一般大眾的起步路徑](./everyone.md)

- :material-account-group:{ .lg .middle style="color: var(--brand-cyan-500);" } **公民團體**

    ---

    倡議組織、社福團體、研究型 NGO 的專職人員與志工。組織資料盤點、匿名線索管道、匿名捐款與個資法的限制。

    [:octicons-arrow-right-24: 公民團體的起步路徑](#civil-society)

- :material-newspaper-variant-outline:{ .lg .middle style="color: var(--cat-privacy);" } **新聞媒體**

    ---

    編輯台、法務與 IT 都在的媒體組織。公開的收件管道、素材保存與調取應對、查證時不燒掉來源。

    [:octicons-arrow-right-24: 新聞媒體的起步路徑](#media)

- :material-account-edit-outline:{ .lg .middle style="color: var(--cat-privacy);" } **獨立記者**

    ---

    自由撰稿人、獨立媒體的一人團隊、公民記者。同一台裝置怎麼分層、一個人怎麼收線索、出國採訪的準備。

    [:octicons-arrow-right-24: 獨立記者的起步路徑](#independent-journalist)

- :material-console:{ .lg .middle style="color: var(--brand-cyan-500);" } **開源科技開發者**

    ---

    會架伺服器、會寫程式、會處理資料、會寫文件的人。架設節點、觀測資料分析、校園提案、文件與翻譯，四條可以認領的線。

    [:octicons-arrow-right-24: 開發者的參與路徑](https://anoni.net/join/){target="_blank"}

</div>

## 把一條路徑存進裝置

選好身分之後，可以把該路徑連到的頁面一次存進手機或電腦，沒有網路時照樣能讀。Tor Browser 與 onion、IPFS 版不提供離線功能，原因見[離線閱讀](../offline.md)。

<div id="start-offline"></div>

<script src="../js/offline-library.js"></script>

## 公民團體 {#civil-society}

適用倡議組織、社福團體、研究型 NGO、地方社群的專職人員與長期志工。組織的處境跟個人不同，你要保護的東西通常屬於別人，捐款人、服務對象、願意說話的內部員工，出問題時承擔後果的也是他們。

二十分鐘的版本先建立判斷依據，一週的版本補到能實際調整組織的做法。

### 你大概正在處理的三件事 {#civil-society-situations}

#### 組織的資料散在各種免費服務上

共用的表單、群組聊天室、成員個人信箱轉寄的檔案。真的出事時很難盤點哪些資料還在誰手上，誰的存取權從來沒有收回。先把要保護的東西與要防的對手寫下來，後面選工具才有依據。

先填 [威脅模型清單](../utils/threat-model.md)，三題答完會產出一份可以帶進會議討論的摘要。

#### 有人想提供線索，卻不敢用實名管道

對方可能是體制內的員工、當事人，或不想曝光的目擊者。一般的表單與信箱會留下可比對的紀錄，對方需要一條能自己判斷風險的通道。

看 [上傳機敏資訊流程](https://anoni.net/join/upload-sensitive/){target="_blank"}，社群自己在用的那條通道就是這樣做的：檔案傳上自架的 Send，連結設成一次下載就失效並加上密碼，再把連結給收件人。

#### 捐款人不想留下紀錄，組織仍需開立收據

公益勸募條例、政治獻金法與洗錢防制在這裡互相牽制，可行的空間比多數人想的窄。

看 [倡議組織的匿名捐款管道](https://anoni.net/join/payments-research/nonprofit-donation/){target="_blank"}，組織方與捐款人兩種角色分開寫。

### 二十分鐘：先讀這三篇 {#civil-society-20min}

1. [威脅模型清單](../utils/threat-model.md)：三題答完會標出答案裡的錯配，例如對手填到國家級、成本卻填最低。填的內容預設不存，重新整理就沒了，要留可以用 passkey 加密存在裝置上
2. [社運行動者的數位準備](../scenarios/activist.md)：動員前、行動現場、行動之後的逐步建議，可以當成組織成員的共同準備
3. [匿名通訊工具比較](../tools/messaging-comparison.md)：決定組織對內對外各用哪一套之前先看

### 一週：把基本功補起來 {#civil-society-week}

#### 組織內部的協作

- [威脅模型如何建立](../basics/threat-model.md)：清單背後的三題怎麼想出來的，帶團隊討論時需要這一篇
- [Metadata 是什麼，為什麼重要](../basics/metadata.md)：誰跟誰在什麼時候聯絡過，內容加密擋不住這一層
- [什麼是 CryptPad](../tools/what-is-cryptpad.md)：共筆與表單的替代方案
- [社群自架服務](https://anoni.net/services/){target="_blank"}：Matrix、CryptPad、Send、表單，社群自架的幾套都開放使用

#### 組織的網站

- [組織網站遇到重大漏洞時的確認與應對](https://anoni.net/join/org-website-vulnerability/){target="_blank"}：網站的哪一層歸誰更新、要問主機商或外包商什麼，以及修補後的檢查

#### 對外的線索與捐款

- [上傳機敏資訊流程](https://anoni.net/join/upload-sensitive/){target="_blank"}：社群自己在用的那條通道，檔案走自架的 Send，連結會自動失效
- [檔案 metadata 清除器](../utils/strip-metadata.md)：發布素材前在瀏覽器裡清乾淨，檔案不會送出去
- [倡議組織的匿名捐款管道](https://anoni.net/join/payments-research/nonprofit-donation/){target="_blank"}：完整流程與法規限制

#### 台灣的法規 {#civil-society-law}

- [台灣個資法 2025 修法](https://anoni.net/join/privacy-guide/pdpa/){target="_blank"}：組織持有個資的義務有變動
- [實名要求與資料市場](https://anoni.net/articles/realname-data-market/){target="_blank"}：實名要求的盤點、資料市場的四個窗口，末尾有依機關分列的訴求對照表
- [揭弊者保護法](https://anoni.net/join/privacy-guide/whistleblower/){target="_blank"}：內部員工願意說話時，法律保護到哪裡
- [治理章程](https://anoni.net/about/governance/){target="_blank"}：社群自己的決策方式與爭議處理，需要寫組織章程時可以參考

### 不分身分都要做到的 {#civil-society-baseline}

組織的制度做好了，成員個人的帳號被盜一樣會把整條線拉開。下面兩篇跟身分無關，每一種處境都適用。

- [一般人平常該做到什麼](../scenarios/everyday-baseline.md)：依實際效果排序的做法，二十分鐘讀完
- [常被誤認為匿名的網路](../basics/mistaken-for-anonymity.md)：加密 DNS、IPFS 這類工具為什麼不等於匿名，以及判斷任何工具的四個提問

### 帶得走的東西 {#civil-society-take-away}

- 威脅模型清單答完按「複製摘要」，貼進組織的共筆或會議紀錄，換人接手時不用重問一次
- [社群自架服務](https://anoni.net/services/){target="_blank"}的 Matrix、CryptPad 與 Send 都開放社群使用，不需要另外架
- 有問題到 [Matrix 公開 room](https://anoni.net/services/){target="_blank"} 問，需要傳敏感檔案寄 [whisper@anoni.net](mailto:whisper@anoni.net)

### 這條路徑沒有處理的 {#civil-society-not-covered}

- **成員個人在集會現場的準備**：[社運行動者的數位準備](../scenarios/activist.md)有寫，路徑裡列的是組織層面的部分
- **帳號已經被盜、裝置已經遺失**：先看 [緊急求救](../help/index.md)，那一頁列出台灣的求助專線
- **香港與澳門的組織**：上面的法規段落全部以台灣脈絡撰寫。2020 年《國安法》與 2024 年《維護國家安全條例》之後，香港的倡議組織面對的風險層級與可用的求助管道都跟台灣差距很大，請對照自身處境重新評估

## 新聞媒體 {#media}

適用有編輯台、法務與 IT 的媒體組織。組織能做到的事跟個人不同，收件管道、素材保存、刊出後的紀錄清理都需要跨部門對齊，一個記者自己改工具解決不了。

想找個人層級的做法，看[獨立記者](#independent-journalist)那一節。

### 你大概正在處理的三件事 {#media-situations}

#### 官網有聯絡信箱，卻沒有一條來源敢用的通道

一般信箱會在寄件端與收件端各留一份紀錄，寄信的人也無從判斷風險。願意提供內部文件的人多半清楚這一點，所以他們選擇不寄。

看[公開的安全收件管道](../scenarios/journalist.md#公開的安全收件管道)，裡面說明一條可公開的管道需要哪些條件。

#### 素材散在記者的個人裝置與各種雲端

採訪錄音、拍到的文件、通訊紀錄，分別落在個人手機、私人雲端硬碟與公司信箱。真的收到調取要求時，編輯台通常答不出來哪些東西還留著、留在誰手上。

看[媒體側的紀錄](../scenarios/journalist.md#媒體側的紀錄)，處理的正是組織這一層。

#### 收到疑似內部文件，需要在不燒掉來源的前提下查證

查證動作本身會留下痕跡。向第三方求證的問法、報導寫出來的細節，都可能把範圍縮小到只剩幾個人。

看[報導細節的來源指紋](../scenarios/journalist.md#報導細節的來源指紋)。

### 二十分鐘：先讀這三段 {#media-20min}

1. [公開的安全收件管道](../scenarios/journalist.md#公開的安全收件管道)：對外要先有一條管道，其餘都建立在上面
2. [威脅模型清單](../utils/threat-model.md)：三題答完會產出一份摘要，適合帶進編輯台會議討論。填的內容留在瀏覽器分頁裡，不會存到任何地方
3. [媒體側的紀錄](../scenarios/journalist.md#媒體側的紀錄)：組織保存了什麼、保存多久，決定被調取時交得出什麼

### 一週：把制度補起來 {#media-week}

#### 建立收件管道

- [OnionShare](../tools/onionshare.md)：來源不需要註冊帳號就能傳檔案給你
- [上傳機敏資訊流程](https://anoni.net/join/upload-sensitive/){target="_blank"}：社群自己在用的那條通道，檔案走自架的 Send，連結會自動失效
- [匿名通訊工具比較](../tools/messaging-comparison.md)：後續聯絡走哪一套

#### 素材的保存與清理

- [Metadata 是什麼，為什麼重要](../basics/metadata.md)：檔案本身以外還帶了什麼
- [檔案 metadata 清除器](../utils/strip-metadata.md)：發布前在瀏覽器裡清乾淨，檔案不會送出去
- [加密儲存](../scenarios/journalist.md#加密儲存)：素材留在哪裡、誰有鑰匙

#### 查證與刊出

- [隱形字元偵測](../utils/invisible.md)：有一節專門說明記者查證時怎麼避免燒掉來源，文件裡的隱形標記是常見的追人手法
- [報導細節的來源指紋](../scenarios/journalist.md#報導細節的來源指紋)：哪些細節寫出去就縮小了範圍
- [報導刊出後的整理](../scenarios/journalist.md#報導刊出後的整理)：記者端、來源端、媒體端各自要做的事

#### 台灣的法規 {#media-law}

- [揭弊者保護法](https://anoni.net/join/privacy-guide/whistleblower/){target="_blank"}：內部員工願意說話時，法律保護到哪裡
- [法規與通訊紀錄](../scenarios/journalist.md#法規與通訊紀錄)：調取的門檻與實務
- [台灣個資法 2025 修法](https://anoni.net/join/privacy-guide/pdpa/){target="_blank"}：媒體持有個資的義務有變動
- [實名要求與資料市場](https://anoni.net/articles/realname-data-market/){target="_blank"}：門號、位置與連線紀錄怎麼被調取與販售，附五年調取統計與可遞件的追問清單

### 不分身分都要做到的 {#media-baseline}

編輯台的制度做好了，記者個人的帳號被盜一樣會把來源暴露出去。下面兩篇跟身分無關，每一種處境都適用。

- [一般人平常該做到什麼](../scenarios/everyday-baseline.md)：依實際效果排序的做法，二十分鐘讀完
- [常被誤認為匿名的網路](../basics/mistaken-for-anonymity.md)：加密 DNS、IPFS 這類工具為什麼不等於匿名，以及判斷任何工具的四個提問

### 帶得走的東西 {#media-take-away}

- 威脅模型清單答完按「複製摘要」，貼進編輯台的共筆，換人接手時不用重問一次
- [隱形字元偵測](../utils/invisible.md)與[檔案 metadata 清除器](../utils/strip-metadata.md)都在瀏覽器裡執行，不送出任何資料，可以直接推薦給整個編輯台
- 有問題到 [Matrix 公開 room](https://anoni.net/services/){target="_blank"} 問，需要傳敏感檔案寄 [whisper@anoni.net](mailto:whisper@anoni.net)

### 這條路徑沒有處理的 {#media-not-covered}

- **記者個人的裝置與帳號分層**：見[獨立記者](#independent-journalist)那一節，寫的是個人能自己完成的部分
- **出國採訪與研討會**：見[出差與研討會的數位準備](../scenarios/asia-travel.md)
- **已經發生的資安事件**：先看[緊急求救](../help/index.md)
- **香港與澳門的媒體**：上面的法規段落全部以台灣脈絡撰寫。2020 年《國安法》與 2024 年《維護國家安全條例》之後，香港媒體面對的風險層級與可用的求助管道都跟台灣差距很大，請對照自身處境重新評估

## 獨立記者 {#independent-journalist}

適用自由撰稿人、獨立媒體的一人團隊、公民記者。面對的威脅跟大型媒體的記者相同，可以投入的成本與能仰賴的支援差很多，所以優先順序需要重排。

有編輯台、法務與 IT 的組織，看[新聞媒體](#media)那一節。

### 你大概正在處理的三件事 {#independent-journalist-situations}

#### 一台手機與一台筆電，承載採訪與生活的全部

同一支手機聯絡來源、聯絡家人、登入銀行。裝置遺失或被查扣時，失去的東西是整批的，來源的聯絡紀錄也在裡面。

先看[怎麼維持多個網路身分](../basics/multiple-identities.md)，分層的通用做法都在那一篇。

#### 沒有機構信箱，來源只能從個人社群帳號找到你

對方在你的公開帳號私訊，訊息內容與雙方的關聯都留在平台上。你需要一條能公開貼出來、對方自己就能評估風險的通道。

看[公開的安全收件管道](../scenarios/journalist.md#公開的安全收件管道)，一個人也做得起來。

#### 出國採訪，裝置要過海關

入境查驗裝置在部分地區是常態，解鎖與否都有代價。裡面若有來源的聯絡紀錄，風險由對方承擔。

看[出差與研討會的數位準備](../scenarios/asia-travel.md)，十四地逐一整理。

### 二十分鐘：先讀這三篇 {#independent-journalist-20min}

1. [記者保護消息來源](../scenarios/journalist.md)：從第一次接觸到報導刊出的完整流程，先通讀一次建立全貌
2. [威脅模型清單](../utils/threat-model.md)：三題答完會標出答案裡的錯配，例如對手填到國家級、成本卻填最低。填的內容預設不存，重新整理就沒了，要留可以用 passkey 加密存在裝置上
3. [怎麼維持多個網路身分](../basics/multiple-identities.md)：一個人要撐起多重身分，靠的是規則而非工具

### 一週：把基本功補起來 {#independent-journalist-week}

#### 把工作與生活分開

- [郵件別名怎麼用，以及它把信任交給誰](../tools/email-alias.md)：註冊用的信箱與採訪用的信箱分開，成本很低
- [密碼管理器入門](../tools/password-manager.md)：分層之後帳號會變多，人腦記不住
- [密語與密碼產生器](../utils/passphrase.md)：在瀏覽器裡產生，不送出任何資料
- [匿名通訊工具比較](../tools/messaging-comparison.md)：跟來源聯絡走哪一套

#### 一個人也做得到的幾件事

- [什麼是 Tor](../tools/what-is-tor.md)：查資料時不讓對方看到你在查
- [OnionShare](../tools/onionshare.md)：來源不用註冊帳號就能傳檔案給你，不需要架伺服器
- [什麼是 Tails](../tools/what-is-tails.md)：處理特別敏感的素材時，換一個乾淨的作業環境
- [檔案 metadata 清除器](../utils/strip-metadata.md)：發稿前清掉照片與文件裡的座標與裝置資訊

#### 出門採訪

- [出差與研討會的數位準備](../scenarios/asia-travel.md)：東亞與東南亞十四地的審查、SIM 實名與入境查機對照，目的地不在清單上時，[複製頁內的 prompt](../scenarios/asia-travel.md#ai-briefing) 請自己的 AI 整理一份

#### 台灣的法規 {#independent-journalist-law}

- [揭弊者保護法](https://anoni.net/join/privacy-guide/whistleblower/){target="_blank"}：來源是內部員工時，法律保護到哪裡
- [法規與通訊紀錄](../scenarios/journalist.md#法規與通訊紀錄)：調取的門檻與實務

### 不分身分都要做到的 {#independent-journalist-baseline}

一個人工作的時候，你自己的習慣就是工作的防線，同一組帳號與同一台裝置兩邊都在用。下面兩篇跟身分無關，每一種處境都適用。

- [一般人平常該做到什麼](../scenarios/everyday-baseline.md)：依實際效果排序的做法，二十分鐘讀完
- [常被誤認為匿名的網路](../basics/mistaken-for-anonymity.md)：加密 DNS、IPFS 這類工具為什麼不等於匿名，以及判斷任何工具的四個提問

### 帶得走的東西 {#independent-journalist-take-away}

- 威脅模型清單答完按「複製摘要」，貼到你自己選的地方，換題目時回頭再填一次
- [隱形字元偵測](../utils/invisible.md)：取得文件先掃一次，隱形標記是常見的追人手法
- [社群自架服務](https://anoni.net/services/){target="_blank"}的 Matrix、CryptPad 與 Send 都開放使用，一人團隊不必自己架
- 有問題到 [Matrix 公開 room](https://anoni.net/services/){target="_blank"} 問，需要傳敏感檔案寄 [whisper@anoni.net](mailto:whisper@anoni.net)

### 這條路徑沒有處理的 {#independent-journalist-not-covered}

- **機構層級的素材保存與調取應對**：見[新聞媒體](#media)那一節
- **已經發生的資安事件**：先看[緊急求救](../help/index.md)，那一頁列出台灣的求助專線
- **香港與澳門的記者**：上面的法規段落全部以台灣脈絡撰寫。2020 年《國安法》與 2024 年《維護國家安全條例》之後，香港記者面對的風險層級與可用的求助管道都跟台灣差距很大，請對照自身處境重新評估

## 跟站上其他入口的差別

| 你想找的 | 去哪裡 |
|---|---|
| 我是誰，該從哪幾篇開始讀 | 本頁 |
| 我面對某個風險，要完整的處理流程 | [場景](../scenarios/index.md) |
| 某個工具的用途、限制與設定 | [工具](../tools/index.md) |
| 匿名、隱私、metadata 這些詞的意思 | [概念](../basics/index.md) |
| 我想加入社群一起做事 | [社群參與](https://anoni.net/join/){target="_blank"} |
| 現在就需要找到人求助 | [緊急求救](../help/index.md) |

## 找不到你的身分

這五種身分是社群目前接觸最多的對象，涵蓋不到的處境還很多。到 [Matrix 公開 room](https://anoni.net/services/){target="_blank"} 說明你的狀況，會幫助我們判斷下一個入口頁要寫哪一種。有實務經驗想分享，也可以匿名寄到 [whisper@anoni.net](mailto:whisper@anoni.net)。

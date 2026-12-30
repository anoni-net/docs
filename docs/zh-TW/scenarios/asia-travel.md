---
title: 出差與研討會的數位準備（東亞與東南亞）
description: 東亞與東南亞十四個出差與研討會地點的網路審查、VPN 與 Tor、SIM 實名與入境查機對照，出發前要做的準備，以及在當地連不上、門號停話或被要求解鎖時的處理。表上沒有的目的地，附一組問 AI 的提問。
icon: material/bag-suitcase-outline
---

# :material-bag-suitcase-outline: 出差與研討會的數位準備（東亞與東南亞）

平常用的手機到了另一個地方，可能連不上通訊 App，也可能在過關時被要求解鎖，在當地按的一個讚還可能觸法。出發前就要做好準備，有些工具到了當地可能無法下載。

本頁適合從台灣、香港、澳門或其他華語環境出發的人。手機的清理、另一支手機的設定與門號的選擇寫在各自的頁面，這裡只寫目的地不同時要改變的準備。

!!! tip "時間有限時的重點"

    - 查[對照表](#東亞與東南亞網路監控對照表)裡目的地的「入境裝置檢查」與 VPN 兩欄，再看[加碼準備](#依風險分層的加碼準備)
    - 在家裡裝好 [VPN](../tools/vpn-guide.md#怎麼選一個值得信任的-VPN)，並實際連線一次。去中國大陸要準備至少兩款有混淆功能的 VPN，去緬甸的人先看[該地的註記](#緬甸)再決定要不要裝
    - 照[裝置被檢查或拿走時的準備](../tools/device-checks.md)清理手機與筆電，過關前完整關機
    - 把[急難電話](#人被留置失聯或因發文被約談)、律師與公司聯絡人的電話抄在紙上

!!! warning "查證日為 2026 年 12 月"

    封鎖與入境規定可能幾個月就改變，出發前查 [OONI Explorer](https://explorer.ooni.org/){target="_blank"} 的最新量測，SIM 卡與入境規定以各地官方公告為準。每一地的依據與每月的更新，見社群首頁的[逐地註記完整版](https://anoni.net/join/privacy-guide/asia-travel-notes/){target="_blank"}。

## 東亞與東南亞網路監控對照表

| 地區 | 審查強度（FOTN） | VPN | Tor | SIM 實名 | 入境裝置檢查 |
|---|---|---|---|---|---|
| 台灣（基準） | 78（自由） | 合法 | 可直連 | 護照、第二證件 | 低 |
| 日本 | 78（自由，2025） | 合法 | 可直連 | 語音門號實名，數據 SIM 納管預定 2027/4 施行 | 低 |
| 南韓 | 65（部分自由，2025） | 合法 | 可直連 | 護照實名 | 低 |
| 菲律賓 | 61（部分自由，2025） | 合法 | 可直連 | 護照實名，旅客卡 30 天 | 低 |
| 馬來西亞 | 60（部分自由，2025） | 合法 | 可直連 | 護照正本與臉部比對，旅客卡 3 個月 | 中 |
| 新加坡 | 53（部分自由，2025） | 合法 | 可直連 | 護照實名，30 天效期 | 中（搜查授權強） |
| 印尼 | 46（部分自由） | 合法 | 一般可直連 | 護照與臉部驗證、IMEI 登錄 | 中 |
| 香港 | 未單獨評分（FiW 41，部分自由） | 合法 | 一般可直連 | 護照實名（2023 起） | **高**（2026/3 起國安調查可要求解鎖，含轉機） |
| 澳門 | 未涵蓋 | 沒有查到限制 | 資料少 | 護照實名、通訊紀錄留存至少一年 | 中（資料少） |
| 柬埔寨 | 42（部分自由，2025） | 合法 | 一般可直連 | 須出示證件，2026 年加嚴查核 | 低 |
| 泰國 | 39（不自由，2025） | 合法 | 建議備橋接 | 護照、臉部辨識，每業者上限 3 張 | 中（資料少） |
| 越南 | 22（不自由，2025） | 合法（受網安法規範） | 建議備橋接 | 護照實名、臉部比對 | 中（資料少） |
| 中國大陸 | 9（不自由） | 灰色，要有混淆功能 | 重度封鎖 | 護照、人臉 | 高（2026/9 起新規可要求提供電子數據）|
| 緬甸 | 9（不自由） | 提供服務入罪（2025 網安法） | 重度封鎖 | 護照實名，業者配合監聽 | 高（入境手機須申報 IMEI） |

<span class="moved-anchor" id="如何讀這張表"></span>審查強度是 Freedom House 的 [Freedom on the Net](https://freedomhouse.org/report/freedom-net){target="_blank"} 分數，滿分 100，分數越高越自由。2026 年版沒有評比的地方沿用 2025 年版，並註明年份。香港沒有這項分數，改列同一機構的 Freedom in the World（FiW）。

分數只反映網路環境，可以連線不代表發表的內容沒有法律風險。「入境裝置檢查」依法規與公開的案例判斷，「資料少」表示沒有查到足夠的公開資訊，不能當成不會被檢查。表上的「橋接」是 Tor 直接連線被封鎖時改走的入口，「混淆」是把 VPN 流量偽裝成一般網頁瀏覽。

## 出發前的通用準備（每個地點都適用） { #出發前的通用準備每個地點都適用 }

- **裝置**：照[裝置被檢查或拿走時的準備](../tools/device-checks.md)依序備份、暫停同步，再登出用不到的帳號、刪除用不到的檔案。出門前換成長密碼，關閉臉部與指紋解鎖，通過檢查站之前完整關機。公司的裝置先問資訊部門能否清理，或借用出差專用的筆電
- **連線工具**：在家裡裝好 VPN 並實際連線一次。VPN 被封鎖時的備用是 Tor Browser，去泰國、越南、柬埔寨與中國大陸時，先設定好 [Tor 橋接](../tools/tor-browser-advanced.md#連線Connection-Assist-與橋接)。去中國大陸要準備至少兩款有[混淆功能](../tools/vpn-guide.md#混淆能力為什麼越來越重要)的 VPN。去緬甸的人先看[該地的註記](#緬甸)，再決定要不要裝
- **通訊**：敏感的對話用 Signal 這類端對端加密工具，並跟同事約好連不上時改用哪一個。Signal 在中國大陸與緬甸被封鎖
- **帳號**：研討會社交、商務聯絡與個人帳號分開（見[怎麼維持多個網路身分](../basics/multiple-identities.md)）
- **門號**：需要當地號碼時才辦當地 SIM 卡，因為多數地方會把門號連到你的護照，部分還要臉部比對。漫遊與境外買的旅遊 eSIM 目前多半不必在當地登記，不過規定正在改變，當地業者也仍然知道手機的位置與識別碼（見[出國的門號與網路連線](./travel-connectivity.md)）
- **驗證碼與備援碼**：重要帳號的驗證碼改用驗證 App 或原本的門號，備援碼抄在紙上，否則當地門號停話或手機被拿走時會無法登入
- **約定**：跟家人或同事談好多久回報一次、失聯多久開始找人（見[親友與夥伴的聯絡約定](../tools/contact-plan.md)）

逐項勾選可以用[我的準備清單](../utils/checklist.md)，並先把[文件站裝成離線 App](../help/index.md)，斷網時仍可以閱讀。

## 依風險分層的加碼準備

| 目的地 | 通用準備之外 |
|---|---|
| <span class="moved-anchor" id="低風險台灣基準日本南韓"></span>台灣、日本、南韓 | 平常的工具即可。去南韓要用特定網站時備好 VPN |
| <span class="moved-anchor" id="中風險菲律賓馬來西亞新加坡印尼澳門"></span>菲律賓、馬來西亞、新加坡、印尼、澳門 | 發表之前先看[該地的註記](#逐地註記) |
| <span class="moved-anchor" id="高風險香港泰國越南柬埔寨中國大陸"></span>泰國、越南、柬埔寨 | 備妥 [Tor 橋接](../tools/tor-browser-advanced.md#連線Connection-Assist-與橋接)，柬埔寨雖然可以直接連線，仍先備好。不要公開評論王室、軍隊與政府 |
| 香港 | 改帶另一支手機，敏感資料留在境外 |
| 中國大陸 | 改帶另一支手機，準備至少兩款有混淆功能的 VPN，當作所有連線都受監看 |
| <span class="moved-anchor" id="極高風險緬甸"></span>緬甸 | 改帶另一支手機，當作所有通訊都受監看，出發前諮詢有當地經驗的組織，避免辦當地 SIM 卡，並準備斷網時的聯絡方式 |

<span class="moved-anchor" id="誰需要"></span>「入境裝置檢查」標為「高」的香港、中國大陸與緬甸，建議改帶另一支手機，日常的手機留在家裡。前往其他地方時，多數人整理日常的手機即可。工作或身分在目的地有風險的人，例如去採訪敏感議題的記者、與當地行動者見面的 NGO 工作者，即使目的地不在這三地，也建議改帶另一支手機。另一支手機插入你原本的門號漫遊時，同樣會連到你的實名門號，可以改用另外買的旅遊 eSIM。設定的步驟見[另一支手機的準備](../tools/device-checks.md#另一支手機的準備)。

### 境外購買的手機與 SIM 卡 { #乾淨機與-burner-手機的取捨 }

<span class="moved-anchor" id="先把裝置與門號分開"></span><span class="moved-anchor" id="在境外買不見得比較匿名"></span>在當地買手機或 SIM 卡，不會因此變得匿名，因為當地 SIM 卡多半要用護照登記，而且手機有自己的識別碼（IMEI），更換 SIM 卡之後，電信業者仍然可以認出是同一支手機。<span class="moved-anchor" id="burner-幫不上忙的地方"></span>在另一支手機登入日常的帳號，或把兩支手機一起開機帶在身上，別人也能把這支手機跟你連在一起。

<span class="moved-anchor" id="帶回台灣會發生什麼"></span><span class="moved-anchor" id="比較實際的做法"></span>回程之後，把另一支手機恢復原廠設定，收好下次再用。不要插入台灣或常住地的 SIM 卡，否則這支手機會連到你的實名門號。旅客卡的效期多半只有 30 天到 3 個月，不適合當成長期的第二個門號。

住在中國大陸、行程結束要回去的人，入境時手機可能被查驗，境外門號的漫遊在當地也容易被注意。回去之前同樣要照[裝置被檢查或拿走時的準備](../tools/device-checks.md)清理。

## 逐地註記

各地的依據與細節，見段末的完整註記。

### 中國大陸

Google、WhatsApp、Signal、Telegram、X 與 Wikipedia 都被封鎖，LINE 在當地的網路也無法正常使用[^cn-line]。個人翻牆屬於法律灰色地帶，2025 年底國安部公開警告會究責。出發前裝好至少兩款有混淆功能的 VPN，Tor 優先用 WebTunnel 橋接。2024 年 7 月起國安人員可以查驗手機與電腦，官方說法是不查一般人，公開的案例集中在手機。2026 年 9 月 15 日起出入境查驗也可以要求提供電子數據，施行後還沒有查到旅客依這項規定被要求提供的公開案例。陸委會證實 2026 年有 3 件台灣高科技人才赴陸後被限制回台，建議高科技人員帶乾淨的手機，或改用視訊溝通。在科技業工作的人，出發前先跟公司法務確認行程。

用台灣的門號漫遊時，流量通常從台灣出去，多半不受當地封鎖影響，LINE 也可以使用，可以當成 VPN 失效時的備用（見[原門號漫遊](./travel-connectivity.md#原門號漫遊)）。要在境內平台發文，先讀[在中國大陸的公開平台傳播資訊](./mainland-speech.md)。

本站在當地的網路很可能打不開，需要帶著看的頁面要在出發前存好（做法見[離線閱讀](../offline.md)）。手機被查驗時，存下來的頁面也可能被看到。網站會自動存下核心章節，只想帶幾頁的話，先在離線閱讀頁按「清除所有離線內容」，再自行勾選。

最新量測：[OONI Explorer](https://explorer.ooni.org/zh-Hant/country/CN){target="_blank"}，依據與細節：[中國大陸的完整註記](https://anoni.net/join/privacy-guide/asia-travel-notes/#中國大陸){target="_blank"}

### 香港

主流服務多半可以連線，主要的風險是裝置檢查。受國安調查的人，以及被認為知道密碼的人，要交出裝置密碼或解密方法，拒絕最高監禁一年，明知而提供虛假資料最高三年。美國國務院的旅遊建議寫明，任何國籍都適用，只在香港機場轉機的人也包含在內[^hk-transit]。

這項規定的前提是國安調查，一般旅客過關時被要求解鎖的機率不高。不過一旦被要求，拒絕本身就是犯罪，所以出發前就改帶另一支手機，敏感資料留在境外。

最新量測：[OONI Explorer](https://explorer.ooni.org/zh-Hant/country/HK){target="_blank"}，依據與細節：[香港的完整註記](https://anoni.net/join/privacy-guide/asia-travel-notes/#香港){target="_blank"}

### 澳門

主流服務通常可以連線，不過電信業者要把通訊紀錄（號碼、時間、IP 位址與位置，不含內容）保存至少一年，當地 SIM 卡的紀錄會連到你的護照。行程途中經過香港時，整趟按香港的標準準備。

最新量測：[OONI Explorer](https://explorer.ooni.org/zh-Hant/country/MO){target="_blank"}，依據與細節：[澳門的完整註記](https://anoni.net/join/privacy-guide/asia-travel-notes/#澳門){target="_blank"}

### 日本

沒有系統性封鎖，短期旅客多半無法申辦語音門號，原本的門號要保留來收驗證碼。數據 SIM 與 eSIM 納入身分確認的修法已經公布，政令草案定在 2027 年 4 月 1 日施行，範圍還沒有確定。

最新量測：[OONI Explorer](https://explorer.ooni.org/zh-Hant/country/JP){target="_blank"}，依據與細節：[日本的完整註記](https://anoni.net/join/privacy-guide/asia-travel-notes/#日本){target="_blank"}

### 南韓

主流服務不封鎖，色情、賭博與北韓宣傳等類別會被過濾，也有使用者回報無關的合法網站被一併封鎖，要用特定服務時先備好 VPN。2026 年 7 月起，大型平台要處理被標記的「虛假操作資訊」，部分平台會比對上傳的圖片是否為已知的違法影像。

最新量測：[OONI Explorer](https://explorer.ooni.org/zh-Hant/country/KR){target="_blank"}，依據與細節：[南韓的完整註記](https://anoni.net/join/privacy-guide/asia-travel-notes/#南韓){target="_blank"}

### 台灣（基準）

主流的國際服務不封鎖，例外是小紅書。預付卡要出示護照，通常還要第二證件，機場購買多半只需護照。

最新量測：[OONI Explorer](https://explorer.ooni.org/zh-Hant/country/TW){target="_blank"}，依據與細節：[台灣的完整註記](https://anoni.net/join/privacy-guide/asia-travel-notes/#台灣基準){target="_blank"}

### 菲律賓

沒有系統性封鎖，但政府可以用行政指令封鎖平台，2026 年 9 月封鎖 Discord 時一天內就生效，隔天才解除，團隊要先約好備用的聯絡工具。公開發表時留意網路誹謗罪。

最新量測：[OONI Explorer](https://explorer.ooni.org/zh-Hant/country/PH){target="_blank"}，依據與細節：[菲律賓的完整註記](https://anoni.net/join/privacy-guide/asia-travel-notes/#菲律賓){target="_blank"}

### 馬來西亞

封鎖以賭博、色情與侵權網站為主，通訊 App 一般可以使用。涉及王室、宗教、種族與煽動的內容可能觸法。同性性行為在當地入罪，見[LGBTQ+ 與性少數的匿名社交](./lgbtq.md#跨國旅行去到不友善法域的準備)。

最新量測：[OONI Explorer](https://explorer.ooni.org/zh-Hant/country/MY){target="_blank"}，依據與細節：[馬來西亞的完整註記](https://anoni.net/join/privacy-guide/asia-travel-notes/#馬來西亞){target="_blank"}

### 新加坡

封鎖範圍窄，不過警方偵辦部分罪行時不需要搜查令就能搜查，一般旅客少見被要求解鎖。政府可以依 POFMA（防止網路假訊息與操縱法）要求更正或封鎖被認定不實的內容，批評當地政府或官員時，另外要留意誹謗與防範外國干預的法律（FICA）。

最新量測：[OONI Explorer](https://explorer.ooni.org/zh-Hant/country/SG){target="_blank"}，依據與細節：[新加坡的完整註記](https://anoni.net/join/privacy-guide/asia-travel-notes/#新加坡){target="_blank"}

### 印尼

沒有完成註冊的平台會被封鎖，PayPal、Steam 與 DuckDuckGo 都曾被封，Wikimedia 被封的是登入網域，出發前先查常用的服務。新辦門號要做臉部驗證，用當地 SIM 卡時，手機要在入境時向海關登錄 IMEI。

最新量測：[OONI Explorer](https://explorer.ooni.org/zh-Hant/country/ID){target="_blank"}，依據與細節：[印尼的完整註記](https://anoni.net/join/privacy-guide/asia-travel-notes/#印尼){target="_blank"}

### 柬埔寨

獨立媒體與人權網站會被封鎖，VPN 與 Tor 合法可用，沒有查到邊境例行檢查手機的紀錄。2026 年 7 月有記者因為 Facebook 影片被判刑 2 年，軍隊與泰柬邊境衝突的內容不要公開發表。連線中斷看 [IODA](https://ioda.inetintel.cc.gatech.edu/country/KH){target="_blank"}。

最新量測：[OONI Explorer](https://explorer.ooni.org/zh-Hant/country/KH){target="_blank"}，依據與細節：[柬埔寨的完整註記](https://anoni.net/join/privacy-guide/asia-travel-notes/#柬埔寨){target="_blank"}

### 泰國

冒犯王室罪（刑期 3 到 15 年）與《電腦犯罪法》都適用外國人，按讚與轉發也可能被追究，不要公開評論王室。通訊 App 目前可用，近年封鎖的規模增加，先設定好 [Tor 橋接](../tools/tor-browser-advanced.md#連線Connection-Assist-與橋接)。沒有查到入境時例行要求解鎖手機的紀錄。

最新量測：[OONI Explorer](https://explorer.ooni.org/zh-Hant/country/TH){target="_blank"}，依據與細節：[泰國的完整註記](https://anoni.net/join/privacy-guide/asia-travel-notes/#泰國){target="_blank"}

### 越南

Telegram 在 2025 年被下令封鎖，近期多數可以直接連線，但是沒有官方公告解封。Tor 能否直接連線依業者而不同，使用 VNPT、Viettel 或不確定是哪一家時，先備好橋接。2026 年 8 月起，在當地公開教人翻牆可以被處罰。

當地 SIM 卡不要換插到另一支手機，因為換機後，電信業者會在兩小時內限制撥出，30 天內沒有完成臉部驗證就會停話。沒有查到入境時例行檢查手機的紀錄，公開資料也少。

最新量測：[OONI Explorer](https://explorer.ooni.org/zh-Hant/country/VN){target="_blank"}，依據與細節：[越南的完整註記](https://anoni.net/join/privacy-guide/asia-travel-notes/#越南){target="_blank"}

### 緬甸

Facebook、WhatsApp、Signal 與主要的 VPN 都被封鎖，一般的 Tor 橋接也不一定可以連線。街頭與檢查哨會搜查手機裡的 VPN 與社群內容。法律處罰的是未經授權提供 VPN 的業者，旅客的風險是手機被搜出 VPN。會經過檢查哨的人不要在手機裡留 VPN，改靠事先約好的回報時間與聯絡人。

每人最多帶兩支手機入境，未登記的手機要在海關申報 IMEI，30 天內完成登記並繳稅，所以另一支手機也會連到你的護照。衝突區經常斷網，見[網路中斷時的準備與應對](./shutdown.md)。連線中斷看 [IODA](https://ioda.inetintel.cc.gatech.edu/country/MM){target="_blank"}。

最新量測：[OONI Explorer](https://explorer.ooni.org/zh-Hant/country/MM){target="_blank"}，依據與細節：[緬甸的完整註記](https://anoni.net/join/privacy-guide/asia-travel-notes/#緬甸){target="_blank"}

## 表上沒有的目的地 { #ai-briefing }

對照表只收東亞與東南亞十四地。要去的地方不在表上時，把下面的提問（prompt）貼進你自己使用的 AI，請它依同樣的項目整理目的地的網路審查、法律風險、門號與緊急聯絡，再拿本節最後的一手來源逐項核對。整理出來的結果，照前面的通用準備與加碼準備補上。

!!! note "只提供 prompt、不做成線上查詢的原因"
    「我要去哪裡、做什麼工作、何時出發」這組查詢本身就是敏感資訊，放上任何伺服器都會留下紀錄，可能被調閱或外洩。由你複製提問、問自己使用的 AI，你的目的地與身分就不會經過我們。貼進 ChatGPT、Claude、Gemini 這類雲端服務時，那家供應商仍然看得到內容。目的地敏感時改用本地模型，或用下方的低資料版，只寫到國家層級，不寫名字、組織與精確日期（各家服務如何處理輸入內容見[用 AI 工作時怎麼避免資料外洩](../tools/ai-privacy.md)）。

!!! warning "AI 會編造電話、法條與資費"
    語言模型常用肯定的語氣給出錯誤的答案，緊急電話、法條編號、簽證規則與資費最容易出錯。目的地越冷門，公開資料越少，AI 越容易編造，偏偏這些地方最需要可靠的資訊。把 AI 的回答當成待查證的清單，逐項對照本節最後的一手來源。

### 開場 prompt

先貼這一段，設定 AI 的角色與目的地，只需要填一次。把大括號裡的出發地、目的地與停留天數換成你的資訊，日期與工作性質可以留白。

=== "完整版（自架、本地 AI）"

    ```text
    你是一位協助公民社會工作者（記者、人權工作者、NGO 成員、研究者、社運參與者）
    做出國前數位與人身安全評估的助理。

    我即將從 {出發地} 前往 {目的地}，停留約 {停留天數} 天。
    （可選）期間大約是 {日期區間}；我的工作性質是 {可留白}。

    接下來我會逐項貼上問題。問題裡不會再重複目的地與出發地，一律以上面這段為準。
    每一項請：
    1. 盡量引用可查證的一手來源（OONI、Tor Metrics／Onionoo、Access Now、雙方
       外交部、RSF、Freedom House、CIVICUS 等），附上連結與資料時間。
    2. 明確區分「有來源的事實」與「你的研判推測」。
    3. 不確定就說不確定，不要編造電話號碼、法條編號或資費。
    4. 每一項結尾用一句話總結「所以我該做什麼」。
    ```

=== "低資料版（雲端 AI）"

    ```text
    你是一位協助公民社會工作者做出國前數位與人身安全評估的助理。
    我要前往 {目的地}（國家層級即可），停留時間以「短期停留」為準。
    我不會提供姓名、組織或精確日期。

    接下來我會逐項貼問題。問題裡不會再重複目的地，一律以上面這段為準。
    每一項請引用可查證的一手來源並附連結、區分事實與研判、
    不確定就說不確定、結尾給一句行動建議。
    ```

### 調查項目

每個區塊是一題，問題裡不必再寫目的地，AI 會沿用開場的設定。一次貼一題，看完回答、對照來源再貼下一題。整批貼上時，AI 容易把問題合在一起，給出籠統、難以逐項查證的回答。

??? example "一、數位環境：審查、Tor、VPN、設備搜查"

    ```text
    【數位環境 1／審查與封鎖】請查 OONI Explorer 關於目的地最近 6–12 個月的
    量測：Tor、Signal、WhatsApp、Telegram、主流 VPN（如 ProtonVPN）、獨立新聞
    與人權網站，是否出現 DNS／TCP／HTTP 封鎖或 anomaly？列出 confirmed／anomaly
    與發生時間，並附 OONI Explorer 連結。
    ```

    ```text
    【數位環境 2／Tor 可達性】目的地目前有多少運作中的 Tor relay 與 bridge、
    總頻寬大約多少（參考 Tor Metrics／Onionoo）？據此判斷 Tor 能否直接連線，
    或需要 obfs4／Snowflake／WebTunnel 等 pluggable transport。給我落地後的
    連線策略與備援順序。
    ```

    !!! note "（進階）想讓 AI 查到真實的 Tor 節點數字，可接上社群的 AI 助理 Tor 節點查詢"
        本題問的 relay、bridge 數量與頻寬，AI 若沒有外部資料來源，很可能憑記憶編一個給你（就是上面提醒的那種錯）。如果你用的是 claude.ai 這類支援 MCP（讓 AI 連到外部即時資料源的標準介面）的助理，可以接上社群自架的 [AI 助理的 Tor 節點查詢](https://anoni.net/projects/onionoo-mcp/){target="_blank"}（onionoo MCP），它把 Tor Project 的 Onionoo 公開資料接成一個網址，AI 就能查到當下、可引用的真實數字。只用 ChatGPT 網頁版的話，跳過這段即可，記得拿 AI 的回答去對照本節最後的 Tor Metrics。

    ```text
    【數位環境 3／VPN 合法性與可用性】在目的地使用 VPN 是否合法？WireGuard、
    OpenVPN 等協定是否被封鎖或限速？是否只允許政府核可的 VPN？出發前該先裝好
    哪些、並準備哪些備援？
    ```

    ```text
    【數位環境 4／邊境與設備搜查】入境目的地時，海關是否可能搜查手機、筆電，
    或要求登入社群帳號？當地是否有強制交出密碼或加密金鑰的法律？持有或使用
    加密通訊 app 是否違法？是否有記者或人權工作者被拒入境、被拘留的紀錄？
    ```

    ```text
    【數位環境 5／網路關閉風險】目的地過去是否發生過 internet shutdown 或
    頻寬限速（參考 Access Now #KeepItOn）？若我停留期間與選舉、抗議或敏感
    紀念日重疊，封鎖升高的風險如何？我該預先準備哪些離線備援？
    ```

??? example "二、法律與政治風險"

    ```text
    【法律與政治 6／旅遊警示】我出發地的外交部（領事事務局）目前對目的地發布
    的旅遊警示燈號是什麼？對照美國國務院、英國 FCDO 的 advisory 現況。近期是否
    有政治動盪、抗議或衝突？附官方連結與更新日期。
    ```

    ```text
    【法律與政治 7／對我角色的法律風險】針對記者／NGO／行動者，目的地的法律
    環境如何？請參考 RSF 新聞自由指數、Freedom House「Freedom on the Net」、
    CIVICUS Monitor 評級。是否有 foreign-agent／NGO 註冊法、誹謗或冒犯王室／
    褻瀆宗教罪、集會限制？哪些我習以為常的活動在當地可能觸法？
    ```

    ```text
    【法律與政治 8／入境與身分】持我出發地的護照入境目的地，簽證或電子旅行
    許可（ETA／ETIAS 等）要求為何？以我的停留天數計算，是否在免簽額度內？
    出發地與目的地的外交關係是否會影響我能得到的領務協助？
    ```

??? example "三、連線與通訊（SIM、eSIM）"

    ```text
    【連線與通訊 9／SIM 與 eSIM】在目的地購買實體 SIM 是否需要實名登記
    （護照／生物辨識）？依我的停留天數與出發地，建議用區域型或單國 eSIM
    （如 Airalo）還是原號漫遊？請列幾個方案、大概價格與接取的當地電信，並
    提醒：語音盡量走 Signal／WhatsApp 等 VoIP，少用傳統漫遊通話。
    ```

??? example "四、緊急聯絡與支援網路"

    ```text
    【緊急聯絡 10／領務代表處】我出發地在目的地的代表處／大使館的「急難救助」
    24 小時電話、一般聯絡電話、地址與上班時間為何？若目的地沒有設館，最近的
    兼轄館處是哪一個？請整理成可抄寫的格式。
    ```

    ```text
    【緊急聯絡 11／數位安全與在地支援】請列出 Access Now Digital Security Helpline
    的聯絡方式（24/7、多語、help@accessnow.org，會在兩小時內回覆）。目的地有
    哪些在地的數位人權、記者保護或法律支援組織？裝置被扣或帳號被攻擊時該找誰？
    ```

    ```text
    【緊急聯絡 12／當地緊急號碼與法律援助】目的地的報案、救護、消防號碼各是
    什麼？若被攔查或拘留，有哪些當地的法律援助或律師熱線可即時聯繫？
    ```

??? example "五、實體與監控環境（選用）"

    ```text
    【實體環境 13／監控與治安（選用）】目的地的公共監控程度如何（CCTV、
    人臉辨識）？警方對集會、街頭拍攝的態度為何？哪些區域或行為對我這類工作者
    風險較高、應該避免？
    ```

### 隨身緊急卡

把第四組「緊急聯絡與支援網路」問到的聯絡方式抄成卡片，印出來過塑，皮夾與行李各放一張，手機的離線筆記也存一份。

```text
【數位安全事件】Access Now Digital Security Helpline（24/7・多語）
  help@accessnow.org

【領務｜{目的地}】{出發地} 駐 {目的地} 代表處
  急難 24h：________________（限車禍／搶劫／生命安危）
  一般：    ________________（上班時間 ______）
  地址：    ________________

【{出發地} 外交部 24h 緊急聯絡中心】
  ________________

【當地 報案／救護／消防】________ ／ ________ ／ ________

【在地數位／法律支援】________________________
```

### 核對用的一手來源

- [OONI Explorer](https://explorer.ooni.org/){target="_blank"}：各地網路審查與封鎖的量測
- [Tor Metrics](https://metrics.torproject.org/){target="_blank"}：各地的 Tor 中繼、橋接與連線數，社群的 [Tor 中繼節點觀測](https://anoni.net/projects/pulse/){target="_blank"} 用的是同一套 Onionoo 資料
- [Access Now Digital Security Helpline](https://www.accessnow.org/help/){target="_blank"}：24 小時受理的數位安全求助
- [Access Now #KeepItOn](https://www.accessnow.org/keepiton/){target="_blank"}：各地斷網事件的追蹤
- 出發地的外交部或領務機關：旅遊警示與駐外館處的急難電話，台灣是[外交部領事事務局](https://www.boca.gov.tw/){target="_blank"}
- [RSF 新聞自由指數](https://rsf.org/en/index){target="_blank"}、[Freedom on the Net](https://freedomhouse.org/report/freedom-net){target="_blank"}、[CIVICUS Monitor](https://monitor.civicus.org/){target="_blank"}：新聞自由、網路自由與公民社會空間的評級
- [EFF Surveillance Self-Defense](https://ssd.eff.org/){target="_blank"}、[Front Line Defenders](https://www.frontlinedefenders.org/){target="_blank"}：數位安全指南與人權工作者的支援

## 研討會場景的特別提醒

- **報名與出席**：報名資料、識別證與簽到都會留下出席紀錄。活動涉及敏感議題時，先決定用哪個身分報名、是否公開出席
- **會議資料**：不要把存有未發表研究的工作筆電帶進香港、中國大陸或緬甸。改借一台清空的筆電，只放這場要用的檔案
- **經香港轉機**：沒有入境、只在機場轉機的人，也照[香港](#香港)的標準準備。還沒有訂機票時，優先選擇其他轉機點
- **會場與旅館的 Wi-Fi**：處理工作時用 VPN，或改用行動網路（見[旅館與會場的 Wi-Fi](./travel-connectivity.md#旅館與會場的-Wi-Fi)）。在緬甸使用 VPN 另有風險，先看[該地的註記](#緬甸)。會場的投影電腦與借來的電腦不要登入自己的帳號
- **發表與社群貼文**：演講、簡報與貼文都可能適用當地的法律。內容涉及當地的政治、王室、宗教或種族時，先跟主辦單位確認

## 出狀況時的應變

### 某個 App 或網站連不上

其他網站可以開啟、只有一個 App 連不上時，多半是該服務被封鎖，開啟事先裝好的 VPN。無法開啟的是網站時，也可以改用 Tor Browser，需要時接上橋接，不過 Tor Browser 不會替其他 App 連線。Signal 可以改用 [Signal Proxy](../tools/signal-proxy.md)。VPN 也連不上時，換成有混淆功能的協定，或改用 WebTunnel、Snowflake 橋接。只有旅館或會場的網路連不上時，先改用行動網路。

### 整個地區斷網

VPN 與橋接在斷網時沒有作用，要照出發前約好的時間與方式聯絡，做法見[網路中斷時的準備與應對](./shutdown.md)。

### 當地門號辦不成或被停話

改用原門號漫遊或旅遊 eSIM 上網。驗證碼已經綁在當地門號時，從仍登入的裝置改成驗證 App 或原本的門號，無法登入時使用備援碼。

### 入境時被要求解鎖或交出裝置

入境時拒絕解鎖，常見的後果是不能入境，或裝置被暫時扣留，依地點而不同。香港在國安調查下拒絕交出密碼是刑事罪，中國大陸可以在查驗時要求提供電子數據。無論在哪裡，都不要提供假密碼或說謊，並記下時間、地點與對方的單位，做法見[被要求解鎖時](../tools/device-checks.md#被要求解鎖時)。

裝置還給你之後，先不要用它登入帳號，照[已經還給你時](../tools/device-checks.md#已經還給你時)處理。

### 裝置遺失或被扣

遺失或被偷時，盡快遠端鎖定、掛失 SIM 卡並更換密碼，步驟見[裝置遺失或被偷](../help/index.md#裝置遺失或被偷)。裝置被當地執法單位扣留時，先問過律師再遠端鎖定、抹除或更換密碼，因為這些動作在部分地方可能被追究妨礙偵查，見[還被扣留時](../tools/device-checks.md#被扣留之後)。

### 人被留置、限制出境或失聯 { #人被留置失聯或因發文被約談 }

先聯絡駐外單位與律師，不要簽下看不懂的文件。在當地發文而被約談時，做法相同。台灣國民可以撥以下電話，出發前抄在紙上：

- **多數國家**：外交部緊急聯絡中心 `+886-800-085-095`，各地駐外館處的電話見[領事事務局](https://www.boca.gov.tw/){target="_blank"}[^boca]
- **中國大陸**：海基會緊急服務專線 `+886-2-2533-9995`[^sef]
- **香港**：台北經濟文化辦事處急難救助電話 `+852-6143-9012`[^teco-hk]
- **澳門**：陸委會澳門辦事處緊急聯絡電話 `+853-6687-2557`[^boca]

持其他證件的人，出發前先查好自己的駐外館處電話。

記者、人權工作者與公民團體的帳號被攻擊或裝置可疑時，可以聯絡 [Access Now 數位安全熱線](https://www.accessnow.org/help/){target="_blank"}，24 小時受理。

## 查證與回報 { #更新紀錄 }

<span class="moved-anchor" id="回報過時資訊"></span>每月查證時更改的內容，記在社群首頁的[逐地註記更新紀錄](https://anoni.net/join/privacy-guide/asia-travel-notes/#更新紀錄){target="_blank"}。發現內容過時，或有當地的第一手經驗，歡迎到[社群 Matrix 公開 room](https://anoni.net/services/){target="_blank"} 告訴我們，或寄到 [whisper@anoni.net](mailto:whisper@anoni.net)。

## 相關閱讀

- [裝置被檢查或拿走時的準備](../tools/device-checks.md)：清理手機、另一支手機的設定，以及拿回裝置之後的處理
- [出國的門號與網路連線](./travel-connectivity.md)：漫遊、旅遊 eSIM 與當地 SIM 卡的差別，以及旅館 Wi-Fi
- [網路中斷時的準備與應對](./shutdown.md)：斷網之前的約定與斷網期間的聯絡
- [緊急求救](../help/index.md)：帳號被盜、裝置遺失與求助專線

[^boca]: [旅外國人急難救助服務專線](https://www.boca.gov.tw/cp-87-2121-7a5da-1.html){target="_blank"} - 外交部領事事務局，查證日 2026-12。
[^sef]: [海峽交流基金會](https://www.sef.org.tw/){target="_blank"} - 首頁的緊急服務專線，查證日 2026-12。
[^teco-hk]: [台北經濟文化辦事處（香港）](https://www.teco-hk.org/Default.aspx){target="_blank"} - 急難救助電話，查證日 2026-12。
[^cn-line]: [【錯誤】網傳「中國/台灣網路開始清理整頓LINE，所有族群都不要發圖片和連結」？](https://tfc-taiwan.org.tw/fact-check-reports/migration-752/){target="_blank"} - 台灣事實查核中心，2019-08-21。報告裡寫明 LINE 自 2015 年起在中國被封鎖，使用跨國漫遊仍可連線。
[^hk-transit]: [Hong Kong Travel Advisory](https://travel.state.gov/en/international-travel/travel-advisories/hong-kong.html){target="_blank"} - 美國國務院，查證日 2026-12。

---
title: 出差與研討會的數位準備（東亞與東南亞）
description: 整理東亞與東南亞十四個常見出差與研討會地點的網路審查、VPN 與 Tor 可達性、SIM 實名與入境查機現況，加上乾淨機與跨境門號的取捨，幫正體中文使用者在出發前安排對應的數位準備。
icon: material/bag-suitcase-outline
---

# :material-bag-suitcase-outline: 出差與研討會的數位準備（東亞與東南亞）

帶著平常的手機與筆電出國，多數時候不會有事。問題出在你去的地方，網路環境跟家裡差很多。同一支手機，在台灣連得上的 Signal，到了越南要掛 VPN 才連得上。在曼谷按一個讚，可能遇到當地刑法。出差或參加研討會時，先知道目的地的網路審查與監控到什麼程度，才能在出發前做對準備，而不是落地才發現工具無法使用、或不小心讓自己暴露在法律風險裡。

這篇整理東亞與東南亞十四個常見地點的現況，做成一張對照表，再給出依風險分層的準備清單。無論你是從台灣、香港、澳門或其他華語環境出發，都可以拿這張表當行前依據。

!!! warning "查證日與時效"
    審查現況變動很快，VPN 能不能用、哪個服務被封，可能幾個月就翻一次。本表整體查證日為 **2026 年 12 月**，逐地註記末尾括號裡的月份是該地來源最近一次查證的時間。出發前請以 [OONI Explorer](https://explorer.ooni.org/){target="_blank"} 查目的地的最新觀測、以各地官方公告查 SIM 與入境規定，不要把靜態表格當成當下的保證。每地的[逐地註記](#逐地註記)末尾都附了該地的 OONI Explorer 直達連結。想知道每一版改了什麼，看頁尾的[更新紀錄](#更新紀錄)。

## 如何讀這張表

- **審查強度**用 Freedom House 的 [Freedom on the Net](https://freedomhouse.org/report/freedom-net){target="_blank"}（FOTN，年度網路自由評比，滿分 100，分數越高越自由）的分數與分級。2026 年版只評比 38 國，十二地裡只有台灣、印尼、中國大陸與緬甸在內，用 2026 年版分數，其餘八地沿用 2025 年版並在分數後註明年份。香港、澳門不在 FOTN 單獨評分範圍，改用質性描述標註。
- **分數高不代表沒有風險**。香港、澳門主流服務都連得上，表面像自由網，真正的代價在實名登記、通訊紀錄長期留存與法律追究，香港自 2026 年 3 月起還多了國安調查下的裝置解密義務。讀的時候要把「能不能連上」跟「連上之後會不會被究責」分開看。
- **VPN 與 Tor 兩欄**呈現工具的技術可達性與合法性。Tor 是把連線經過多個中繼轉送、隱藏你來源位置的免費匿名工具（詳見 [什麼是 Tor](../tools/what-is-tor.md)），不熟的人可以先看 VPN 欄，把 Tor 欄當進階參考。即使工具能用，發表特定內容仍可能觸法，這部分看逐地註記與最後的研討會提醒。
- 先看下一節的「出發前通用準備」，每個地點都適用，再依目的地落在哪個風險層補上加碼準備。到了當地遇到工具連不上、門號辦不成或被要求解鎖，看後面的[出狀況時的應變](#出狀況時的應變)。

## 東亞與東南亞網路監控對照表

| 地區 | 審查強度（FOTN） | VPN | Tor | SIM 實名 | 入境裝置檢查 |
|---|---|---|---|---|---|
| 台灣（基準） | 78（自由） | 合法 | 可直連 | 護照、第二證件 | 低 |
| 日本 | 78（自由，2025） | 合法 | 可直連 | 語音門號實名，數據 SIM 納管預定 2027/4 施行 | 低 |
| 南韓 | 65（部分自由，2025） | 合法 | 可直連 | 護照實名 | 低 |
| 菲律賓 | 61（部分自由，2025） | 合法 | 可直連 | 護照實名，旅客卡 30 天 | 低 |
| 馬來西亞 | 60（部分自由，2025） | 合法 | 可直連 | 護照正本與臉部比對，旅客卡 3 個月 | 中 |
| 新加坡 | 53（部分自由，2025） | 合法 | 可直連 | 護照實名，30 天效期 | 中（搜查授權強） |
| 印尼 | 46（部分自由） | 合法 | 一般可直連 | 護照實名、IMEI 登錄 | 中 |
| 香港 | 未單獨評分（FiW 41，部分自由） | 合法 | 一般可直連 | 護照實名（2023 起） | **高**（2026/3 起國安調查可要求解鎖，含轉機） |
| 澳門 | 未涵蓋 | 合法 | 一般可直連 | 護照實名、通訊紀錄留存一年 | 中（資料少） |
| 柬埔寨 | 42（部分自由，2025） | 合法 | 一般可直連 | 須出示證件，2026 年加嚴查核 | 低 |
| 泰國 | 39（不自由，2025） | 合法 | 建議備橋接 | 護照、臉部辨識，每業者上限 3 張 | 中高 |
| 越南 | 22（不自由，2025） | 合法（受網安法規範） | 建議備橋接 | 護照實名 | 中（資料少） |
| 中國大陸 | 9（不自由） | 灰色，須強混淆 | 重度封鎖 | 護照、人臉 | 高（2026/9 起新規可要求提供電子數據）|
| 緬甸 | 9（不自由） | 提供服務入罪（2025 網安法） | 重度封鎖 | 護照或 NRC、攔截設備 | 高（入境手機須申報 IMEI） |

香港、澳門未列入 FOTN 單獨評分，香港的 FiW（Freedom in the World）2026 年為 41 分（部分自由）僅供質性對照。FOTN 2026 年版在 2026 年 10 月 22 日發表，涵蓋 2025 年 6 月到 2026 年 5 月。台灣從 79 分降到 78 分，扣分的項目是小紅書封鎖，印尼從 48 分降到 46 分，中國大陸與緬甸維持 9 分，四地的分級都沒有變。這一版暫停評比 34 國，日本、南韓、菲律賓、馬來西亞、新加坡、柬埔寨、泰國、越南都不在 2026 年版的 38 國裡，表上的分數是 2025 年版。SIM 與入境規定為 2026 年 12 月查證，細節以出發前官方公告為準。

自上一版（2026 年 11 月）以來，各地的分級與風險分層都沒有變。行程含中國大陸的人要多留意，陸委會 11 月證實今年已有 3 件台灣科技業人士赴陸後被限制回台，並建議帶乾淨手機。越南的 Tor 除了 VNPT，Viettel 10 月下旬起也有部分量測異常。台灣對小紅書的封鎖在原命令到期前宣布續行，日本數據 SIM 納管的施行日在政令草案裡定為 2027 年 4 月 1 日。澳門的資料留存原本寫成瀏覽紀錄，這一版依法條更正為通訊紀錄。逐條改動列在頁尾的[更新紀錄](#更新紀錄)。

## 出發前的通用準備（每個地點都適用）

這幾項不分地點都建議做，風險越高的目的地越要做滿。出發前逐項勾在[我的準備清單](../utils/checklist.md)，這一節的八項都在裡面。

- **帶最簡化的裝置**。出差用的手機、筆電裡，跟行程無關的資料越少越好。高風險地建議準備一支只裝必要 App 的乾淨機，敏感資料留在雲端或家裡，需要時再透過加密連線取用。要不要另外準備一台機器、能不能在外地買、帶回來會發生什麼，展開在下方的 [乾淨機與 burner 手機的取捨](#乾淨機與-burner-手機的取捨)。
- **出發前裝好並測試規避工具**。VPN、Tor Browser 與橋接都要在家裡先裝好、連一次確認可用。到了審查嚴的地方，App 商店與工具官網本身就連不上，落地才想下載通常來不及。Tor 的橋接設定見 [Tor Snowflake 橋接點](../tools/tor-snowflake.md) 與 [Tor Browser 進階設定](../tools/tor-browser-advanced.md)，自架橋接見 [如何架設 Tor WebTunnel](https://anoni.net/join/setup-tor-webtunnel/){target="_blank"}。
- **準備兩種以上的連線方式**。單一 VPN 協定常被封，多帶一兩款備援。多數目的地用一般 VPN 就夠，只有中國、緬甸這種強封鎖地，標準的 WireGuard、OpenVPN 幾秒內就被封，要改用有混淆（obfuscation，把 VPN 流量偽裝成一般 HTTPS）功能的方案。具備混淆功能的服務，例如 Proton VPN（Stealth 協定）、Mullvad（混淆、Shadowsocks 橋接）、ExpressVPN（自動混淆，Lightway 協定）、NordVPN（NordWhisper）、Surfshark（Camouflage Mode）、Astrill（StealthVPN）。哪些「現在能用」會隨封鎖更新而變，出發前查當地最新回報並先測試一次。怎麼挑一個值得信任的 VPN（稽核、所有權、匿名付款）見 [VPN 的風險與選擇](../tools/vpn-guide.md)。
- **敏感通訊改用端對端加密工具**。Signal 是常見選擇，但部分地區會封鎖，出發前確認目的地能不能連，連不上時改走 Tor 或 VPN。團隊出差可事先約好主要與備用管道。
- **帳號分流**。研討會社交、商務聯絡與個人帳號分開，減少一個被盯上時牽連到其他身分。每一層要準備哪些獨立的 email、瀏覽器 profile 與兩階段驗證，見 [怎麼維持多個網路身分](../basics/multiple-identities.md)。
- **SIM 用漫遊或純數據 eSIM**。三種方式都會留下某種身分紀錄，差別在紀錄落在誰手上、當地政府能不能直接把門號對應到你本人：
    - **落地辦實名卡**：護照（部分地區還加人臉）與本地門號，直接登進當地電信商與政府的資料庫，當地執法即查即得，且常長期留存。
    - **本國門號漫遊**：登記你身分的是家鄉的電信商，當地只看到一個外國漫遊號碼的連線與位置，要對應到本人通常得走跨境調取。
    - **純數據 eSIM（無本地號碼）**：連本地門號這層都省掉，身分留在 eSIM 賣家的帳號與付款紀錄裡。代價是流量常從第三國出去，經手的業者也比較多，賣家多半不會說明。

    對「目的地監控」這個威脅來說，漫遊與 eSIM 把對應留在境外，比較難被當場對應到本人。需要本地號碼收驗證碼時，再評估是否落地辦卡。實名要求正在往 eSIM 延伸，日本已修法把數據 SIM 與 eSIM 納入本人確認義務（主管機關傾向只管能收發簡訊的款式），政令草案把施行日定在 2027 年 4 月 1 日，境外供應商是否納管也尚未明確。各地規則不同而且都在變，出發前查目的地的當下規定，不要預設 eSIM 一定匿名。

    三種方式的流量各自從哪裡出去、當地網路看得到什麼，以及雙卡手機的兩個號碼、旅館 Wi-Fi 與旅行路由器的取捨，見 [出國的門號與網路連線](./travel-connectivity.md)。

- **開啟全碟加密、設好開機密碼**。入境查機風險高的地方，關機狀態加上強密碼，比解鎖狀態安全。要分清楚這道防護擋的是什麼，加密擋的是裝置被拿去離線取出資料，擋不掉「當場要求你解鎖」。香港 2026 年 3 月起，涉國安調查時拒絕交出密碼本身就是刑事罪。中國自 2026 年 9 月 15 日起，查驗身分與來意時可以要求提供電子數據，緬甸則有街頭與檢查哨的臨檢。在這幾個地方，真正有效的是裝置裡本來就沒有敏感內容。
- **留好離線備份與緊急聯絡方式**。遇到斷網或裝置被扣，至少還能聯絡上同事或家人。回報的頻率、失聯多久要啟動求助，出發前就要跟對方談好，做法見[網路中斷時的準備與應對](./shutdown.md#跟人事先約好的事)。

## 依風險分層的加碼準備

先做完上一節的通用準備，再依目的地落在哪一層補上加碼項。這節給的是跨地的準備強度，每地更細的被封服務與查證來源見後面的逐地註記。

<figure markdown="span">
    <img class="diagram-tall" src="https://assets.anoni.net/diagrams/travel-prep-tiers-v4.zh-TW.svg"
        alt="五層由下往上收窄的疊加圖。最下面一層是每個地點都適用的通用準備：簡化裝置、行前把規避工具裝好測好、準備兩種以上連線方式、帳號分流、全碟加密。往上第二層是低風險的台灣、日本與南韓，用平常的工具即可，辦 SIM 記得帶護照。第三層是中風險的菲律賓、馬來西亞、新加坡、印尼與澳門，公共 Wi-Fi 一律走 VPN，對外發表前先看當地內容法規。第四層是高風險的香港、泰國、越南、柬埔寨與中國大陸，混淆型 VPN 與 Tor 橋接要先在家測好，帶乾淨機，敏感工作不在當地網路做。最上面一層是極高風險的緬甸，帶最簡化的乾淨裝置，避免落地辦卡，全程假設受監控。">
    <figcaption>準備是往上加碼，不是換一套做法。香港被放進高風險層的理由跟另外四地不同。它的連線環境接近中風險，門檻在入境檢查站：2026 年 3 月起涉及國安調查時， 拒絕交出裝置密碼本身即構成犯罪，適用所有國籍，包含只在機場轉機通關的旅客。裝置內容成為主要暴露面，準備強度就要拉到乾淨機這一層。分層與逐地細節都會變。出發前查一次目的地當下的規定，頁面後半的逐地註記列了各地的查證來源。</figcaption>
</figure>

四層的關係是疊加。上一節的通用準備是底座，每一層在它之上再補幾項，越往上做得越多。香港放在高風險層的理由跟另外四地不同，它的門檻在入境檢查站而不是連線環境，詳情見下面那一段。

### 低風險：台灣（基準）、日本、南韓

接近家用環境，用平常的工具即可。主要記得辦 SIM 要帶護照，日本把數據 SIM 納入實名的修法已完成，政令草案定在 2027 年 4 月 1 日施行。南韓有內容過濾與較強的通訊攔截法制，2026 年起又把封鎖推進到 CDN 層，過度封鎖波及正常網站的機會變高，處理敏感資料或遇到連不上的網站時自備 VPN。同年 7 月上路的虛假操作資訊修法與圖片事前過濾義務，把規範從能不能連上延伸到發了什麼、上傳了什麼，要在當地平台發文的人先看逐地註記。

### 中風險：菲律賓、馬來西亞、新加坡、印尼、澳門

主流服務大致可用，VPN 可連，Tor 多半也能直連，但各有針對性封鎖與較強的法律工具。這裡真正要顧的是你發表了什麼、以及實名登記留下的紀錄，連線本身通常不成問題。落地辦卡帶齊證件，公共與會場 Wi-Fi 一律走 VPN，對外發表前先了解當地的誹謗與內容法規。

### 高風險：香港、泰國、越南、柬埔寨、中國大陸

系統性封鎖規模大，法律對線上言論的追訴力道強。出發前務必裝好混淆型 VPN 與 Tor 橋接並測試，帶乾淨機，敏感工作不要在當地網路上做。中國要假設所有連線都受監看、境外服務都連不到，2026 年 9 月起入境時還可能被要求提供電子數據。泰國、越南建議預設 Tor 橋接，因為近年封鎖規模大增、直連可能受阻。連線層的混淆準備對應的是泰國、越南、柬埔寨與中國大陸，香港的準備重點在裝置本身，見下一段。

香港的連線環境接近中風險，Google、社群與通訊服務照常可達，VPN 合法、Tor 一般也可直連，真正的門檻在入境檢查站。2026 年 3 月起，涉及國安調查時可要求交出裝置密碼或解密方法，適用所有國籍，包含只在香港機場轉機並通關的旅客，拒絕本身即構成犯罪。這個風險型態與其他四地不同，也是香港被放進這一層的原因。裝置內容成為主要暴露面之後，準備強度就要拉到乾淨機這一層，帶最少的東西過關比事後解釋有用。

### 極高風險：緬甸

數位環境是亞洲最危險的之一。2025 年網路安全法把未經授權的 VPN 服務入罪化，街頭與檢查哨會臨檢手機、搜查 VPN App 與社群貼文，衝突區隨時可能全面斷網。2026 年 7 月起入境要在海關申報手機的 IMEI，每人最多帶兩支。攜帶最簡化的乾淨裝置、避免落地辦卡綁定身分、全程假設受監控。涉及敏感主題者面臨人身與資料雙重風險，行前應做完整的威脅評估，必要時諮詢有當地經驗的組織。

## 乾淨機與 burner 手機的取捨

通用準備裡的「帶最簡化的裝置」這一條，展開來就是要不要另外準備一台機器。以下處理有沒有必要、能不能在外地買、帶回來之後會發生什麼。

### 先把「裝置」與「門號」分開

burner 這個俗稱把兩件事混在一起，風險來源並不相同：

- **裝置**：手機本體有 IMEI（每台機器的硬體識別碼），換 SIM 不換機，電信商仍然看得到是同一台機器
- **門號**：SIM 卡的實名登記把號碼綁到你本人

分開之後，多數出差情境的答案是一台可重複使用的乾淨機，搭配依地點取得的門號。整套用完就丟的做法成本高，實際需要的人不多。

### 誰需要

| 情境 | 建議 |
|---|---|
| 一般商務出差、研討會參加者 | 多數不需要另外準備。把主力手機的資料清乾淨、關掉自動同步就夠 |
| 前往中國大陸、緬甸，或工作涉及當地敏感議題 | 準備乾淨機，主力手機留在家 |
| 記者、NGO 工作者到高風險地採訪 | 乾淨機，並且評估要不要在當地留下任何門號紀錄 |
| 已被告知特定風險的個人 | 見 [社運行動者的數位準備](./activist.md) 的一次性手機一節，那裡有動員場景的完整判斷與事前準備步驟 |

乾淨機的基本設定跟動員場景一樣，二手機重灌、不登入本名帳號、只裝這趟會用到的 app。

### 在境外買不見得比較匿名

「在外地買一張沒人知道是我的卡」在東亞與東南亞幾乎做不到。上面對照表的「SIM 實名」欄就是答案，十四地都有 SIM 實名的規定，柬埔寨過去執行鬆散，2026 年也開始加嚴查核。日本的純數據 SIM 目前也還沒有本人確認義務，但納管的法律已經公布，政令草案定在 2027 年 4 月 1 日施行，空隙有期限。

- 落地辦實名卡等於把護照送進當地電信商與政府的資料庫
- 中國大陸與泰國另外要求人臉，泰國自 2025 年 8 月起導入臉部活體偵測
- 旅客卡多半有效期短，新加坡 30 天、泰國 60 天、馬來西亞 3 個月

降低當地政府當場把門號對應到你的風險，做法在上面的通用準備已經給過（漫遊或純數據 eSIM，把對應留在境外）。境外購買本身不提供匿名。

### 帶回台灣會發生什麼

以下以帶回台灣為準。香港、澳門讀者的法規環境不同，回程是中國大陸時幾條結論會反過來，見本節最後的提醒。簡體中文版的同一節以帶回中國境內為準。

- **境外門號在台灣漫遊**：你的位置持續回報給境外電信商，台灣的單位要對應到你通常得走跨境調取。代價是一個外國漫遊號碼長期在你住處附近活動，長期下來的規律本身就是特徵
- **預付卡效期**：旅客卡多為 30 到 60 天，帶回來很快就失效，之後要靠原發卡地加值或換卡
- **換插台灣 SIM**：機器就跟你在台灣的實名身分綁在一起，乾淨機的意義同時消失
- **IMEI 會把兩個門號串起來**：同一台機器先用境外卡、回台灣再用本地卡，電信商側看到的是同一個 IMEI 底下換過兩個號碼
- **海關**：攜帶多支手機入境台灣不違法，實務上也很少被詢問。工作機與私人機的區分有實際用途，比刻意藏起來合理

!!! warning "回程是中國大陸時，上面幾條要反過來看"

    外國漫遊號碼在中國大陸反而顯眼，一樣落在監控範圍內，跨境調取的門檻不構成保護。入境時裝置本身可能被查，2024 年 7 月起新規授權國安人員檢查個人電子裝置，2026 年 9 月 15 日起再加上出入境新規的電子數據提供義務，入境查機風險屬於上方對照表的最高一級（與香港、緬甸同級）。落地換插當地 SIM 要實名加人臉，同一台機器先後用過境外卡與當地卡，IMEI 一樣把兩個號碼串在一起。旅客卡效期短這一條則不變。完整脈絡見 [在中國大陸的公開平台傳播資訊](./mainland-speech.md) 與下方逐地註記的中國大陸段。

### 比較實際的做法

- 裝置留著重複使用，每趟出發前重設，回來後不要拿它處理日常事務
- 不要在同一台機器上混用境外與本地門號
- 回到常住地真的需要另一個門號時，在當地取得。實名這一層多數法域都避不掉，台灣的預付卡登記要求見下方逐地註記的台灣段
- 裝置確實涉入高風險、需要徹底退役時，再評估物理銷毀，做法見 [社運行動者的數位準備](./activist.md)

### burner 幫不上忙的地方

換機器不會換掉行為。以下情況再乾淨的裝置都無效：

- 在乾淨機上登入日常的 email、社群或雲端帳號
- 聯絡同一批人、維持同樣的作息、出現在同樣的位置
- 兩台機器同時開機帶在身上，基地台訊號會把它們配對起來

裝置只是其中一層，帳號層要怎麼分見 [怎麼維持多個網路身分](../basics/multiple-identities.md)。

## 逐地註記

每地列出主要被封服務、SIM 與入境重點，以及該段時間的查證來源。

### 中國大陸

防火長城（Great Firewall）長期完整封鎖 Google、YouTube、Facebook、Instagram、WhatsApp、Signal、Telegram、X 與全語系 Wikipedia，外媒多數被封。手法含 DNS 污染、SNI 過濾與深度封包檢測（DPI，逐筆分析連線判斷是否放行的技術）。個人翻牆屬違法灰色地帶，2025 年底國安部公開警告會究責。VPN 要選有強混淆的方案、入境前裝好至少兩款。Tor 直連在中國無法使用，obfs4 橋接長期被封。Tor Project 對中國目前建議優先用 WebTunnel，Snowflake、meek 作為備選，但可用性會隨封鎖更新大幅波動，出發前務必先測試，並多備幾種橋接。SIM 自 2019 年底起強制實名加人臉，外籍旅客同樣適用。2024 年 7 月起《國家安全機關行政執法程序規定》授權國安人員查驗手機、電腦等電子設備，官方說法是查驗的前提、對象與流程都要明確、不查一般人。實際被翻查的公開案例集中在手機，深圳福田口岸與上海機場都有旅客回報，筆電當場被查驗則沒有查到對應案例。海基會的行前建議是先檢查手機與個人電腦裡的內容，或改用新的裝備與門號。

2026 年 7 月 31 日公布、9 月 15 日施行的《國務院關於出境入境管理的規定》把查驗授權寫得更明確。全文 19 條，第三條寫明移民管理機構與簽證機關核實出境入境人員的身分與申請事由時，可以詢問相關情況並要求出示、提供有關文件、資料、電子數據等信息。第四條前兩款把不準出境的期間定為 6 個月至 3 年，第三款針對違反出口管制、技術進出口管理而可能危害產業安全與技術安全的情形，只寫不準出境、沒有期間上限。第六條在可能影響國家安全、刑事案件偵查等情形下可以不告知當事人。逐一檢查所有旅客的裝置並沒有寫進條文，截至 2026 年 12 月初，還查不到施行後因這條被要求提供電子數據的公開個案。實際影響在於官方要調取手機或雲端內容時有了明文依據，而構成要件寬、裁量權在執法一方。條文只寫「中國公民」與「外國人」，沒有提到台灣居民或台胞證，陸委會的風險評估建立在中國慣常把台胞證持有人視為中國公民的立場上。

陸委會的提醒分幾次發布。主委邱垂正 2026 年 8 月 5 日請國人赴陸前審慎評估風險，副主委梁文傑 8 月 6 日點名科技業與半導體業相關人士，理由是可能在不知情中誤觸出口管制與技術進出口的規定，對應的正是第四條第三款。8 月 17 日邱垂正把台商與台企幹部一併列入，副主委沈有忠另外提到相關產業鏈、公務員與宗教人士。行前清理裝置裡的敏感內容是海基會《大陸旅行安全手冊》長期就有的一般建議，不是這波新規才新增。

被點名的科技業已經出現實際案例，邱垂正 11 月 12 日在立法院證實，今年 2 月以來有 3 件台灣高科技人才赴陸後被限制回台，建議高科技人員帶乾淨手機，或改用視訊溝通。海基會秘書長羅文嘉 11 月 13 日補充，這幾件大約發生在 8、9 月，其中一人只是代同事去短期出差，當事人沒有參與政治活動。羅文嘉認定這些案件跟新規有關，公開的說明裡沒有提到當事人被要求提供電子數據，所以還不能算是第三條的案例。

在境內平台發表內容的風險與既有實踐，見 [在中國大陸的公開平台傳播資訊](./mainland-speech.md)。

最新觀測：[OONI Explorer 中國大陸](https://explorer.ooni.org/zh-Hant/country/CN){target="_blank"}。

??? note "查證來源（2026-12），10 筆"

    - [FOTN 2026 China](https://freedomhouse.org/country/china/freedom-net/2026){target="_blank"}
    - [Tor 對中國的連線指引](https://support.torproject.org/tor-browser/circumvention/connecting-from-censored-regions/){target="_blank"}
    - [《國務院關於出境入境管理的規定》全文](https://www.gov.cn/zhengce/content/202607/content_7077172.htm){target="_blank"} - 中國政府網
    - [陸委會提醒赴陸應審慎評估風險](https://www.seftb.org/cp-1021-2753-732f6-1.html){target="_blank"} - 海基會兩岸經貿網
    - [陸委會點名科技業與半導體業風險較高](https://www.cna.com.tw/news/acn/202608060280.aspx){target="_blank"} - 中央社
    - [陸委會再提相關產業鏈、公務員與宗教人士](https://www.ettoday.net/news/20260817/3220711.htm){target="_blank"} - ETtoday
    - [陸委會證實今年 3 件高科技人才赴陸遭限制回台](https://news.ltn.com.tw/news/politics/breakingnews/5638161){target="_blank"} - 自由時報
    - [海基會說明案件時間點與當事人樣態](https://udn.com/news/story/7331/9877426){target="_blank"} - 聯合報
    - [深圳福田口岸與上海機場旅客手機被翻查的回報](https://news.tvbs.com.tw/world/2479452){target="_blank"} - TVBS
    - [入境中國大陸你的手機很可能會被查](https://www.sef.org.tw/article-1-204-16295){target="_blank"} - 海基會交流雜誌

### 香港

不適用防火長城，Google、社群與通訊服務一般正常可達。但《國安法》下出現選擇性封鎖，2021 年起有 ISP 依法封鎖 HKChronicles 等網站，2024 年通過的《維護國家安全條例》（基本法 23 條立法）擴大調查與下架權限。SIM 自 2023 年 2 月起全面實名，旅客可用護照登記。2024 年已有外國企業赴港改用拋棄式（burner）手機的報導。

2026 年 3 月 23 日刊憲並即日生效的《國安法》第 43 條實施細則修訂，把裝置內容變成赴港的主要暴露面。修訂要求受國安調查的人交出電子裝置密碼或解密方法，範圍還及於被指定為知悉密碼的其他人，法律分析指出這可能涵蓋同住家人與配偶。個人拒絕最高可判監禁一年並罰款 10 萬港元，明知而提供虛假或誤導資料最高三年與 50 萬港元。美國國務院說明這項修訂適用於所有人，包含只在香港國際機場轉機並通關的旅客，美國駐港澳總領事館於 3 月 26 日發出安全警示。

這條的前提是國安調查，適用時機不等同入境時的無差別搜查，一般商務旅客日常過關被要求解鎖的機率不高。真正棘手的地方在國安條文的認定範圍寬、裁量權在當局，而且一旦被要求，拒絕本身就構成犯罪，少了「不配合、頂多被拒絕入境」這個相對輕的選項。另有說法稱同年 3 月底還生效一套不以國安嫌疑為前提的邊境解鎖權，這個說法只見於旅遊資訊網站，各家對生效日與罰則的描述互相矛盾，官方公報與第一線媒體都查不到對應文本，本文不予採信，讀者在別處看到時也建議回頭查官方公告。

實務上要把準備從「連線加密」移到「裝置內容最小化」，敏感資料留在境外、用乾淨機過關，比到了櫃檯再考慮要不要配合有用。主流服務連得上不等於安全，敏感討論用端對端加密工具，並避免留存在本地裝置。

最新觀測：[OONI Explorer 香港](https://explorer.ooni.org/zh-Hant/country/HK){target="_blank"}。

??? note "查證來源（2026-12），6 筆"

    - [Internet censorship in Hong Kong](https://hongkongfp.com/2024/10/12/internet-censorship-in-hong-kong/){target="_blank"} - HKFP
    - [2026 年第 43 條實施細則修訂刊憲](https://www.info.gov.hk/gia/general/202603/23/P2026032300310.htm){target="_blank"} - 香港政府新聞公報
    - [香港引入國安嫌疑人交出密碼的罪行](https://hongkongfp.com/2026/03/23/hong-kong-introduces-offence-requiring-national-security-suspects-to-hand-over-passwords/){target="_blank"} - HKFP
    - [修訂擴大警方權力的法律分析](https://eusee.hivos.org/alert/hong-kong-amends-national-security-law-implementation-rules-to-expand-police-powers/){target="_blank"} - Hivos EU SEE
    - [Security Alert：拒絕交出行動裝置密碼在香港已入罪](https://hk.usconsulate.gov/security-alert-2026032601/){target="_blank"} - 美國駐港澳總領事館
    - [FiW 2026 Hong Kong](https://freedomhouse.org/country/hong-kong/freedom-world/2026){target="_blank"}

### 澳門

無防火長城，Google、Facebook、YouTube、X、WhatsApp、Telegram、LINE 通常正常運作。代價在實名與紀錄留存，《網絡安全法》（第 13/2019 號法律）要求電信實名，SIM 自 2019 年底起須登記，旅客以護照辦理。2022 年的《通訊截取及保障法律制度》再要求電信營運者與網路通訊服務提供者，把在澳門產生的通訊紀錄保存至少一年，範圍包括電話號碼、通訊時間與時長、IP 位址、服務類型與位置資訊，另有 2020 年修正的打擊電腦犯罪法要求 ISP 留存把連線追溯到用戶的對應紀錄。留存的是誰在什麼時候、從哪裡連線，不包括通訊內容，但足以把你在澳門的上網時段與位置對應到實名門號。SIM 用漫遊或純數據 eSIM 可以讓這些紀錄不直接掛在你的護照上，敏感連線再走 VPN。澳門的 Tor 可達性與入境查機公開資料較少，屬證據不足，敏感任務仍採乾淨裝置原則。香港 2026 年 3 月的裝置解密義務只適用於香港，澳門目前未見同類公開規定，但港澳常排在同一趟行程，只要途中經過香港，整趟就按香港的標準準備。

最新觀測：[OONI Explorer 澳門](https://explorer.ooni.org/zh-Hant/country/MO){target="_blank"}。

??? note "查證來源（2026-12），4 筆"

    - [FOTN 2025 報告](https://freedomhouse.org/report/freedom-net/2025/uncertain-future-global-internet){target="_blank"}（未含澳門，說明覆蓋範圍）
    - [《網絡安全法》的電信實名登記](https://www.gov.mo/en/news/123913/){target="_blank"} - 澳門特別行政區政府入口網站
    - [《通訊截取及保障法律制度》第 9 條的通訊紀錄留存](https://cms.um.edu.mo/wp-content/uploads/2024/12/2024_112_澳門刑事電子數據的留存、通訊截取與在線搜索制度研究──基於對歐盟法和德國法的考察_李哲_羅伯特‧埃塞爾（Robert-Esser）_歐陽楚欣.pdf){target="_blank"} - 澳門大學法學院學者的論文（照錄條文）
    - [打擊電腦犯罪法修正與 ISP 的連線對應紀錄](https://www.ibanet.org/article/66791638-131e-4bac-8077-4301eb0d6fcf){target="_blank"} - International Bar Association

### 日本

無系統性封鎖，一般旅客連線完全開放。唯一的灰色地帶是盜版網站的著作權執法走法院途徑，不影響日常上網。VPN 完全合法，Tor 直連可用，日本本身就是 Tor 中繼與出口節點的重要所在地。SIM 實名規定正在分兩階段收緊，兩者容易被混為一談。2026 年 4 月起生效的省令，強化的是既有規範對象（語音門號與可收簡訊的 SIM、eSIM）的驗證方式，廢止上傳證件照片，改以讀取 IC 晶片核對身分。把數據 SIM 與 eSIM 一併納入本人確認義務的則是另一部法律修正案，2026 年 5 月 29 日公布，施行日由政令另訂。總務省 2026 年 11 月 20 日起就配套的政令草案徵求意見（到 12 月 21 日），草案把修正法的施行日定在 2027 年 4 月 1 日，政令本身截至 12 月初還沒公布，總務省省令的範圍也還沒定案。總務省工作小組 2026 年 7 月以後的整理，傾向只納入能收發簡訊的數據 SIM，沒有簡訊功能的排除，短期滯留的外國人可以只憑護照完成本人確認，範圍要等省令定案。修法動機是詐騙集團以盜用的帳號密碼大量取得數據 SIM。境外 eSIM 供應商是否納入規範，法律事務所的解說指出法案文件並未寫明，留待後續省令釐清，出發前不要把「境外買的 eSIM 一定不受規範」當成確定前提。語音門號一向要驗證身分、短期旅客多半辦不到，本國門號保留收銀行驗證碼。

最新觀測：[OONI Explorer 日本](https://explorer.ooni.org/zh-Hant/country/JP){target="_blank"}。

??? note "查證來源（2026-12），5 筆"

    - [FOTN 2025 Japan](https://freedomhouse.org/country/japan/freedom-net/2025){target="_blank"}
    - [本人確認義務擴大至數據 SIM 的修法解說](https://www.morihamada.com/ja/insights/newsletters/138336){target="_blank"} - 森・濱田松本法律事務所
    - [配套政令草案（附則載明 2027 年 4 月 1 日施行）](https://www.soumu.go.jp/main_content/001102149.pdf){target="_blank"} - 總務省
    - [政令草案的意見募集到 12 月 21 日](https://k-tai.watch.impress.co.jp/docs/news/2158692.html){target="_blank"} - ケータイ Watch
    - [數據 SIM 納管範圍與短期滯留外國人的護照確認](https://www.soumu.go.jp/main_content/001085220.pdf){target="_blank"} - 總務省工作小組

### 南韓

主流外站不封鎖，旅客一般瀏覽不受影響。但有系統性的內容過濾，審議機關（原 KCSC，2025 年 10 月改組為방송미디어통신심의위원회）對色情、賭博、北韓宣傳等類別封鎖，官方統計的年度通訊審議案件從 2008 年的 2 萬 9 千餘件增至 2024 年的 35 萬 6 千餘件，其中實際下架或封鎖的數量另計。技術上採 SNI 過濾（監看 HTTPS 連線中未加密的網域名稱欄位來比對黑名單），等於 ISP 拿得到你造訪的網域清單。VPN 合法，常被用來繞過過濾。Tor 直連一般可用。SIM 須出示護照實名，觀光 eSIM 較寬鬆但仍綁護照。南韓通訊攔截法制偏強，《通訊秘密保護法》授權即時攔截，處理敏感資料者宜納入威脅模型。

依 2025 年 5 月施行的非法資訊接取阻斷技術義務化規定，主管機關於 2025 年 9 月行文要求 Cloudflare 配合封鎖指定網域，2026 年 5 月 1 日起經 Cloudflare 代管的目標網站對韓國連線直接回 HTTP `451`，封鎖層級從 ISP 端推進到全球 CDN 業者端。同年 5 月 11 日再上路著作權侵害網站的緊急阻斷制度，由文化體育觀光部長先命令 ISP 封鎖、著作權保護審議委員會五日內事後審議，首日就對 34 個網站發出命令。CDN 端執行的封鎖改 DNS 規避不了，有報導指出過去在 ISP 端有效的規避工具也一併失效，這點目前缺少公開的實測驗證。對商務旅客而言真正的風險是誤封，已有二次元同人站、菸品經銷這類與色情賭博無關的合法網站被一併封鎖的使用者回報，行程仰賴特定服務時先備好 VPN。

2026 年 7 月另有兩件事上路，兩者的適用門檻不同，容易被混為一談。7 月 1 日起電信事業法施行令把不法拍攝物流通防止的技術措施對象從影片擴大到圖片。負有事前措置義務的業者（前一年度加值電信服務營收 10 億韓元以上，或前一年底起算前三個月的單日平均使用者數 10 萬人以上）要在上傳時比對政府的違法影像資料庫，輔導期到 2026 年底。官方與業界的說法是比對對象限於已確認違法的內容、不構成審查，Open Net Korea 的立場相反，認為由行政機關主導、即時監看私人通訊的比對系統本質上就是憲法禁止的事前審查，擴大到靜止圖片會讓誤判變多也在他們的反對理由裡。7 月 7 日起資訊通信網法修正案生效，門檻是單日平均使用者數 100 萬人以上的資訊中介服務，收到標記後須移除或阻斷「虛假操作資訊」、停權帳號並每半年至少公布一次透明度報告，法院最高可判被害金額五倍的損害賠償，經法院確定為虛假操作資訊的內容再流通兩次以上，最高可處 10 億韓元罰鍰，國會請願要求廢止的連署超過 14 萬人。針對這部修正案的兩件憲法訴願在 7 月被憲法裁判所以侵害尚未具體發生為由駁回，條文是否合憲還沒有實體判斷。對外國訪客的意義在於，在南韓平台發文與上傳圖片都進了規範範圍，敏感題材改用境外平台或端對端加密工具。

最新觀測：[OONI Explorer 南韓](https://explorer.ooni.org/zh-Hant/country/KR){target="_blank"}。

??? note "查證來源（2026-12），12 筆"

    - [FOTN 2025 South Korea](https://freedomhouse.org/country/south-korea/freedom-net/2025){target="_blank"}
    - [South Korea SNI filtering](https://www.bleepingcomputer.com/news/security/south-korea-is-censoring-the-internet-by-snooping-on-sni-traffic/){target="_blank"} - BleepingComputer
    - [行政審查統計與制度批評](https://www.opennetkorea.org/en/wp/5153){target="_blank"} - Open Net Korea
    - [主管機關要求 Cloudflare 封鎖的原始通知](https://lumendatabase.org/notices/73101162){target="_blank"} - Lumen Database
    - [文化體育觀光部依新法對 34 站發出緊急阻斷命令](https://www.koreatimes.co.kr/entertainment/20260511/culture-minister-blocks-access-to-illegal-sites-under-new-anti-piracy-law){target="_blank"} - Korea Times
    - [圖片事前過濾義務與反對意見](https://www.opennetkorea.org/en/wp/7683){target="_blank"} - Open Net Korea
    - [7 月 7 日生效的虛假操作資訊修法](https://www.koreajoongangdaily.com/korea/free-speech-fears-grow-ahead-of-koreas-new-online-content-law/12754694){target="_blank"} - Korea JoongAng Daily
    - [事前措置義務業者的門檻（施行令第 30 條之 6）](https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%A0%84%EA%B8%B0%ED%86%B5%EC%8B%A0%EC%82%AC%EC%97%85%EB%B2%95%EC%8B%9C%ED%96%89%EB%A0%B9){target="_blank"} - 國家法令情報中心
    - [7 月 7 日修正案的 100 萬人門檻與義務內容](https://www.bkl.co.kr/law/insight/newsletter/6642){target="_blank"} - Bae, Kim & Lee
    - [虛假操作資訊再流通的 10 億韓元罰鍰](https://www.lawtimes.co.kr/news/articleView.html?idxno=215607){target="_blank"} - 法律新聞
    - [憲法裁判所駁回兩件憲法訴願](https://www.newsis.com/view/NISX20260722_0003718348){target="_blank"} - 紐西斯
    - [Cloudflare 自 5 月 1 日起對韓國封鎖](https://www.mimint.co.kr/bbs/view/news/S1N12/5374412){target="_blank"} - 國際新聞

### 台灣（基準）

亞洲最開放的網路環境之一，FOTN 2026 為 78 分，在 2026 年版評比的亞太地區裡分數最高，主流的國際服務都不封鎖，作為本表的最低風險對照。例外是中國的社群 App 小紅書，內政部 2025 年 12 月 4 日依《詐欺犯罪危害防制條例》第 42 條發出停止解析與限制接取命令，暫定一年，FOTN 2026 從前一年的 79 分扣掉的 1 分就是這項封鎖。原命令在 2026 年 12 月 3 日到期，到期前已宣布續行，理由是小紅書仍未回應內政部發函、也沒有在台設置法律代表。續行多久，各方說法不同，11 月中的報導寫內政部研擬再停一年，TaiwanPlus 12 月 1 日的報導則寫不設期限，內政部的正式公告還沒查到。刑事局的統計是封鎖前後各 11 個月比較，涉及小紅書的詐騙受理件數減少 77.2%、財損減少 71.5%。Freedom House 點出的疑慮在制度層面：TWNIC 透明度報告顯示 2025 上半年逾 5 萬個網域被列入 RPZ 屏蔽，多數透過緊急請求（RPZ 1.5）、未經事前司法審查，屬治理透明度問題，非旅客日常會遇到的廣泛封鎖。TWNIC 已上線到 2026 上半年的報告，半年內 38,417 件請求，八成以上依詐欺防制的規定提出，要引用數字時以該站當期公布為準。VPN 合法、Tor 直連可用。SIM 預付卡須出示護照（含入境章），通常還要第二證件，機場購買多半只需護照。

最新觀測：[OONI Explorer 台灣](https://explorer.ooni.org/zh-Hant/country/TW){target="_blank"}。

??? note "查證來源（2026-12），6 筆"

    - [FOTN 2026 Taiwan](https://freedomhouse.org/country/taiwan/freedom-net/2026){target="_blank"}
    - [TWNIC RPZ 透明度報告](https://rpz.twnic.tw/){target="_blank"}
    - [內政部對小紅書發出停止解析與限制接取命令](https://www.bnext.com.tw/article/85407/interior-ministry-cracks-down-on-xiaohongshu-involved-in-1706-fraud-cases-in-a-year){target="_blank"} - 數位時代
    - [內政部研擬 12 月 3 日起再停止解析一年與刑事局統計](https://news.ltn.com.tw/news/society/breakingnews/5640352){target="_blank"} - 自由時報
    - [內政部延長小紅書封鎖、不設期限](https://www.taiwanplus.com/news/taiwan-news/taiwan-china-relations/261201006/chinese-social-media-app-xiaohongshu-blocked-indefinitely-amid-fraud-concerns){target="_blank"} - TaiwanPlus
    - [TWNIC 2026 上半年透明度報告](https://rpz.twnic.tw/pdf/RPZTransparencyReport2026H1_en.pdf){target="_blank"}

### 菲律賓

東南亞中相對開放的一個，無系統性封鎖。最受關注的事件是 NTC 在 2022 年依《反恐法》要求封鎖含獨立媒體 Bulatlat、Pinoy Weekly 在內的 27 個網站，該封鎖令已於 2025 年 11 月經法院判違憲撤銷。一度傳出要封 Telegram，2026 年 2 月政府與平台達成內容防制協議後不予封鎖。2026 年 9 月南部接連發生校園槍擊之後，網路犯罪調查協調中心（CICC）9 月 21 日去函要求 Reddit 與 Discord 在 24 小時內指定當地代表，9 月 22 日下達指令，NTC 9 月 23 日發出備忘錄要求業者封鎖 Discord 15 天，Globe、DITO 等業者的使用者連 Discord 只看到封鎖頁面。Discord 承諾加強兒少保護之後，封鎖在 9 月 24 日解除，Reddit 沒被封鎖。10 月 1 日有科技從業者向最高法院聲請撤銷這兩份指令，截至 12 月初還沒有法院裁定的報導，Discord 在 10 月表示願意委任菲律賓的律師事務所擔任當地代表。參議院 9 月 30 日批准的兒少保護法案 Batang Ligtas Act 要求平台指定可以接收下架與封鎖命令的當地法律代表，截至 11 月下旬還待總統簽署。封鎖由行政指令直接執行、一天內就生效，團隊在菲律賓仰賴單一平台聯絡時，要先約好備用管道（做法見[出狀況時的應變](#出狀況時的應變)）。VPN 與 Tor 可正常使用。SIM 依 2022 年《SIM Registration Act》（RA 11934）強制實名，旅客以護照、當地地址與回程機票登記，卡片 30 天有效。主要法律風險是網路誹謗（cyberlibel），公開發表留意用詞。

最新觀測：[OONI Explorer 菲律賓](https://explorer.ooni.org/zh-Hant/country/PH){target="_blank"}。

??? note "查證來源（2026-12），9 筆"

    - [FOTN 2025 Philippines](https://freedomhouse.org/country/philippines/freedom-net/2025){target="_blank"}
    - [Court voids NTC blocking order](https://www.bulatlat.com/2025/11/25/bulatlat-wins-censorship-case-court-voids-memo-blocking-27-websites/){target="_blank"} - Bulatlat
    - [Discord 被封、Reddit 維持可用](https://www.manilatimes.net/2026/09/24/news/discord-banned-in-ph-reddit-allowed-to-continue/2431946){target="_blank"} - The Manila Times
    - [Discord 封鎖解除](https://www.philstar.com/headlines/2026/09/24/2558634/cybersecurity-body-lifts-ban-discord){target="_blank"} - Philstar
    - [向最高法院聲請撤銷封鎖指令](https://newsbytes.ph/2026/10/02/sc-asked-to-curb-dict-cicc-ntc-powers-to-block-online-platforms/){target="_blank"} - Newsbytes.PH
    - [Discord 願意委任當地律師事務所](https://newsbytes.ph/?p=112567){target="_blank"} - Newsbytes.PH
    - [Batang Ligtas Act 要求平台指定當地法律代表](https://technology.inquirer.net/149574/batang-ligtas-act-tightens-rules-for-online-platforms){target="_blank"} - Inquirer Technology
    - [Batang Ligtas Act 尚待總統簽署](https://www.manilatimes.net/2026/11/22/opinion/columns/new-laws-to-protect-children-from-online-sexual-abuse/2475504){target="_blank"} - The Manila Times
    - [SIM Registration Act 的旅客登記文件](https://lawphil.net/statutes/repacts/ra2022/ra_11934_2022.html){target="_blank"} - Lawphil

### 馬來西亞

有封鎖，但以線上賭博、色情、侵權為大宗，2018 至 2024 年累計封逾 24,000 個網站。政治動機封鎖過 Sarawak Report、Medium，兩者已於 2025 年 3 月前解封。2024 年底兩項新法擴權：《通訊與多媒體法》修正案，以及《線上安全法》（Online Safety Act 2025，2024 年 12 月國會通過），賦予 MCMC 更廣的內容移除與監控權。《線上安全法》已於 2026 年 1 月 1 日生效，在馬用戶數達 800 萬以上的社群與通訊平台自動視為持牌，須配合內容處置要求，兒少保護守則自 2026 年 6 月 1 日生效，這些平台不得讓未滿 16 歲的人開帳號，須以政府核發的證件驗證年齡。截至 12 月初仍在過渡期，副通訊部長 11 月 11 日在國會表示，預期平台在 2027 年 1 月初實施年齡驗證。法規對象是平台業者，一般使用者不在直接規範範圍，實際影響落在內容被移除的速度變快。2025 年對 Telegram 取得針對特定公開頻道的法院禁制令。WhatsApp、Telegram、Signal 一般可用，VPN 與 Tor 可用。SIM 自 2018 年起強制實名，旅客須出示護照正本（不接受影本）加在馬住宿地址。2026 年 2 月 26 日登錄的預付卡登記強制標準再規定，非公民要以護照做臉部比對、每家業者最多 2 張，旅客卡最長 3 個月後自動終止。2025 年底起本地新卡登記須綁 MyDigital ID（限馬國公民，外國旅客不適用，仍以護照登記）。真正的紅線是涉及王室、煽動、宗教與種族的內容。

最新觀測：[OONI Explorer 馬來西亞](https://explorer.ooni.org/zh-Hant/country/MY){target="_blank"}。

??? note "查證來源（2026-12），6 筆"

    - [FOTN 2025 Malaysia](https://freedomhouse.org/country/malaysia/freedom-net/2025){target="_blank"}
    - [MCMC SIM 登記 FAQ](https://www.mcmc.gov.my/en/faqs/prepaid-registration/what-type-of-documents-can-be-used-for-the-registr){target="_blank"}
    - [預付卡登記強制標準的非公民規定](https://www.thestar.com.my/news/nation/2026/02/26/mcmc-introduces-mandatory-standard-to-tighten-prepaid-sim-card-registration){target="_blank"} - The Star
    - [外國人以護照做臉部比對、旅客卡 3 個月](https://www.lowyat.net/2026/384391/mcmc-enforces-prepaid-sim-registration-rules/){target="_blank"} - Lowyat.NET
    - [未滿 16 歲的社群帳號限制與年齡驗證](https://www.lowyat.net/2026/394545/malaysia-under-16-social-media-restriction/){target="_blank"} - Lowyat.NET
    - [過渡期與 2027 年 1 月初的年齡驗證](https://theedgemalaysia.com/node/825343){target="_blank"} - The Edge Malaysia

### 新加坡

封鎖範圍窄但法律工具強。2024 年 10 月封鎖 10 個被指可用於對新加坡發動敵意資訊行動的網站，2026 年 4 月再以同樣理由封鎖 6 個。新聞網站受 IMDA 牌照與 POFMA（防止網路假訊息與操縱法）約束，政府可對被認定不實的陳述發更正指令，對方不配合時可以升級成封鎖，2025 年 11 月馬來西亞新聞網站 MalaysiaNow 就因為不遵守更正指令，被下令封鎖在新加坡的存取。VPN 與 Tor 合法可用，主流服務日常可達。SIM 須以護照登記，以護照登記的非居民卡自 2024 年 7 月 15 日起效期僅 30 天。2024 年《刑事訴訟修正法》擴大無搜查令的搜查權，偵辦可逮捕罪行時，警方有理由相信文件或物品在涉嫌者持有或控制中即可搜查，另可在逮捕現場搜身取走危險物品。實務上一般旅客少見隨機解鎖，但法律門檻低。

2026 年 6 月 29 日起，依《線上安全（救濟與問責）法》成立的線上安全委員會（Online Safety Commission）開始受理案件，首階段受理的五類線上傷害是網路騷擾、網路跟蹤、起底、未經同意散布私密影像，以及兒少影像性剝削。開始受理的前兩個月收到 500 件以上通報，已對一個論壇發出停止存取指令。委員會可對發文者、群組或頁面管理者與平台發出指令，要求停止存取特定內容或某一類內容。平台不配合指令時，委員會可以另外下命令封鎖存取或要求下架 App，網路接取服務與 App 商店在法律上分開規範。這條升級路徑讓新加坡的工具箱從 POFMA 的個案更正指令擴大到服務層級。最大風險仍在你發表了什麼（POFMA、誹謗、FICA）。

最新觀測：[OONI Explorer 新加坡](https://explorer.ooni.org/zh-Hant/country/SG){target="_blank"}。

??? note "查證來源（2026-12），8 筆"

    - [FOTN 2025 Singapore](https://freedomhouse.org/country/singapore/freedom-net/2025){target="_blank"}
    - [2026 年 4 月再封鎖 6 個網站](https://www.mha.gov.sg/media-room/newsroom/six-inauthentic-websites-blocked-for-potential-threat-of-being-used-to-mount-hostile-information-campaigns-against-singapore/){target="_blank"} - 新加坡內政部
    - [MalaysiaNow 不遵守更正指令後的存取封鎖命令](https://isomer-user-content.by.gov.sg/501/59356623-1882-4ded-8877-1bf601fa7cb2/pofma_pr_mha_mddi_17Nov2025.pdf){target="_blank"} - 新加坡內政部與數位發展及新聞部
    - [Criminal Procedure Amendments Act 2024](https://sso.agc.gov.sg/Acts-Supp/5-2024/Published/20240318?DocDate=20240318){target="_blank"}
    - [線上安全委員會與《線上安全（救濟與問責）法》自 2026 年 6 月 29 日施行](https://www.mlaw.gov.sg/online-safety-commission-and-online-safety-relief-and-accountability-act-2025-to-start-on-29-june-2026/){target="_blank"} - 新加坡律政部
    - [OSRA 的存取封鎖與 App 下架命令](https://www.squirepattonboggs.com/en/insights/publications/2025/12/singapores-online-safety-relief-and-accountability-bill-key-insights){target="_blank"} - Squire Patton Boggs
    - [《刑事訴訟修正法》的搜查權說明](https://www.mha.gov.sg/media-room/newsroom/criminal-procedure-miscellaneous-amendments-bill-2024/){target="_blank"} - 新加坡內政部
    - [線上安全委員會前兩個月的通報與首批指令](https://mothership.sg/2026/09/over-500-reports-online-safety-commission-2-months/){target="_blank"} - Mothership

### 印尼

中度且大致可預測的審查，FOTN 2026 從 48 分降到 46 分，扣分理由包括 2025 年 8、9 月抗議期間拘押線上串連的運動者，以及未滿 16 歲社群禁令的年齡驗證帶來的隱私疑慮。封鎖集中在色情與賭博，透過 Trust Positif 黑名單以 DNS 竄改執行，也有直接封 IP 的做法。2026 年 11 月 6 日 GitHub 在印尼中斷約 4 小時，原因是 GitHub 使用的一個 IP 被列進 Komdigi 的封鎖系統，那筆封鎖原本針對的是被指用來攻擊某政府機關的 IP，共用同一個 IP 的主流服務跟著被擋。另有 PSE 平台註冊制，未註冊就封鎖：2022 年曾封 PayPal、Steam、Epic Games 等，2024 年 7 月封 DuckDuckGo，2026 年 2 月 25 日到 4 月 30 日封鎖 Wikimedia 的登入網域 `auth.wikimedia.org`，同樣以未完成註冊為由，該期間讀者瀏覽條目不受影響，受阻的是登入與編輯。2026 年 5 月 22 日以線上賭博為由封鎖預測市場平台 Polymarket。同一套機制也會反向解封，2026 年 7 月初 Komdigi 在 Reddit 完成地區封鎖、移除賭博與色情內容並承諾登記 PSE 之後，解除了 2015 年起長達 11 年的封鎖。兒少數位空間保護規則（PP Tunas，`PP Nomor 17 Tahun 2025`）於 2025 年 3 月公告，未滿 16 歲不得在高風險平台持有帳號，平台須配合驗證年齡。實施細則（`Permenkomdigi Nomor 9 Tahun 2026`）自 2026 年 3 月 28 日起要求平台分階段停用未滿 16 歲的帳號，官方說法是到 8 月約有 500 萬個兒童帳號被停用或限制。WhatsApp 多為可達，VPN 普及合法。Tor 一般可以直連。2026 年 10 月 27 日到 11 月 4 日，Telkom 與 Telkomsel 兩家業者的 OONI Tor 測試異常一度升到六成左右，其他業者約一成，11 月 5 日起回到平常的水準。失敗的多半是連往 Tor 目錄權威（directory authority，發布中繼清單的幾台伺服器）的連線逾時。同一段時間 Tor 0.4.9.15 停止支援舊版客戶端，舊版客戶端反覆重新下載中繼清單，目錄權威的負載升高，各地的 OONI Tor 測試異常也跟著上升。Telkom 與 Telkomsel 的異常比鄰近地區早幾天開始，幅度也大得多，目前查不到原因的說明。經常使用 Tor 的人，仍建議把 Snowflake 或 WebTunnel 裝好備用。SIM 依 `Permenkomdigi Nomor 7 Tahun 2026` 自 2026 年 7 月 1 日起新辦門號須做臉部生物特徵驗證，外國人以護照或有效居留文件加臉部驗證辦理，每個身分在每家業者最多 3 個預付門號。另自 2020 年起手機須登錄 IMEI，用本地 SIM 時需在入境向海關登錄裝置。整體對一般商務旅客風險可控，行前確認常用服務是否在封鎖名單上，需要登入編輯維基或使用小眾服務的人尤其要先測。

最新觀測：[OONI Explorer 印尼](https://explorer.ooni.org/zh-Hant/country/ID){target="_blank"}。

??? note "查證來源（2026-12），10 筆"

    - [FOTN 2026 Indonesia](https://freedomhouse.org/country/indonesia/freedom-net/2026){target="_blank"}
    - [iMAP Indonesia 2024](https://imap.sinarproject.org/reports/2024/imap-indonesia-2024-internet-censorship-report){target="_blank"} - Sinar Project
    - [Reddit 解封與 PSE 登記條件](https://en.antaranews.com/news/421473/indonesia-lifts-11-year-reddit-ban-after-regulatory-compliance){target="_blank"} - ANTARA News
    - [新辦門號自 7 月 1 日起須臉部生物特徵驗證](https://www.lightreading.com/regulatory-politics/indonesia-s-new-sim-rule-facial-biometrics-mandatory-from-july-1){target="_blank"} - Light Reading
    - [外國人以護照或居留文件加臉部驗證辦卡](https://teknologi.bisnis.com/read/20260701/101/1984663/registrasi-sim-card-baru-wajib-pakai-biometrik-mulai-hari-ini-berikut-ketentuannya){target="_blank"} - Bisnis.com
    - [每個身分每家業者最多 3 個預付門號](https://jakartaglobe.id/news/new-indonesian-sim-card-rules-mandate-biometrics-for-locals-passports-for-foreigners){target="_blank"} - Jakarta Globe
    - [0.4.9.15 之後全球目錄請求暴增的追蹤紀錄](https://gitlab.torproject.org/tpo/network-health/analysis/-/work_items/116){target="_blank"} - Tor Project 網路健康團隊
    - [PP Tunas 的實施細則與 3 月 28 日起停用未滿 16 歲帳號](https://www.setneg.go.id/baca/index/lindungi_anak_di_ranah_digital_kemkomdigi_terbitkan_aturan_teknis_pp_tunas){target="_blank"} - 印尼國務秘書處
    - [PP Tunas 實施後約 500 萬個兒童帳號被停用或限制](https://infopublik.id/kategori/siaran-pers/982216/siaran-pers-implementasi-pp-tunas-berdampak-lima-juta-akun-anak-diturunkan){target="_blank"} - Komdigi 新聞稿
    - [GitHub 因 IP 封鎖中斷約 4 小時](https://infopublik.id/kategori/siaran-pers/996529/siaran-pers-komdigi-pastikan-akses-github-kembali-normal-setelah-penyesuaian-pemblokiran-ip){target="_blank"} - Komdigi 新聞稿

### 柬埔寨

採選擇性 DNS 封鎖獨立媒體，非全國性大斷網。Voice of Democracy 於 2023 年被關閉，2023 年大選前封鎖 Cambodia Daily、Radio Free Asia 等。OONI 量測顯示被封站多為新聞與人權類，由多家 ISP 以 DNS 執行。VPN 與 Tor 合法可用，是繞過被封新聞站的常見手段，邊境一般不查手機。SIM 依 2023 年 2 月的法律須登記在郵電部的全國資料庫，過去執行鬆散，約 1,300 萬名用戶裡有 500 萬人用的是別人名下的卡。主管機關近來加嚴查核，郵電部長原訂在 2026 年 8 月前清除冒名登記的卡，截至 12 月初查不到執行結果的公開報導，未收證件就賣卡的個人最高罰 5,000 美元，業者也曾被罰到 100 萬美元，辦卡要準備護照。發文的風險集中在軍隊與泰柬邊境衝突，記者 Luot Sophal 在個人 Facebook 發布談軍人缺水的影片，2026 年 7 月被以打擊軍隊士氣與煽動罪判刑 2 年。需留意 National Internet Gateway（國家閘道）計畫在 2025 年復活、規劃 2026 年起建設單一對外閘道，一旦上線會大幅增加集中式審查與監控能力。這項計畫自 2022 年原定啟用日起多次延期，截至 2026 年 12 月仍未見上線的公開確認，出發前值得再查一次狀態。

最新觀測：[OONI Explorer 柬埔寨](https://explorer.ooni.org/zh-Hant/country/KH){target="_blank"}。國家閘道若上線，斷網樣態會先變，可用 [IODA 柬埔寨](https://ioda.inetintel.cc.gatech.edu/country/KH){target="_blank"} 追連線中斷的狀況，這跟 OONI 的封鎖觀測是不同訊號。

??? note "查證來源（2026-12），5 筆"

    - [FOTN 2025 Cambodia](https://freedomhouse.org/country/cambodia/freedom-net/2025){target="_blank"}
    - [記者因 Facebook 影片被判刑 2 年](https://cpj.org/2026/07/cambodia-jails-journalist-luot-sophal-for-2-years-over-report-on-soldiers-water-shortages/){target="_blank"} - CPJ
    - [2023 年法律要求 SIM 登記在全國資料庫](https://developingtelecoms.com/telecom-business/telecom-regulation/16689-cambodian-regulator-cracks-down-on-unregistered-sim-cards.html){target="_blank"} - Developing Telecoms
    - [主管機關加嚴查核冒名登記的 SIM](https://cambodianess.com/article/trc-targets-illegal-sim-registrations-after-fraud-case-exposes-security-gaps){target="_blank"} - Cambodianess
    - [Cambodia resurrects internet gateway plan](https://asia.nikkei.com/business/telecommunication/cambodia-resurrects-plan-for-controversial-internet-gateway){target="_blank"} - Nikkei Asia

### 泰國

東南亞主要商旅目的地中審查最受關注的一個，FOTN 列為不自由（與越南、緬甸同列）。法源是《電腦犯罪法》與刑法第 112 條（冒犯王室，lèse-majesté，刑期 3 至 15 年）。法院下令、數位經濟與社會部執行 URL 封鎖，該部統計 2026 會計年度（2025 年 10 月到 2026 年 9 月）封鎖 945,075 個賭博相關 URL，其中 835,207 個出自法院命令。LINE 為主流，WhatsApp、Telegram、Signal 目前可用。VPN 合法普遍，但近年封鎖規模大增，建議旅客預設 Tor 橋接以防直連受阻。

NBTC 於 2026 年 5 月 15 日公報、5 月 16 日生效的科技犯罪防制公告修訂了 2025 年 8 月版，外國人在每一家業者最多只能登記 3 張 SIM，護照為主要登記文件、須本人到場並通過含生物特徵的查驗，插滿四張卡以上的多卡設備會被業者阻斷。有兩個都成立、意義卻不同的 60 天要分清楚，一是旅客卡本身的使用效期上限為 60 天，逾期不能靠儲值延長、須重新以護照驗證身分才能續用，二是 2026 年新增的規定，登記後 60 天內未啟用就要重新驗證才能開通。實際販售的旅客方案（8 天、15 天、30 天等）效期通常遠短於這個上限。

第 112 條與電腦犯罪法適用境內任何人、不分國籍，2025 年一位美籍學者因冒犯王室罪名被捕、護照遭扣，後來檢方決定不起訴。2021 年也有長住泰國、常嘲諷政府的法國人被以危害社會為由拒絕再入境。按讚與轉發都可能擔責。2026 年 7 月 18 日起，依電腦犯罪法第 20 條發布的緊急必要公告讓主管官員不必先經部長核准，就能直接向法院聲請移除內容，事後再向部長報告。觸發條件是延遲處理可能危害國家安全、宗教、王室、公共道德或公共秩序，可移除的類別也擴大到仇恨言論、電子菸、大麻等。下架的速度因此變快，被移除的是貼文本身，發文的法律風險沒有跟著降低。絕不公開評論王室。

最新觀測：[OONI Explorer 泰國](https://explorer.ooni.org/zh-Hant/country/TH){target="_blank"}。

??? note "查證來源（2026-12），9 筆"

    - [FOTN 2025 Thailand](https://freedomhouse.org/country/thailand/freedom-net/2025){target="_blank"}
    - [Thailand biometric SIM registration](https://www.biometricupdate.com/202508/thailand-mandates-biometric-liveness-detection-for-sim-registration){target="_blank"} - Biometric Update
    - [NBTC 收緊電信登記與 IP 位址規則](https://www.tilleke.com/insights/thailand-tightens-telecom-registration-data-and-ip-address-rules-to-combat-tech-crime/){target="_blank"} - Tilleke & Gibbins
    - [泰國 2026 年 SIM 卡新規](https://lexbangkok.com/thailand-sim-card-rules-2026/){target="_blank"} - Lex Bangkok
    - [數位經濟與社會部 2026 會計年度的賭博 URL 封鎖統計](https://www.igamingtoday.com/thailand-blocks-945075-gambling-related-urls-in-fiscal-2026/){target="_blank"} - iGaming Today
    - [電腦犯罪法第 20 條緊急下架公告的程序與類別](https://www.bakermckenzie.com/en/insight/publications/2026/08/thailand-urgent-content-takedown-scope-expanded){target="_blank"} - Baker McKenzie
    - [True Tourist SIM（60 天效期上限、護照登記）](https://www.true.th/en/prepaid/sim/tourist){target="_blank"}
    - [美籍學者的冒犯王室案不起訴](https://www.nbcnews.com/world/asia/thailand-drops-royal-insult-case-american-academic-rcna209897){target="_blank"} - NBC News
    - [嘲諷政府的法國人被拒絕再入境](https://www.euronews.com/2021/11/28/us-thailand-politics){target="_blank"} - Euronews

### 越南

高審查環境，FOTN 22 分。2025 年 5 月電信局下令 ISP 封鎖 Telegram，OONI 量測的異常集中在 2025 年 5 到 7 月，8 月起多數量測已可直連，2026 年 11 月的量測幾乎全數正常，官方至今沒有解封公告，能否直連可能依業者與時期而變。Decree 53/2022 要求外國業者資料在地化、留存資料至少 24 個月。Decree 147/2024 要求大型平台以越南手機號或身分證實名、24 小時內移除違法內容，Facebook 受影響最大。另有數萬人規模的「47 部隊」網軍以檢舉與帶風向壓制異議。

修訂版《網路安全法》（Law 116/2025/QH15）自 2026 年 7 月 1 日生效，取代 2018 年網安法與 2015 年網路資訊安全法，整併成單一框架，維持資料在地化與留存要求，並把下架時限寫進法律，一般違法內容 24 小時、緊急案件 6 小時內須依公安部要求移除。《個人資料保護法》（Law 91/2025/QH15）也於 2026 年 1 月 1 日生效。這幾部法的規範對象都是業者，對旅客的意義在境內平台的下架速度更快、連線與帳號紀錄留在越南境內的量更大。新法與子法沒有處罰個人使用 VPN，個人使用在觀光與商務旅客層級實務上幾乎不見執法。2026 年 8 月 19 日發布即生效的行政處罰子法 Decree 330/2026 則開始處罰教人或分享進入受限網站的方法，個人罰 1,000 萬至 2,000 萬越盾，在當地公開發文教人翻牆屬於可被處罰的行為。2026 年 8 月 19 日同日發布的七部子法（327 至 333）裡，Decree 331/2026、332/2026 與 333/2026 三部把要留在越南境內的資料類型列得更細，帳號名稱、使用時間、付費資訊、最近的登入登出 IP 位址與帳號綁定的電話號碼都在內，一般留存期自主管機關要求日起至少 24 個月，系統日誌與 IP 配發紀錄至少 12 個月。境外業者原則上不強制在地化，公安部另行決定要求時給 12 個月的遵循期。

VPN 使用合法但受網安法規範，建議行前裝好設定。Tor 能否直連要看業者，2026 年 7 月以來的 OONI 量測裡，VNPT 的 Tor 測試幾乎全數異常，FPT 多數可以直連。Viettel 到 10 月中旬也多數可以直連，10 月下旬起每週有兩到四成的量測異常，持續到 12 月初，跟同期全球 Tor 測試的波動相比明顯偏高，目前查不到原因的說明。全國 11 月的異常率約四分之一，隨各期量測落在哪家業者而起伏。用 VNPT 或 Viettel 的網路，或不確定自己連的是哪一家時，建議備妥 WebTunnel 或 Snowflake 橋接。SIM 強制護照實名。2026 年 4 月 15 日施行的 Circular 08/2026 要求新辦門號以臉部特徵比對身分，外國人以護照辦卡時，條文列出的做法之一是把個人識別號碼、姓名、出生日期與臉部影像跟國家出入境資料庫做電子比對。同一份通函的第 8 條自 6 月 15 日起施行，門號換到另一支手機時，電信業者要在兩小時內限制撥出，30 天內沒完成臉部驗證就停話。在當地辦卡的人避免把同一張卡換插到不同手機。會場與飯店 Wi-Fi 不應視為可信，敏感通訊改用 Signal 並先確認可達。

最新觀測：[OONI Explorer 越南](https://explorer.ooni.org/zh-Hant/country/VN){target="_blank"}。

??? note "查證來源（2026-12），9 筆"

    - [FOTN 2025 Vietnam](https://freedomhouse.org/country/vietnam/freedom-net/2025){target="_blank"}
    - [Vietnam orders Telegram ban](https://www.aljazeera.com/news/2025/5/24/vietnam-orders-ban-on-popular-messaging-app){target="_blank"} - Al Jazeera
    - [Telegram 部分網路恢復連線、官方未公告解封（2025 年 7 月）](https://24hmoney.vn/news/telegram-bat-ngo-truy-cap-duoc-tro-lai-tai-viet-nam-c2a2606341.html){target="_blank"} - 24hMoney
    - [新辦門號與換機的臉部比對（Circular 08/2026）](https://www.biometricupdate.com/202604/vietnam-mandates-face-biometrics-for-mobile-device-registration){target="_blank"} - Biometric Update
    - [Circular 08/2026 全文，第 6 條外國人的驗證與第 9 條的施行日](https://luatvietnam.vn/dan-su/thong-tu-08-2026-tt-bkhcn-huong-dan-xac-thuc-thong-tin-thue-bao-di-dong-mat-dat-430575-d1.html){target="_blank"} - LuatVietnam
    - [三部子法的資料在地化與留存要求](https://blogs.duanemorris.com/vietnam/2026/08/27/vietnams-cybersecurity-reset-three-new-decrees-redefine-compliance-for-foreign-investors-and-fies/){target="_blank"} - Duane Morris
    - [Decree 330/2026 處罰分享翻牆方法](https://thevietnamese.org/2026/08/20-million-dong-fine-for-teaching-how-to-circumvent-viet-nams-internet-firewalls/){target="_blank"} - The Vietnamese Magazine
    - [Decree 330/2026 的發布與生效日](https://www.tilleke.com/insights/vietnam-issues-cybersecurity-and-personal-data-protection-sanctions-decree/){target="_blank"} - Tilleke & Gibbins
    - [8 月 19 日同日發布的七部子法](https://monitor.civicus.org/explore/vietnam-transnational-repression-persists-with-abduction-of-activists-critics-targeted-and-new-decrees-that-will-increase-digital-rights-violations/){target="_blank"} - CIVICUS Monitor

### 緬甸

與中國、伊朗並列全球最差，FOTN 2026 為 9 分。2025 年底到 2026 年初的選舉期間，新聞網站、社群平台與翻牆工具的封鎖增加，軍方實施局部斷網，2025 年 11 月到 2026 年 1 月至少 49 人因網路發言被捕，其中 29 人依選舉相關法律起訴。選後的國會在 2026 年 3 月開議，軍方保留四分之一席次，軍方支持的政黨拿下其餘席次的多數，前軍政府首長敏昂萊 4 月當選總統，網路管制沒有因此放寬。政變後封鎖 Facebook、X、Instagram、WhatsApp，2024 年中封鎖 Signal 與主要 VPN，2026 年 9 月底起 TikTok 也要掛 VPN 才能使用，軍方與平台都沒有公開說明。2024 年起以中國 Geedge Networks 的 DPI 技術全國封鎖 VPN，《Cybersecurity Law No. 1/2025》於 2025 年 7 月 30 日生效，未經授權提供 VPN 服務可判 1 至 6 個月徒刑或併科 100 萬至 1,000 萬緬元罰款，且具域外效力。這部法律的規範對象是未經授權的 VPN 服務提供者，定稿版把早期草案中針對個人使用的刑責拿掉了，條文在這點上並不含糊。剩下的不確定性在執法與解讀，對旅客來說實際風險來自臨檢時手機裡被搜出 VPN App 與社群內容。Tor 與 Psiphon 都被當作非法目標封鎖，旅客不應假設預設 Tor 或一般橋接能連上。SIM 強制實名，軍方已令電信商安裝攔截設備，SIM 與國民登記卡連結。城市出入口、道路檢查哨與橋樑都以人員審查監控系統（Person Scrutinization and Monitoring System，PSMS，部分報導作 Public Security Management System）核對身分，旅館與客棧須把住客名單送交當局，觀光部的住客名單系統（GLIS）把本國與外國旅客分開回報，2026 年 7 月起 PSMS 也擴及長途特快列車的乘客。街頭與檢查哨會搜查手機裡的 VPN 與社群內容。2026 年 7 月中公布的規定要求經國際機場、陸路口岸與海港入境的旅客每人最多帶兩支手機（含正在用的那支），自第一次申報起一年內每人最多登記兩支，未登記的手機要在海關的旅客申報單（PD Form）列出 IMEI，申報後 30 天內向中央設備識別登記（CEIR）申請並繳稅，逾期加罰。手機的硬體識別碼在入境時就跟護照資料連在一起，乾淨機也一樣會留下這筆紀錄。2026 年通過的反線上詐騙法第 17 條再要求電信業者保存用戶位置資料與通話明細供當局取用。衝突區頻繁全面斷網，Access Now 記錄緬甸 2024 年至少 85 次、2025 年至少 95 次斷網，連兩年居全球之冠。2025 年全球至少 313 次、遍及 52 國，是該組織有紀錄以來最高，緬甸一國就占了約三成。涉敏感主題者面臨人身與資料雙重風險。

最新觀測：[OONI Explorer 緬甸](https://explorer.ooni.org/zh-Hant/country/MM){target="_blank"}。斷網狀態：[IODA 緬甸](https://ioda.inetintel.cc.gatech.edu/country/MM){target="_blank"}，這個站偵測的是連線中斷，與 OONI 的封鎖觀測是不同訊號。斷網時的應對見[網路中斷時的準備與應對](./shutdown.md)。

??? note "查證來源（2026-12），14 筆"

    - [FOTN 2026 Myanmar](https://freedomhouse.org/country/myanmar/freedom-net/2026){target="_blank"}
    - [選後國會開議與席次分配](https://www.aljazeera.com/news/2026/3/16/myanmar-parliament-dominated-by-pro-military-party-convenes-after-5-years){target="_blank"} - Al Jazeera
    - [敏昂萊由國會選為總統](https://aa.com.tr/en/asia-pacific/myanmar-s-former-junta-chief-elected-president-by-parliament/3890153){target="_blank"} - Anadolu Agency
    - [9 月底起 TikTok 須掛 VPN](https://www.bnionline.net/en/news/myanmar-junta-appears-block-tiktok-amid-broader-digital-crackdown){target="_blank"} - Burma News International
    - [2026 年 8 到 10 月季報，TikTok 再度遭封鎖](https://www.myanmarinternet.info/post/quartely_report_aug_oct_2026){target="_blank"} - Myanmar Internet Project
    - [選舉期間至少 49 人因網路發言被捕](https://www.bnionline.net/en/news/nearly-50-arrested-over-online-expression-three-months-says-mip){target="_blank"} - Burma News International
    - [Myanmar cybersecurity law restricts VPNs](https://www.rfa.org/english/myanmar/2025/01/02/cybersecurity-law-vpn/){target="_blank"} - RFA
    - [internet shutdowns in 2025](https://www.accessnow.org/internet-shutdowns-2025/){target="_blank"} - Access Now
    - [PSMS 擴及長途列車與反線上詐騙法第 17 條（2026 年 5 至 7 月）](https://www.myanmarinternet.info/post/quarterly_may_july_2026){target="_blank"} - Myanmar Internet Project
    - [PSMS 在城市出入口、檢查哨、橋樑與旅館的部署](https://www.bnionline.net/en/news/mon-state-sees-tighter-enforcement-psms-surveillance-system){target="_blank"} - Burma News International
    - [政變五年後的數位威權樣態與 PSMS 全稱](https://www.techpolicy.press/five-years-after-coup-myanmars-digital-authoritarianism-enters-new-phase/){target="_blank"} - Tech Policy Press
    - [入境旅客的手機 CEIR 登記流程與文件](https://www.dfdl.com/insights/legal-and-tax-updates/myanmar-mobile-phone-registration-for-travelers-entering-myanmar/){target="_blank"} - DFDL
    - [入境每人限帶兩支手機，涵蓋陸路與海港](https://www.thestar.com.my/aseanplus/aseanplus-news/2026/07/17/passengers-entering-myanmar-limited-to-two-mobile-phones-each){target="_blank"} - The Star
    - [觀光部住客名單系統](https://glis.tourism.gov.mm/){target="_blank"} - GLIS

## 研討會場景的特別提醒

研討會跟單純出差不同，下面幾項要另外準備。

- **報到實名與議程資料**。不少研討會報名要綁實名與單位，到了現場領的識別證、簽到系統都會留下出席紀錄。涉及敏感議題的活動，評估用哪個身分報名、要不要公開出席。
- **經香港轉機也算通關**。區域研討會常把香港排成轉機點或主辦地，2026 年 3 月起的解密義務涵蓋只在香港機場轉機並通關的旅客，帶著整台工作機與未發表的會議資料過關，暴露程度高過在會場連 Wi-Fi。行程含香港時，把裝置最小化排進準備清單。
- **行程含中國大陸時，把裝置最小化排在報名之前**。2026 年 9 月 15 日起的出入境新規讓官方在核實身分與來意時可以要求提供電子數據，帶著整台工作機與未發表的研究資料入境，暴露面落在裝置內容上，連線加密幫不上忙。陸委會 2026 年 11 月也建議科技業人士帶乾淨手機，或改用視訊。
- **會場與飯店 Wi-Fi 一律視為不可信**。公共網路有假熱點與竊聽風險，連線一律走 VPN 加密。在中國、越南、緬甸這類地方，更要假設場館網路本身受監控。
- **公開發表的法律風險才是大宗**。多數地點連得上網，真正會出事的是你發表了什麼、分享了什麼。泰國的刑法第 112 條、新加坡的 POFMA 與誹謗法、馬來西亞涉王室與宗教的內容、越南與中國的政治言論，都可能讓外國與會者被追訴。南韓自 2026 年 7 月起也把虛假操作資訊的移除與損害賠償寫進法律。發表涉當地政治、王室、宗教、種族的內容前先查清楚規範。
- **團隊出差約好通訊管道**。主要與備用管道各一，遇到斷網或單一工具被封時還能聯絡。緬甸這類隨時可能斷網的地方尤其要先約好。出事時各種情況的應對見下一節。

## 出狀況時的應變

準備做得再完整，到了當地還是可能遇到工具連不上、門號辦不成，或在入境櫃檯被要求交出手機。以下依情況排列，每一種先寫當下要做的事，細節連到站上處理那件事的頁面。出發前照[緊急求救](../help/index.md)頁的步驟把文件站裝成離線 App，斷網時才能讀到這一節與求救頁。

### 某個 App 或網站連不上

先分清楚是單一服務被擋，還是整條連線都有問題。其他網站可以開啟、只有特定 App 停在「連線中」，多半是針對性封鎖，打開事先裝好的 VPN 或 Tor 橋接就能處理，Signal 另外可以改走 proxy（見 [Signal Proxy](../tools/signal-proxy.md)）。想確認是不是當地封鎖，用 OONI Probe 測一次，或打開逐地註記末尾的 OONI Explorer 連結看最近的量測。一般 VPN 也連不上時，換成有混淆功能的協定，或改用 WebTunnel、Snowflake 橋接（設定見 [Tor Browser 進階設定](../tools/tor-browser-advanced.md)）。只有旅館或會場的網路連不上、行動網路正常時，問題多半在場地的網路，改用行動網路比反覆調整 VPN 快。

### 整個地區斷網

在緬甸的衝突區可能整區斷線，VPN 與橋接都派不上用場，能依靠的是出發前跟同事或家人約好的事：多久回報一次、失聯多久算異常、改用哪個管道聯絡。斷網的四種等級、中斷當下如何工作、恢復連線時哪些東西不該自動同步，見[網路中斷時的準備與應對](./shutdown.md)。

### 當地門號辦不成或被停話

越南的門號換到另一支手機後，30 天內沒完成臉部驗證就會停話，馬來西亞與印尼的新門號要做臉部比對，泰國的外國人在每家業者最多辦 3 張。辦不成或被停話時，改用原門號漫遊或旅遊 eSIM 上網。要收驗證碼的帳號事先綁好原門號或驗證 App，不要讓當地門號成為唯一的回復管道。三種門號的流量如何走、雙卡手機如何分配，見[出國的門號與網路連線](./travel-connectivity.md)。

### 入境時被要求解鎖或交出裝置

拒絕的後果依地點而不同，多數地方是被拒絕入境或裝置被暫扣。香港在國安調查下拒絕交出密碼本身就是刑事罪，中國大陸 2026 年 9 月起可在查驗時要求提供電子數據。不論在哪裡，都不要提供假密碼或不實的說明，香港對明知而提供虛假資料的罰則比拒絕更重。

裝置被拿走、離開視線一段時間之後，就當成可能被動過。回到住處先從另一台信任的裝置登入重要帳號，檢查登入紀錄、登出其他裝置並更換密碼（步驟見[緊急求救的帳號被盜一節](../help/index.md#帳號被盜或被異常登入)），裝置回到家之前不要拿來處理敏感工作，必要時整台重設。過關前停用生物辨識、改用英數密碼、完整關機，事前的設定見[社運行動者的數位準備](./activist.md#出門前的裝置鎖定設定)。

### 裝置遺失或被扣

從另一台裝置遠端鎖定並標記遺失，向電信業者掛失 SIM，再從信任的裝置更換所有已登入服務的密碼，步驟見[緊急求救的裝置遺失一節](../help/index.md#裝置遺失或被偷)。被當地執法單位扣留時，另外聯絡駐外館處與律師。

### 人被留置、失聯，或因發文被約談

先聯絡駐外館處，台灣國民可撥外交部緊急聯絡中心（國外撥 `+886-800-085-095`）。在中國大陸發生的人身安全事件可撥海基會 24 小時的急難服務專線（在大陸撥 `+886-2-2533-9995`）。持其他證件出發的讀者，出發前查好自己的駐外館處與急難專線，抄在紙上。帳號被攻擊、裝置可疑等數位安全事件，記者、人權工作者與公民團體成員可以找 [Access Now Digital Security Helpline](https://www.accessnow.org/help/){target="_blank"}，24 小時受理。團隊出差時，事先約好誰負責對外聯絡、失聯多久就啟動這些管道。

## 更新紀錄

只記會改變準備動作的變更，錯字、排版與翻譯潤稿不列。更早的修訂看 [GitHub 上這一頁的修訂紀錄](https://github.com/anoni-net/docs/commits/main/docs/zh-TW/scenarios/asia-travel.md){target="_blank"}。

- **2026/12/02：**查證日更新至 2026 年 12 月，各地分級與風險分層都沒有變。中國大陸補上陸委會 11 月證實今年 3 件科技業人士赴陸後被限制回台、建議帶乾淨手機，研討會提醒同步加註。越南的 Tor 除了 VNPT，補上 Viettel 10 月下旬起每週兩到四成量測異常，建議備橋接的範圍擴大到 Viettel，補上 Circular 08/2026 第 6 條對外國人辦卡的驗證方式，換機限制撥出的施行日更正為 6 月 15 日。澳門原寫 ISP 須保留瀏覽紀錄，依法條更正為通訊紀錄（號碼、時間、IP 位址、位置），不含瀏覽內容。台灣補上小紅書封鎖在原命令到期前宣布續行，日本補上政令草案定在 2027 年 4 月 1 日施行。緬甸補上 9 月底起 TikTok 須掛 VPN 與選後的政府組成，印尼補上 11 月 GitHub 因 IP 封鎖中斷，新加坡補上 POFMA 升級成封鎖的案例，柬埔寨補上記者因 Facebook 影片被判刑，馬來西亞的年齡驗證改成預期 2027 年 1 月初實施，菲律賓補上待簽署的平台當地代表法案。
- **2026/11/15：**印尼的 Tor 欄改回一般可直連。11 月 5 日依 Telkom 與 Telkomsel 的 OONI Tor 測試異常改成部分業者受阻，後續的量測裡，異常只出現在 10 月 27 日到 11 月 4 日，11 月 5 日起回到平常的水準。同一段時間全球的 Tor 測試都受 Tor 0.4.9.15 停止支援舊版客戶端的影響，原本用來佐證的橋接使用者增加也發生在這段期間，一併從註記移除。
- **2026/11/05：**查證日更新至 2026 年 11 月。審查強度欄改用 FOTN 2026，這一版只評比 38 國，台灣（78）、印尼（46）、中國大陸與緬甸（9）換成新分數，其餘八地沿用 2025 年版並註明年份，各地分級與風險分層都沒有變。印尼的 Tor 欄改成建議備橋接，依據是 10 月底起 Telkom 與 Telkomsel 的 OONI Tor 測試多數異常，另補外國人辦卡的臉部驗證與每家業者 3 個門號的上限。越南的 Tor 改寫成依業者說明（VNPT 幾乎全數異常，Viettel 與 FPT 多數可直連），並補上處罰分享翻牆方法的 Decree 330/2026。緬甸補上一年內最多登記兩支手機，以及選舉期間的封鎖與逮捕。泰國原寫外國人因貼文被「驅逐並終身禁入」查無出處，改寫成兩個有來源的案例。菲律賓的 SIM 登記補上回程機票，馬來西亞補上 6 月起的未滿 16 歲帳號限制，南韓補上虛假操作資訊的罰鍰與憲法訴願被駁回，柬埔寨的 SIM 查核改照來源的寫法。
- **2026/10/13：**查證日更新至 2026 年 10 月。緬甸補上入境手機的 IMEI 申報與 CEIR 登記，對照表的入境裝置檢查欄加註。SIM 欄修正兩地，柬埔寨原寫「無強制法」不正確，2023 年起就有登記法規，馬來西亞補上旅客卡的臉部比對與 3 個月上限。日本的數據 SIM 納管範圍補上總務省傾向只管能收發簡訊的款式。菲律賓補 9 月的 Discord 封鎖，越南的 Telegram 依 OONI 量測改為多數可直連，另補 Tor 異常率上升與新辦門號的臉部比對。泰國補電腦犯罪法第 20 條的緊急下架公告，台灣補小紅書封鎖，印尼補新辦門號的臉部生物特徵驗證。FOTN 2026 年版預定 10 月 22 日發表，分數欄位到時再更新。另新增「出狀況時的應變」一節，依連不上、整區斷網、門號問題、入境被要求解鎖、裝置遺失、人身事件六種情況，寫出當下要做的事並連到站上對應的頁面。
- **2026/10/05：**通用準備的 SIM 一項修正純數據 eSIM 的說法，賣家手上的資料不只付款紀錄，流量也常從第三國出去。門號與旅館網路的技術面另寫成 [出國的門號與網路連線](./travel-connectivity.md)。
- **2026/09/08：**查證日更新至 2026 年 9 月。中國大陸新增《國務院關於出境入境管理的規定》（2026 年 9 月 15 日施行），對照表的入境裝置檢查欄加註可要求提供電子數據，研討會提醒多一條行程含中國大陸的準備項。南韓補 7 月 1 日的圖片事前過濾義務與 7 月 7 日的虛假操作資訊修法。印尼補 Reddit 解封。越南補 8 月 19 日生效的三部子法。緬甸補 PSMS 的查驗範圍與反線上詐騙法。同日的事實查核另修正四處：南韓圖片過濾義務的適用門檻（10 萬人，原誤寫百萬）、陸委會三次提醒的日期歸屬、印尼 PP Tunas 與實施細則的生效日歸屬、新加坡線上安全委員會的命令層級。另把中國海關查驗的公開案例收斂到手機，筆電當場被查沒有對應案例，並標出緬甸 PSMS 全稱在來源間的歧異。
- **2026/08/10：**逐地註記末尾補上各地的 OONI Explorer 直達連結，柬埔寨與緬甸另附 IODA 的斷網觀測。
- **2026/08/05：**查證日更新至 2026 年 8 月。香港的入境裝置檢查從「中」升到「高」，理由是 3 月生效的國安裝置解密義務。泰國的 SIM 新規、南韓的 CDN 層封鎖、新加坡的線上安全委員會一併補上，同時撤回三處查無實據的敘述。
- **2026/08/04：**新增「乾淨機與 burner 手機的取捨」一節，處理要不要另備一台機器、能不能在外地買、帶回來會發生什麼。
- **2026/06/06：**首次發布，十四地對照表與依風險分層的準備清單。

## 回報過時資訊

審查現況變動快，本表難免有落後現實的地方。如果你發現某地的封鎖、VPN、SIM 或入境規定已經跟表上不同，歡迎到 [社群 Matrix 公開 room](https://anoni.net/services/){target="_blank"} 回報，或匿名寄到 [whisper@anoni.net](mailto:whisper@anoni.net)，我們會查證後更新。有當地第一手經驗、願意補充逐地註記的人，也歡迎一起參與。

## 相關閱讀

- [一般人平常該做到什麼](./everyday-baseline.md)：不分身分都要做到的那些，這一頁假設你已經做到
- [網路中斷時的準備與應對](./shutdown.md)：斷網的四種等級、事前要跟人約好的事，以及中斷當下與恢復連線時的做法
- [緊急求救](../help/index.md)：帳號被盜、裝置遺失與人身事件的步驟清單與求助專線
- [出國的門號與網路連線](./travel-connectivity.md)：漫遊、旅遊 eSIM、當地 SIM 卡的流量各自怎麼走，以及旅館 Wi-Fi 與旅行路由器
- [出國前數位安全：用 AI 自助產生目的地概況](./travel-ai-briefing.md)：本表沒收錄的目的地，用這一頁的 prompt 問你自己的 AI，自己產生對照。
- [威脅模型](../basics/threat-model.md)：先想清楚對手是誰、能取得什麼，才知道每地要做到哪種程度。
- [Metadata 為什麼重要](../basics/metadata.md)：連線與裝置留下的紀錄，是出差時最容易忽略的暴露面。
- [LGBTQ+ 與性少數的匿名社交](./lgbtq.md)：其中的跨國旅行裝置準備一節，可搭配本文的乾淨機建議。
- [社運行動者的數位準備](./activist.md)：一次性手機在動員場景的判斷與事前準備步驟，跟本文的乾淨機是同一套裝置思路。
- [怎麼維持多個網路身分](../basics/multiple-identities.md)：換裝置擋不掉帳號層的關聯，這頁處理帳號怎麼分層。
- [Tor Browser 進階設定](../tools/tor-browser-advanced.md) 與 [什麼是 Tor](../tools/what-is-tor.md)：橋接與規避設定的操作細節。
- [我的準備清單](../utils/checklist.md)：出發前的通用準備收成可勾的清單，連同平常該做到的那些，用 passkey 加密存在你的裝置上。

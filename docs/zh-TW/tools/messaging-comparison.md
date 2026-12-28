---
title: 匿名通訊工具比較
description: Signal、SimpleX、Session、Briar、Matrix 的端對端加密、Metadata 與身分模型差異，以及在台灣使用時的補充。
icon: material/message-text-outline
---

# :material-message-text-outline: 匿名通訊工具比較

「端對端加密」這幾個字在 LINE、Telegram、WhatsApp、Signal、SimpleX、Session、Briar、Matrix 上意義差很多。差異落在金鑰由誰持有、註冊時是否要綁手機號碼或郵件、Metadata 留在哪個 server、伺服器掉線後是否仍能通訊，以及群組與多裝置的設計選擇。

這篇文章從幾個面向比較常見的匿名通訊工具，重點放在 5 個主軸（Signal、SimpleX、Session、Briar、Matrix/Element）與 3 個對照（LINE、Telegram、WhatsApp）。操作前可以先回頭看 [威脅模型如何建立](../basics/threat-model.md) 了解自己在抗誰，需要協議層細節（Double Ratchet、Sender Keys、MLS）可參考 [端對端加密的保護範圍](../basics/e2ee.md)，Metadata 為什麼是獨立風險可看 [Metadata 是什麼](../basics/metadata.md)。

## 為什麼要分開比較這些工具

「端對端加密」聽起來像一個技術合格章，但實際上要追問三件事才有意義：

- **「端」是什麼**：是裝置、是帳號、還是一段隨機 ID？決定了攻擊者取得帳號還是裝置時的風險。
- **預設啟用嗎**：很多工具的 E2EE 是可選功能，要使用者主動切換才生效。
- **Metadata 留在哪**：訊息內容加密了，「誰跟誰、什麼時候、多頻繁」這層往往沒加密。

LINE、Telegram、WhatsApp 三家在前述三個問題上都有明顯短處，所以不在主名單。它們在台灣社交網路裡仍然不可避免，後面的「在台灣的補充」會說明如何分流。

主名單的 5 個工具是社群實際在用、且設計目標就是 E2EE 與 Metadata 最小化的選項。下面先給判讀框架，再開始一個一個介紹。

## 五個比較軸

讀每個工具時可以對照這五個軸看：

1. **身分綁定方式**：手機號碼、email、隨機 ID、Tor 隱藏服務、實體裝置金鑰。決定了「跟我聯絡的人能不能透過這個 ID 找到我的真實身分」。
2. **E2EE 與前向保密**：是否預設啟用、用什麼協議、有沒有 Double Ratchet（每則訊息獨立金鑰）。
3. **Metadata 暴露面**：server 或對手能看到誰跟誰、訊息時間、訊息大小、群組成員。
4. **跨裝置同步與離線可用性**：手機掉了訊息能不能救回來、沒網路時還能不能傳訊息（mesh）。
5. **群組與多裝置 UX**：Sender Keys 還是 MLS、新成員加入有沒有歷史訊息、踢人後能不能立即斷新訊息。

額外還會看「開源與審計」，但這對 5 個主軸全部都是「是」，沒有區分作用，所以不單獨拉出來討論。

## 軸度速查表

| 工具 | 身分綁定 | E2EE 預設 | Metadata 留在哪 | 多裝置 | 群組 | 開源 |
|------|---------|----------|---------------|--------|------|------|
| Signal | 手機號碼（可加 username） | 是（Signal Protocol） | 中央 server，最小化設計 | 行 | Sender Keys | 是 |
| SimpleX | 隨機 queue ID | 是 | 設計上不知道誰跟誰 | 有限（電腦版要跟手機在同一個網路） | 行 | 是 |
| Session | 隨機 ID（無手機） | 是（目前沒有前向保密） | Onion-routed 網路，去中心化 | 限制較多 | 部分 | 是 |
| Briar | 裝置內金鑰對 | 是 | 不存在中央 server | 不行 | 行 | 是 |
| Matrix/Element | 帳號（`@名稱:伺服器`） | 私訊與邀請制房間是，公開房間通常不是 | 參與房間的 homeserver 都可以看到 | 行 | Megolm | 是 |
| (對照) LINE | 手機號碼 | 限一對一與 50 人以下群組的訊息（Letter Sealing） | 全部經過 LINE 的伺服器 | 行 | 部分 | 否 |
| (對照) Telegram | 手機號碼 | 僅 Secret Chat 與語音、視訊通話 | 全部 | 行 | 不適用 | 部分（client） |
| (對照) WhatsApp | 手機號碼 | 是（Signal Protocol） | 廣（Meta 集團） | 行 | 行 | 否 |

對照組的「E2EE 預設」一欄寫的是訊息內容層級，不代表 metadata 也加密。Telegram 的「不適用」是因為一般群組與頻道根本不走 E2EE，沒辦法談「群組 E2EE 機制」。

<figure markdown="span">
    <img class="diagram-tall" src="https://assets.anoni.net/diagrams/messaging-landscape-v4.zh-TW.svg"
        alt="一張散點圖。橫軸是身分綁定方式，左邊綁手機號碼，右邊不綁任何可查的身分。縱軸是 metadata 留在哪，下面是中央伺服器看得到全部，上面是沒有中央伺服器可看。LINE、Telegram、WhatsApp 三個對照組落在左下角。Signal 因為 metadata 最小化設計而偏上，身分仍綁手機號碼所以偏左。Matrix 落在中間偏下，房間參與的每個 homeserver 都看得到。Session、SimpleX、Briar 落在右上角，身分不綁手機也沒有中央伺服器掌握誰跟誰在通訊。位置是相對的，不是量測值。">
    <figcaption>八個工具在身分綁定與 metadata 這兩個軸上的落點。位置是相對的，不是量測值。越靠右上，越少人知道你是誰、又在跟誰通訊。</figcaption>
</figure>

速查表列的是每個欄位的值，把其中兩個軸拉成座標之後，看得到的是另一件事。對照組那三個擠在左下角，右上角那一群把身分與 metadata 都拆掉了。Signal 卡在左上，metadata 設計是主名單裡最省的一個，身分卻仍然綁在手機號碼上。位置是相對的，不是量測值。

## Signal

[Signal](https://signal.org/){target="_blank"} 是 E2EE 通訊工具的當前共識答案，協議成熟、UX 接近主流 IM。一對一用 Double Ratchet（每則訊息獨立金鑰），群組用 Sender Keys，協議細節見 [端對端加密的保護範圍](../basics/e2ee.md)。

註冊鎖、username、自動銷毀訊息與大型群組的設定，見 [Signal 的設定與群組管理](./signal-guide.md)。

身分模型上，Signal 註冊仍需手機號碼，但 2024 年正式推出 username 功能，可以在不揭露號碼的情況下交換聯絡方式。Sealed Sender 設計讓 server 看不到單則訊息的寄件人，私聯絡人探索（private contact discovery）也讓 server 不知道你的通訊錄。

**適合誰**：日常通訊首選、跟記者第一次接觸（搭配 username 可以避開手機號碼）、跨組織協作的長期通道。台灣社群多數對外聯絡的工作通道都是 Signal。

**限制**：

- 註冊通常需要手機號碼，雖然能加 username，初次驗證仍有電話這層。Android 的 beta 版可以付費註冊不綁門號的帳號（見 [Signal 的設定與群組管理](./signal-guide.md#不綁門號的註冊)）
- Sealed Sender 隱藏單則訊息的寄件人，不隱藏「這個帳號存在」的事實
- 多裝置靠 device linking，連結時可以選擇把過去的訊息與最近 45 天的媒體一起傳過去[^signal-backup]，所以要定期檢查「已連結的裝置」，別人連結你的帳號時也可能取得過去的對話
- 客戶端 UX 偏「美式」，部分功能（已讀回條、群組權限）跟亞洲使用者習慣不一致

## SimpleX

[SimpleX Chat](https://simplex.chat/){target="_blank"} 在身分模型上做了最大膽的選擇：完全沒有 user identifier。每段對話走一組「queue」，由隨機 ID 識別，server 看到的只是「這個 queue 收到一個訊息要轉給誰」，不知道你的帳號是誰、你的聯絡人有誰、你跟誰在通訊。

加好友的方式是交換一個 invitation link 或 QR code，雙方在第一次連線時建立 queue，之後就用這組 queue 通訊。SimpleX 沒有「帳號」這個資料項，要找你的對手連個搜尋目標都沒有。

**適合誰**：

- 完全不想暴露身分（連手機號碼都不要）
- 跨組織協作的初次接觸（雙方互不認識，又需要建立加密通道）
- 跟「來路不明但需要保護」的對象通訊（爆料人、跨境議題的訪問對象）

**限制**：

- 學習曲線高，多數人第一次用會困惑「沒有聯絡人列表怎麼維護」
- 生態小，對方不裝就無法用
- 自架 server 是進階選項，多數人會用官方 server，雖然 SimpleX 的設計讓 server 即使被入侵也看不到誰跟誰，但一致性與 metadata 抗監控能力會跟自架有差距
- 同一個身分不能同時在兩支手機使用，電腦版要跟手機在同一個網路才能連上[^simplex-faq]
- 忘記資料庫的 passphrase 就無法取回訊息[^simplex-faq]
- 2026 年 11 月公布外部稽核的結果，修正了數個高風險問題，官方要求更新到 7.1.4 以上，也請聯絡人一起更新[^simplex-audit]

## Session

[Session](https://getsession.org/){target="_blank"} 是從 Signal fork 出來的版本，把手機號碼換成隨機 ID，訊息經由多個節點轉送（onion requests，做法類似 Tor）降低 metadata。跨裝置同步靠一段 13 字 recovery password（mnemonic），這也是你的「帳號備份」。用它恢復時只能取回最近 14 天的訊息，所有裝置超過 30 天沒有上線時，聯絡人也無法取回[^session-pfs]。

身分模型上，每個 Session ID 是 66 個十六進位字元（裝置產生的公鑰），沒有任何電話或 email 綁定。對方想找你只能取得這個 ID。理論上連 server 都不知道誰跟誰在通訊。

**適合誰**：

- 拒絕電話號碼綁定、又不想花時間學 SimpleX 的使用者
- 可接受訊息延遲較高（去中心化網路的代價）的長期通道
- 一次性協作（mnemonic 寫下來收好，換裝置時可以恢復帳號，訊息只能取回最近 14 天的）

**限制**：

- 群組功能比 Signal、SimpleX 都弱，大群組支援限制較多
- 2026 年 4 月因為資金不足暫停開發並裁員，6 月由較小的團隊恢復，12 月宣布加入 Interfold 生態系[^session-2026]，採用之前先確認最近仍有更新
- 訊息送達延遲明顯比 Signal 高（因為走多跳 onion routing）
- 目前的正式版沒有前向保密，裝置的金鑰外流時，被攔截保存的舊訊息可能被解開。加入前向保密與後量子保護的新版協定仍在開發[^session-pfs]（協定對照見[端對端加密的協定機制](https://anoni.net/articles/e2ee-protocols/){target="_blank"}）

## Briar

[Briar](https://briarproject.org/){target="_blank"} 是另一條路：完全去中心化、不需要 server。有網路時訊息走 Tor，網路被切斷時可以用 Bluetooth 或 Wi-Fi 直接傳給附近的人。

身分綁在裝置上的金鑰對，沒有帳號可以登入別的裝置。每支手機是一個獨立的 Briar。

**適合誰**：

- **行動現場**：警察封網、地區網路被切斷時，Bluetooth 與 Wi-Fi 仍可以在實體距離內通訊
- **無 server 風險場景**：沒有 server 就沒有 server 被搜索的問題
- 高敏感的小群組、知道對方裝置就在身邊

**限制**：

- 一台裝置就是一個帳號，沒有備份或匯出的功能。解除安裝、忘記密碼或手機遺失，帳號與訊息都無法取回[^briar-manual]
- 2026 年 7 月起進入維護模式，只做必要的安全更新與修正[^briar-status]
- 有 Android 版與電腦版，官方的下載頁沒有列出 iPhone 版
- UX 偏粗糙，年代較早、設計目標不是大眾化
- 雙方要同時上線才能送達。上線時間錯開時，可以另外在一台一直開著的 Android 裝置安裝 Briar Mailbox 代收[^briar-manual]
- 不適合日常通訊，更像「行動現場備援」

跟 Briar 同類的工具還有 Bridgefy，但 2020 年 Bridgefy 被研究團隊指出加密設計缺陷[^1]，社群推薦從 Bridgefy 遷移到 Briar 或其他驗證過的方案。

## Matrix / Element

[Matrix](https://matrix.org/){target="_blank"} 是聯邦化的開源即時通訊協議，最常用的客戶端是 [Element](https://element.io/){target="_blank"}（也叫 Element X 在新版）。設計上類似 email：每個人有一個 homeserver，homeserver 之間互通。

anoni.net 自行架設一個 Matrix homeserver（`im.anoni.net`），是社群長期協作的主要管道。社群的 Public Space 在 `#community:im.anoni.net`，公開房間可以加入。

E2EE 以房間為單位，私訊與邀請制的房間在 Element 預設開啟[^matrix-default]，其他客戶端可能不同，公開房間通常不開，因為要讓新成員讀取歷史訊息。協議目前用 Megolm（類 Sender Keys 的設計）。

**適合誰**：

- 社群長期協作（多人、多房間、需要保留歷史）
- 跨組織討論（不同 homeserver 的人可以在同一個房間）
- 社群想自架 server 的場景（聯邦化讓你不被單一服務商綁死）
- 整合既有 IRC、bridge 到其他平台（Discord、Slack、Telegram）

**限制**：

- 公開房間通常不加密，加入之前先確認房間的加密狀態
- Metadata 在 homeserver 端可見：homeserver 知道誰加入哪個房間、訊息時間、訊息大小
- Device verification 流程比 Signal 複雜，新裝置加入時的 cross-signing 操作對新手不友善
- 群組規模成長到上千人時，Megolm 的同步壓力會明顯

加入 anoni.net 的 Matrix（含註冊方式）見 [社群自架服務](https://anoni.net/services/){target="_blank"}。

## 不在主名單的工具

### LINE

[LINE](https://line.me/){target="_blank"} 是台灣社交網路的基礎建設，但 E2EE 設計受限。

- **Letter Sealing**（2015 年推出，2016 年起預設開啟，2021 年起無法手動關閉）：保護一對一與 50 人以下群組的文字、圖片、影片與檔案，以及一對一通話，LINE 的伺服器無法讀取[^line-report]。
- **不受保護的內容**：超過 50 人的群組、社群、群組通話與 LINE Meeting、相簿、記事本、LINE AI、官方帳號，以及有聊天機器人加入的聊天室，只有傳輸加密[^line-report]。敏感的照片與筆記不要放進相簿或記事本。
- **備份**：使用 Apple 或 Google 的雲端備份時，備份裡的訊息不是端對端加密[^line-report]。
- **Metadata**：誰在什麼時間跟誰聯絡，全部經過 LINE 的伺服器。

LINE 屬於「有部分加密的社交平台」，稱不上「加密通訊工具」。在台灣切不掉的處境下，分流是務實做法（後面在台灣補充段會展開）。

### Telegram

[Telegram](https://telegram.org/){target="_blank"} 預設不是 E2EE。

- **Secret Chat**：唯一走 E2EE 的文字聊天，需要手動開啟，限一對一，不能跨裝置同步。語音與視訊通話是端對端加密，包含 200 人以下的群組通話[^telegram]。
- **一般對話、群組、頻道**：走 client-server 加密，Telegram server 看得到所有內容。
- **常見誤解**：「Telegram 是加密通訊工具」是錯的，它是預設不加密、可選 Secret Chat 的工具。
- **交給執法機關的資料**：隱私政策寫明，收到司法機關的有效命令、確認你是涉及違反服務條款的刑案嫌疑人時，可能提供你的 IP 位址與電話號碼[^telegram]。

### WhatsApp

[WhatsApp](https://www.whatsapp.com/){target="_blank"} 用 Signal Protocol 做訊息加密（強），但 metadata 在 Meta 集團（Facebook、Instagram、Threads、Messenger）。

- **訊息內容**：E2EE，server 看不到對話內容
- **Metadata**：隱私政策寫明會收集互動的時間、頻率與長度、裝置資訊與大略位置，並跟 Meta 的其他公司共享資訊[^whatsapp]
- **隱私風險集中在通聯關係**：跟誰、什麼時候、多頻繁聯絡，都屬於 WhatsApp 可以取得的資料
- **企業帳號與廣告整合**：WhatsApp Business API 與 Meta 廣告系統的整合會持續擴張，這對隱私敏感使用者是長期警示

## 後量子加密的進度

量子電腦的風險在於「現在收集、未來解密」，今天被錄下的加密訊息，日後有能力時可能被解開。要保密好幾年的對話，適合放在已經加上後量子保護的工具裡。2026 年 12 月「AI 破解加密」的新聞與各方的說明，整理在社群首頁的[〈AI 破解加密的傳言與各方的後量子應對〉](https://anoni.net/articles/ai-encryption-rumours/){target="_blank"}。

| 工具 | 後量子保護 | 依據 |
|------|----------|------|
| Signal | 有，建立對話與對話中的金鑰更新都有 | 2023 年加入 PQXDH，2025 年加入 SPQR[^pq-signal] |
| SimpleX | 有 | 2024 年 3 月的 v5.6 起[^pq-simplex] |
| (對照) iMessage | 有（PQ3） | 2024 年起[^pq-imessage] |
| Matrix/Element | 還沒有 | 規格的討論仍未結案[^pq-matrix] |
| (對照) LINE | 還沒有 | 2025 年 12 月版的白皮書寫明訊息用 Curve25519、通話用 P-256，沒有提到後量子[^pq-line] |
| (對照) WhatsApp | 沒有查到官方說明 | |
| (對照) Telegram | 沒有 | Secret Chat 用 2048 位元的 Diffie-Hellman，一般對話本來就沒有端對端加密[^pq-telegram] |
| Session | 還沒有，開發中 | 2025 年 12 月宣布的新版協定會使用 ML-KEM，截至 2026 年 10 月還沒有在正式版啟用[^session-pfs] |
| Briar | 沒有查到相關說明 | |

手上的工具不必因此刪除。LINE 的分流原則不變，敏感、要保密多年的對話改用 Signal 或 SimpleX，一般生活留在原本的工具。

## 在台灣與香港的補充

幾個跟台灣、香港使用情境特別相關的補充：

**LINE 是生活基礎建設，先承認再分流**：跟家人、學校、公部門、許多服務提供者都切不掉。務實的做法是分流：

- 重要的、敏感的、長期會留下紀錄的對話（醫療、法律、金融、敏感議題）切到 Signal 或 Matrix
- 一般生活、訂購、學校群組、公司一般工作留在 LINE
- 知道哪些對話該切、哪些不必切，比硬要全切更可行

**簡訊（SMS）仍是常見驗證但不安全**：銀行、政府服務（自然人憑證、健保署）、許多服務的 OTP 仍走簡訊，但 SIM swap 在台近年常見。能改 TOTP 的服務一律改 TOTP，做法見 [密碼管理器入門](./password-manager.md) 的對應段落。

**Telegram 在反送中後曾累積特定使用者**：因為當時香港社運使用，部分台灣使用者誤以為它是「保密工具」。實際上 Telegram 預設不是 E2EE，把它當「平台分流」可以，但不要當「加密通訊」。

**社群討論在 Matrix**：anoni.net 的 Matrix homeserver `im.anoni.net` 有 Public Space `#community:im.anoni.net`，帳號申請與加入方式見 [社群自架服務](https://anoni.net/services/){target="_blank"}。

**協議層的台灣脈絡**：Signal、Matrix 為什麼是社群兩條主要路徑，協議層的細節見 [端對端加密的保護範圍](../basics/e2ee.md) 的「在地脈絡」一節。

香港的分流對象與威脅模型不同：

- **要分流的主流工具是 WhatsApp（非 LINE）**：香港最普及的即時通訊是 WhatsApp，跟家人、公司、服務商多半切不掉。務實做法同樣是分流，把敏感、長期留痕的對話切到 Signal 或 Matrix，一般生活留在 WhatsApp。
- **2FA 生態不同**：香港的銀行與政府服務（HKID、iAM Smart 數位身分）多用簡訊 OTP，SIM swap 同樣是風險，能改 TOTP 就改。
- **威脅模型要對應國安監控**：2019 年後 Telegram、Signal 被大量用於社運動員，《國安法》之後通訊與社群紀錄可成為國安、煽動案件的證據來源，E2EE 工具的政治風險層級比台灣高，脈絡見 [VPN 的風險與選擇](./vpn-guide.md) 的香港小節[^hk]。

## 常見問題

??? question "我所有人都在 LINE，怎麼開始用 Signal"

    分流而不是替換。先把 3-5 個最敏感的對話對象（家人、長期合作的記者、律師、特定議題的同事）邀到 Signal，其他人繼續留在 LINE。Signal 的 username 功能讓你不需要先公開手機號碼也能交換聯絡。期待「全部人換掉」是不切實際的目標，期待「對的對話用對的工具」才實際。

??? question "群組裡有不熟的人，metadata 還是會洩漏嗎"

    會。E2EE 保護的是訊息內容，群組成員列表本身仍是 metadata。多人群組一旦有對手在裡面，他能看到所有訊息、知道誰在群組、知道你的裝置是哪一支、知道你發訊的時間。敏感對話的群組要嚴格限制成員，必要時拆成只有信任成員的子群組。Signal 的「群組管理員核可加入」與 Matrix 的「邀請才能加入」設定都要善用。

??? question "Signal 換手機怎麼搬"

    舊手機開啟「轉移帳號到新手機」流程，新手機掃 QR code，訊息歷史會直接從舊裝置同步過去。這種方式限同一種系統之間。如果舊手機已經損壞或被搶，沒有先設加密備份的話，訊息歷史就無法取回，但新裝置仍可以用同一個號碼登入。

    需要保留歷史訊息的人，事前到「設定」>「備份」開啟備份。系統會產生一組 64 字元的恢復金鑰，備份可以跨 Android、iPhone 與電腦還原[^signal-backup]。金鑰遺失就無法還原，被別人取得時對方可以讀取備份並接管帳號，保管方式見 [Signal 的設定與群組管理](./signal-guide.md#備份)。

??? question "Briar 在沒網路時真的能用？"

    在實體距離內可以。Briar 支援 Bluetooth 與 Wi-Fi 的點對點通訊（約 10–30 公尺，視環境與障礙物而定），雙方直接交換訊息不需要任何 server 或 ISP。長距離不行，要等任一方接上 Tor 後訊息才會跨距離投遞。實際情境：一場活動現場斷網時，能用 Briar 跟同場的人聯絡，但要聯絡場外的人就回不去了。

??? question "Matrix 自架值得嗎"

    視規模與技術人力。20 人以下的小社群、沒專人維運，用 anoni.net 或其他公開 homeserver 比較划算。50 人以上、有長期維護人力、想完全控制 metadata 的組織值得自架。自架要處理的不只是 server 本身，還有 storage、聯邦的網路設定、E2EE 金鑰備份、device verification 教學、突發 spam 與 abuse 處理。社群可參考 [社群自架服務](https://anoni.net/services/){target="_blank"} 看 anoni.net 的部署選擇。

??? question "P2P 訊息工具（Briar、SimpleX）會被防火牆擋嗎"

    Briar 預設走 Tor，跟 Tor Browser 一樣會遇到 Tor 網路被封鎖的場景。在被封鎖的網路下需要橋接（見 [Tor Browser 進階設定](./tor-browser-advanced.md#連線Connection-Assist-與橋接)）。Bluetooth 與 Wi-Fi 直接連線不受 ISP 層級封鎖影響，但有實體距離限制。SimpleX 的官方 server 是普通 HTTPS 端點，多數防火牆放行，但若遇到 DPI 等級的封鎖（如部分國家），可能要走 Tor 或自架 server。

## :material-chat-question: 一同瞭解

<div class="grid cards" markdown>

- [:material-chat-question: 威脅模型如何建立](../basics/threat-model.md)
- [:material-shield-search: Metadata 是什麼](../basics/metadata.md)
- [:material-key-chain-variant: 端對端加密的保護範圍](../basics/e2ee.md)

</div>

## :fontawesome-solid-diagram-project: 下一步可參與的專案

<div class="grid cards" markdown>

- [:material-shield-lock-outline: 個人隱私指引研究專題](https://anoni.net/join/privacy-guide/){target="_blank"}
- [:material-server-network-outline: 社群自架服務](https://anoni.net/services/){target="_blank"}
- [:material-translate-variant: 中文化與文件翻譯](https://anoni.net/join/i18n/){target="_blank"}

</div>

[^1]: [Mesh Messaging in Large-scale Protests: Breaking Bridgefy](https://eprint.iacr.org/2021/214){target="_blank"} - IACR ePrint 2021/214
[^pq-signal]: [Signal Protocol and Post-Quantum Ratchets](https://signal.org/blog/spqr/){target="_blank"} - Signal
[^pq-simplex]: [SimpleX Chat v5.6 (beta): adding quantum resistance to Signal double ratchet algorithm](https://simplex.chat/blog/20240314-simplex-chat-v5-6-quantum-resistance-signal-double-ratchet-algorithm.html){target="_blank"} - SimpleX
[^pq-imessage]: [iMessage with PQ3: The new state of the art in quantum-secure messaging at scale](https://security.apple.com/blog/imessage-pq3/){target="_blank"} - Apple Security Research
[^pq-matrix]: [Quantum-resistant crypto（matrix-org/matrix-spec#975）](https://github.com/matrix-org/matrix-spec/issues/975){target="_blank"} - Matrix
[^pq-line]: [LINE Encryption Overview v2.2](https://www.lycorp.co.jp/en/privacy-security/line-encryption-whitepaper-ver2.2.pdf){target="_blank"} - LY Corporation
[^pq-telegram]: [End-to-End Encryption, Secret Chats](https://core.telegram.org/api/end-to-end){target="_blank"} - Telegram
[^hk]: 香港《國安法》後監控與通訊紀錄作為證據的脈絡見 [Internet censorship in Hong Kong](https://hongkongfp.com/2024/10/12/internet-censorship-in-hong-kong/){target="_blank"} - Hong Kong Free Press。VPN/Tor 在港的政治風險見本站 [VPN 的風險與選擇](./vpn-guide.md) 的香港小節。
[^session-pfs]: [FAQ](https://getsession.org/faq){target="_blank"} - Session，以及 [Session Protocol v2 update](https://getsession.org/blog/session-protocol-v2-update){target="_blank"}，2026-10-13。
[^session-2026]: [Session is Joining the Interfold Ecosystem](https://getsession.org/blog/session-is-joining-the-interfold-ecosystem){target="_blank"} - Session，2026-12-16。
[^briar-status]: [Briar is in maintenance mode](https://briarproject.org/news/2026-maintenance-mode/){target="_blank"} - Briar，2026-07-09。
[^briar-manual]: [Manual](https://briarproject.org/manual/){target="_blank"} 與 [How it works](https://briarproject.org/how-it-works/){target="_blank"} - Briar，查證日 2026-12。
[^matrix-default]: [Cross-signing and End-to-end Encryption by Default is HERE!!!](https://matrix.org/blog/2020/05/06/cross-signing-and-end-to-end-encryption-by-default-is-here/){target="_blank"} - Matrix.org，2020-05-06。
[^simplex-audit]: [SimpleX Chat security audit](https://simplex.chat/blog/20261121-simplex-chat-security-audit-trail-of-bits-security-process.html){target="_blank"} - SimpleX，2026 年 11 月。
[^simplex-faq]: [FAQ](https://simplex.chat/faq/){target="_blank"} - SimpleX，查證日 2026-12。
[^line-report]: [LINE Encryption Report](https://www.lycorp.co.jp/en/privacy-security/security/transparency/encryption-report/2025/){target="_blank"} - LY Corporation，查證日 2026-12。
[^telegram]: [FAQ](https://telegram.org/faq){target="_blank"} 與 [Privacy Policy](https://telegram.org/privacy){target="_blank"} 第 8.3 條 - Telegram，查證日 2026-12。
[^whatsapp]: [Privacy Policy](https://www.whatsapp.com/legal/privacy-policy){target="_blank"} - WhatsApp，歐洲以外適用的版本，查證日 2026-12。
[^signal-backup]: [Back to Backups: A Year in Review](https://signal.org/blog/backup-improvements/){target="_blank"} 與 [A Synchronized Start for Linked Devices](https://signal.org/blog/a-synchronized-start-for-linked-devices/){target="_blank"} - Signal Blog。

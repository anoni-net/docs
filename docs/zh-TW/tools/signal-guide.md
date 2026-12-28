---
title: Signal 的設定與群組管理
description: Signal 裝好就能用，但註冊鎖、電話號碼的顯示、自動銷毀訊息、通知內容與備份這幾項值得花十分鐘調整。本頁依序說明安裝、建議調整的設定、情況比較敏感時的設定，以及大型群組的權限、管理員與群組規則。
icon: material/message-lock-outline
reviewed:
  date: 2026-11
  scope: 選單名稱
---

# :material-message-lock-outline: Signal 的設定與群組管理

Signal 是開放原始碼、端對端加密的通訊 App，文字、照片、語音訊息、檔案與語音視訊通話都加密。Signal 向法院說明過，它能提供給執法機關的使用者資料只有兩項：帳號建立的時間，以及帳號最後一次連線的日期[^ssd-signal]。對話的雙方都要安裝 Signal，訊息與通話走網路，不會產生簡訊費用。

Signal 的預設已經相當安全，本頁整理裝好之後還值得調整的設定，以及經營大型群組時的做法。Signal 跟其他通訊工具的比較見 [匿名通訊工具比較](./messaging-comparison.md)，端對端加密保護得到哪裡、門號註冊與安全碼見 [端對端加密的保護範圍](../basics/e2ee.md)。

本頁依 EFF Surveillance Self-Defense 的〈How to: Use Signal〉與〈Creating and Managing Signal Groups〉兩篇合併改寫（出處見[本頁的來源與核對](#本頁的來源與核對)）。

!!! tip "時間有限的話，先看這幾點"

    - 開啟「註冊鎖」，把 Signal PIN 碼記下來，別人只取得你的簡訊驗證碼時，無法用你的號碼在另一支手機註冊
    - 驗證碼、PIN 碼與備份的恢復金鑰不要交給任何人，也不要掃描陌生人傳來的 QR code。自稱 Signal 客服來索取的都是詐騙，已經交出去的話，先看[資料交給假客服之後](#資料交給假客服之後)
    - 設定 username，確認「誰可以看到我的號碼」是「無人」，不想讓有你號碼的人搜到你，再把「誰可以透過電話號碼找到我」也改成「無人」
    - 敏感的對話開啟「自動銷毀訊息」，但對方仍然可以截圖
    - 經營大型群組時，先設好權限與管理員，群組連結開啟「需要管理員核准」

## 安裝與註冊

在 Google Play 或 App Store 搜尋 Signal 安裝。Signal 也有電腦版，但要先有手機上的帳號才能連結。連結時可以選擇把過去的對話與最近 45 天的媒體一起傳到電腦[^signal-sync]，使用電腦版時記得替電腦設定高強度的登入密碼並開啟全碟加密（見 [裝置加密與資料抹除](./device-encryption.md)）[^ssd-signal]。

註冊時的幾個選擇[^ssd-signal]：

- **通訊錄權限**：Signal 用私密的聯絡人比對機制找出通訊錄裡誰在用 Signal，上傳的資料比對完就刪除。不想分享通訊錄可以拒絕，之後要手動輸入號碼才能開始對話
- **電話號碼**：註冊通常需要一個可以收簡訊驗證碼的號碼（例外見下方的[不綁門號的註冊](#不綁門號的註冊)）。號碼預設不會顯示在個人資料上，除非對方的通訊錄本來就存了你的號碼。不想用主要的門號，可以另外準備一個號碼（門號實名制的影響見 [端對端加密的保護範圍](../basics/e2ee.md) 的〈Signal 的門號與免門號註冊〉）
- **個人資料**：名字是必填，可以用假名，照片與姓氏可以不填。名字與照片會顯示給你通訊錄裡的人、你開啟或接受對話的人，以及你加入的群組
- **Signal PIN 碼**：換手機時用來回復設定、個人資料與聯絡人，也是後面「註冊鎖」要用的那一組
- **誰可以透過電話號碼找到我**：預設是「每個人」，有你號碼的人都會在 Signal 上找到你。改成「無人」的話，要另外設定 username，對方才能開始跟你對話

### 不綁門號的註冊

2026 年 9 月起，Signal 的 Android beta 版可以不綁門號註冊，改付一筆一次性的費用（說明頁寫 US$2.99），目前只能透過 Google Play 付款[^signal-login-forum][^signal-login-support]。iOS 在 2026 年 12 月的 8.42 beta 版可以登入既有的不綁門號帳號，還不能購買[^signal-login-ios]。Signal 沒有公告正式版開放購買的時間。付款完成後會得到一組 Account ID 與一組金鑰，兩者取代門號與 Signal PIN 碼，遺失就無法復原帳號，要存進密碼管理器並另外備份。付款紀錄在 Google 與 Signal 兩端各留下什麼，見 [端對端加密的保護範圍](../basics/e2ee.md) 的〈Signal 的門號與免門號註冊〉。

要不要改用，看你要防的是哪一種追查：

- **只想避免聯絡人或陌生人看到號碼**：設定 username 就夠了，iPhone 也可以設定。把「誰可以看到我的號碼」與「誰可以透過電話號碼找到我」都設成「無人」，對外只給 username（見下方的〈username 與電話號碼的顯示〉）
- **需要讓帳號對應不回本人**，例如記者的消息來源、跨境工作的倡議者：不綁門號的註冊讓帳號與本人之間少了門號這條直接的線索，但付款日期仍跟著帳號存在 Signal 的伺服器上[^signal-login-server]，Google 那端也有付款的帳號與時間，兩邊的時間比對仍可能縮小範圍。付款盡量選 Google Play 禮物卡這類不經過銀行的方式。beta 版可能還有錯誤，金鑰又只有一份，重要的聯絡管道等正式版推出再搬過去比較穩妥
- **要防的是有人證明你用過 Signal**：不綁門號的註冊也無法處理，Google 的購買紀錄本身就是證據，用門號註冊同樣會留下紀錄。這種情況要回到[威脅模型](../basics/threat-model.md)重新評估，其他工具的差異見 [匿名通訊工具比較](./messaging-comparison.md)

## 日常使用

開新對話：在「聊天」分頁點鉛筆圖示（Android 在右下角，iPhone 在右上角），選聯絡人或輸入號碼，也可以直接發起語音或視訊通話。通話與訊息一樣是端對端加密，也可以建立「通話連結」分享給其他人加入[^ssd-signal]。

談到敏感的事情之前，可以核對對方的安全碼，確認金鑰沒有被替換：在對話中點對方的名字 >「檢視安全碼」，當面互掃 QR code 或念出數字比對，相符就點「標記為已驗證」[^ssd-signal]。安全碼變更時該怎麼判斷，見 [端對端加密的保護範圍](../basics/e2ee.md) 的〈安全碼的核對〉。

## 建議調整的設定

以下的路徑都從聊天列表左上角的個人資料圖示開始，iPhone 要先點「設定」，Android 直接進入。選單名稱依 Signal 的正體中文介面，iPhone 與 Android 偶有出入。

<figure class="setting-panel">
  <div class="setting-panel__head">Signal 建議調整的設定</div>
  <ul class="setting-panel__list">
    <li><span class="setting-panel__name">註冊鎖</span> <span class="setting-panel__path">帳號 › 註冊鎖</span> <span class="setting-panel__state setting-panel__state--rec">建議：開啟</span></li>
    <li><span class="setting-panel__name">使用者名稱</span> <span class="setting-panel__path">你的名字 › 使用者名稱</span> <span class="setting-panel__state setting-panel__state--rec">建議：設定</span></li>
    <li><span class="setting-panel__name">誰可以看到我的號碼</span> <span class="setting-panel__path">隱私權 › 電話號碼</span> <span class="setting-panel__state setting-panel__state--default">預設：無人</span></li>
    <li><span class="setting-panel__name">誰可以透過電話號碼找到我</span> <span class="setting-panel__path">隱私權 › 電話號碼</span> <span class="setting-panel__state setting-panel__state--default">預設：每個人</span></li>
    <li><span class="setting-panel__name">自動銷毀訊息</span> <span class="setting-panel__path">隱私權 › 自動銷毀訊息</span> <span class="setting-panel__state setting-panel__state--default">依需要選時間</span></li>
    <li><span class="setting-panel__name">通知顯示的內容</span> <span class="setting-panel__path">通知 › 顯示</span> <span class="setting-panel__state setting-panel__state--rec">建議：只顯示名字</span></li>
  </ul>
  <figcaption>整理自本節的內文，不是實際畫面。選單名稱依 Signal 的正體中文介面字串，2026 年 11 月核對。</figcaption>
</figure>

### 註冊鎖

開啟之後，只取得你的門號或簡訊驗證碼的人，沒有 Signal PIN 碼就無法用你的號碼在另一支手機註冊 Signal。PIN 碼一定要記下來，換手機時忘了 PIN 碼，至少七天無法登入自己的帳號。位置在「帳號」>「註冊鎖」，還沒建立 PIN 碼的話先建立[^ssd-signal]。

帳號超過 7 天沒有連上 Signal 的伺服器時，註冊鎖會失效[^signal-reglock]，手機遺失時，先向電信業者掛失並補發 SIM 卡，再用原本的門號在新手機註冊。手機還被警方或海關扣留時，先問過律師再重新註冊（見[還被扣留時](./device-checks.md#被扣留之後)）。備份的恢復金鑰被別人取得時，帳號也可能被接管（見下方的[備份](#備份)）。

### username 與電話號碼的顯示

username 的作用比較像「讓人找到你的代號」，不是社群平台那種公開帳號名稱。設定之後，跟你對話的人看不到你的號碼，除非他的通訊錄本來就存了。username 結尾至少要有兩位數字（例如 `anoni.01`），可以隨時更改，已經開始的對話不受影響，但只有舊 username 的人就找不到你了[^ssd-signal]。

- **設定 username**：點最上方你的名字 >「使用者名稱」，分享時可以產生 QR code 或連結
- **號碼的顯示**：「隱私權」>「電話號碼」，「誰可以看到我的號碼」預設是「無人」，「誰可以透過電話號碼找到我」預設是「每個人」[^ssd-signal]

### 自動銷毀訊息

訊息在對方讀取之後經過設定的時間，會從雙方的裝置上刪除，倒數從對方打開訊息開始算。擔心家人或執法人員取得手機翻看時很有用，但對方仍然可以截圖或另外記錄，這項功能防的是裝置被取得，防不了對話的另一端[^ssd-signal]。收到威脅或騷擾的訊息時，在倒數結束之前先保存畫面，做法見[要當證據的紀錄](./share-files.md#要當證據的紀錄)。

- **新對話的預設**：「隱私權」>「自動銷毀訊息」，選擇時間
- **單一對話**：在對話中點對方或群組的名字 >「自動銷毀訊息」
- **只能看一次的照片或影片**：選好照片或影片之後，點輸入框上方的無限大符號，切換成「1」再傳送，對方一樣可以截圖[^ssd-signal]

### 通知顯示的內容

鎖定畫面的通知可能讓旁人不用解鎖就看到訊息內容，手機的 AI 通知摘要也會讀取內容。在「通知」>「顯示」選擇「只顯示名字」或「不顯示名字或內容」[^ssd-signal]。

### 備份

Signal 提供端對端加密的備份，開啟時會得到一組恢復金鑰。Signal 沒有這組金鑰，遺失之後就無法還原備份[^ssd-signal]，所以要存進[密碼管理器](./password-manager.md)，不要放在相簿、備忘錄或對話裡。

- **安全備份**：存在 Signal 的伺服器上，免費方案包含全部的文字訊息與最近 45 天的媒體，付費方案可以存到 100 GB 的媒體。每天備份一次，只能看一次的訊息與 24 小時內會自動銷毀的訊息不會備份
- **裝置上備份**：備份檔存在自己的裝置或外接硬碟。2026 年 9 月起 iPhone 與電腦版也可以使用，兩種備份都能在 Android、iPhone 與電腦之間還原[^signal-backup]。同一組恢復金鑰可以解開過去所有的裝置上備份，想清除舊訊息時，舊的備份檔也要一併刪除。已經接到傳喚或知道自己牽涉案件時，先不要刪除訊息與備份，先問過律師

恢復金鑰要跟密碼一樣保管，因為取得金鑰的人可以查看備份裡的歷史訊息與群組訊息，並接管帳號。FBI 與 CISA 在 2026 年 6 月公告，有人假冒通訊軟體的客服騙取這組金鑰[^ic3]。已經交出去時，照[資料交給假客服之後](#資料交給假客服之後)處理。

不使用備份時，換手機可以用 Signal 內建的裝置移轉，限同一種系統之間（iPhone 到 iPhone、Android 到 Android）。開啟備份之後，不想被安全備份收錄的對話，可以設成 24 小時以內自動銷毀[^ssd-signal]。

### 資料交給假客服之後

依交出去的資料處理，步驟整理自德國聯邦資訊安全局（BSI）與聯邦憲法保衛局的指引，以及 FBI 與 CISA 的公告[^bsi][^ic3]：

- **掃描過對方給的 QR code，或點過連結**：到「已連結的裝置」解除所有不認得的裝置，再開啟註冊鎖
- **交出驗證碼或 PIN 碼，帳號還能使用**：立刻更換 PIN 碼並開啟註冊鎖。接著保存需要的對話，再從 Signal 的設定刪除帳號，因為對方之後仍可能接管。只移除 App 沒有作用。之後重新註冊，設定新的 PIN 碼並開啟註冊鎖
- **交出驗證碼或 PIN 碼，帳號已經無法使用**：指引寫明無法取回被接管的帳號，要準備新的門號與新的 PIN 碼重新註冊
- **交出恢復金鑰**：在備份的設定裡產生新的金鑰，並檢查「已連結的裝置」。只用同一個門號重新建立帳號時，舊的金鑰仍然有效。對方已經下載的備份也無法收回，要把裡面的對話當成已經外流

以上的情況都要用電話或其他管道告訴聯絡人，請他們不要相信這個帳號傳來的訊息。帳號被接管時，再請他們封鎖舊帳號，並從所有群組移除。你管理的群組要一併重置群組連結，否則對方可以用原本的連結再加入。

### 自動金鑰驗證

2026 年 8 月起，Signal 可以自動核對一對一聊天對象的金鑰，確認同一個識別碼在整個 Signal 系統裡對應到同一把金鑰，省掉當面比對安全碼的步驟。在聯絡人的個人資料頁點「檢視安全碼」，再點「自動金鑰驗證」底下的「自動驗證」，通過時會顯示綠色勾號與「已完成加密驗證」。設定裡的說明是「啟用時，Signal 會嘗試自動驗證 1 對 1 聊天的加密」[^signal-akv]。功能要有對方的電話號碼才能使用，只透過 username 聯繫的對象仍要核對安全碼。

綠色勾號只代表號碼對應到的金鑰沒有被伺服器偷換，代表不了對方是本人。有人攔截簡訊驗證碼、調包 SIM 卡，或取得對方解鎖的手機，用同一個號碼重新註冊時，新的金鑰照正常流程登記，勾號照樣出現。真正的警訊是對話裡的安全碼變更通知，收到就停下來，換一條管道確認過再繼續談敏感的事。

群組聊天沒有自動驗證的入口。要確認群組成員的金鑰，只能對每個人各做一次一對一驗證，人數多的群組可以只逐一驗證負責決策的少數幾人，其他成員由信任的人當面介紹再拉進群組（分層的做法見 [社運行動者的數位準備](../scenarios/activist.md)）。

已連結的裝置也不在檢查範圍內，因為電腦版與 iPad 版跟手機共用同一把身分金鑰。被騙掃描惡意的連結 QR code 時，攻擊者的裝置就會連結到你的帳號，持續收到之後的訊息，連結時選擇傳送歷史訊息的話，過去的對話也會一起外流[^signal-sync]。金鑰沒有改變，所以勾號不會消失。Google 的威脅情報團隊在 2025 年 2 月記錄過把連結用的 QR code 偽裝成群組邀請的攻擊[^gtig-signal]。定期打開「已連結的裝置」，確認清單上每一項都認得，解除之前先看下方〈高風險情況的設定〉的說明。

## 高風險情況的設定

以下的設定不是每個人都需要，處境的風險比較高時再依威脅模型挑選（見 [威脅模型如何建立](../basics/threat-model.md)）[^ssd-signal]。

- **螢幕鎖定**：「隱私權」>「螢幕鎖定」，解鎖手機之後打開 Signal 還要再驗證一次
- **切換 App 時的畫面**：iPhone 在「隱私權」開啟「在應用程式切換時隱藏螢幕畫面」。Android 的對應功能是「畫面安全性功能」，開啟後也無法在自己的手機上截圖，但擋不住對方截圖
- **系統 AI 的畫面讀取**：iOS 27 上的 Signal 預設阻擋截圖，Android 偵測到 AI 助理讀取畫面時也會自動阻擋。需要截圖保存證據時，可以在 Signal 的設定裡暫時關閉，或用另一支手機拍下螢幕。macOS 27 無法阻擋，使用 Mac 電腦版時可以把 Signal 加進 Siri 的排除清單[^signal-ai]
- **連結預覽**：到「聊天」>「產生連結預覽」確認目前的狀態，不需要就關閉，新安裝的 Android 與 iPhone 版可能預設開啟[^signal-preview]。開啟時網站會知道連結被分享到 Signal，帶追蹤參數的網址還可能讓人推出你在跟誰對話
- **鍵盤**：Android 在「隱私權」可以開啟「隱私鍵盤」，降低部分鍵盤收集輸入內容的機會，但擋不住惡意鍵盤。也順便刪掉系統設定裡不再使用的第三方鍵盤
- **通話隱藏 IP 位址**：Signal 預設用點對點通話，可能讓對方取得你的 IP 位址，不在你通訊錄裡的人來電時才會改經 Signal 的伺服器轉送。「隱私權」>「進階」開啟「永遠轉發通話」，所有通話都經伺服器轉送，代價是通話品質可能下降
- **已連結的裝置**：列出連結到你帳號的電腦、平板與其他手機[^signal-linked]，定期檢查。伴侶或家人可能傷害你時，先不要解除，因為對方會發現，先讀[家暴受害者的數位準備](../scenarios/domestic-violence.md)。其他情況出現不認得的裝置時，先記下名稱與時間，再點旁邊的選單「解除連結」。已經傳過去的訊息仍可能留在那台裝置上
- **限時動態**：「動態」裡可以設定誰看得到「我的限時動態」、關閉「已瀏覽標記」，或直接「關閉限時動態」
- **變更電話號碼**：換了門號，或決定改用另一個號碼時，在「帳號」>「變更電話號碼」
- **代理伺服器**：Signal 在當地被封鎖時，可以經由志工架設的代理伺服器連線，訊息仍然端對端加密，但代理伺服器的經營者看得到你的 IP 位址。設定方式與社群自架的代理伺服器見 [Signal Proxy](./signal-proxy.md)

## 群組的建立與管理

Signal 常被用在社運、互助與工會的組織工作。大型群組如果沒有人管理，很容易混亂，也容易出現過度分享、帶來法律風險的對話[^ssd-groups]。

### 技術的限制

群組裡的任何訊息都可以被截圖轉傳，有不認識的成員時，最好假設這件事會發生。端對端加密也擋不住有人取得並解鎖成員的手機[^ssd-groups]。Signal 群組最多 1,000 人，成員多到你不認識每個人（大約 50 人以上），或群組連結公開分享之後，就把它當成社群平台，假設內容可能被轉到群組以外，包括出現在警方的卷宗裡[^ssd-groups]。

### 個人資料的檢查

所有群組的成員都看得到你的名字與照片。跟不認識的人在大群組裡，可以換成不容易辨識身分的名字與照片，這件事要在加入或建立群組之前做，之後才改的話，群組的紀錄會留下變更。也順便確認「誰可以看到我的號碼」是你要的設定[^ssd-groups]。

反過來說，別人的名字與照片也是他自己取的，不一定是本名。不確定某個成員是誰時，點他的個人資料可以看到你們還同在哪些群組[^ssd-groups]。

### 成員的邀請

- **直接加入**：點群組名稱 >「新增成員」，從聯絡人加入。用號碼或 username 一個個加，比較能確定群組裡是誰
- **群組連結**：預設關閉，管理員可以在群組設定的「群組連結」開啟，連結以 `https://signal.group` 開頭。適合印在傳單或活動上廣發，風險較高的場合用只限邀請或短期的連結，活動之間「重置連結」，第一批人加入之後就關閉。開啟「需要管理員核准」，新成員要管理員同意才能加入
- **現場建群**：在「群組連結」點分享，產生 QR code 讓現場的人掃描加入

第一次對既有的群組開啟群組連結時，先告訴成員，讓大家有機會在新成員加入前檢查自己的個人資料[^ssd-groups]。

### 權限與管理員

建立群組時，在「聊天」分頁點鉛筆圖示 >「新群組」（Android 顯示「新增群組」），選擇成員之後輸入群組名稱，並在同一個畫面設定自動銷毀訊息的時間。先決定好以下規則，比事後補救容易[^ssd-groups]：

- **自動銷毀訊息的時間**：建立群組時就設定。敏感的群組設成一天或一週，萬一有成員的手機被取得，裡面留下的訊息也比較少
- **權限**：點群組名稱 >「權限」，可以把「新增成員」、「編輯群組資訊」、「傳送訊息」設成「只有管理員」。全部設成只有管理員，就成了只能看公告的頻道，成員仍然可以按表情回應，討論另外開一個小群組
- **管理員**：超過幾個朋友的群組，至少指定一兩位信任的管理員。點成員的名字 >「設為管理員」。管理員要審核成員、處理衝突、移除成員、回答問題，工作量不小，先跟對方談好，也可以輪替
- **群組規則**：點群組名稱 >「新增群組描述…」，寫下群組的用途、截圖與轉傳的規範、出問題時找哪位管理員。釘選的訊息也會照自動銷毀的時間消失
- **成員標籤**：請成員在這個群組設定「成員標籤」，例如所屬的組織或地區，名字之外多一個辨識的線索

<figure class="setting-panel">
  <div class="setting-panel__head">Signal 群組的設定</div>
  <ul class="setting-panel__list">
    <li><span class="setting-panel__name">群組連結</span> <span class="setting-panel__path">群組名稱 › 群組連結</span> <span class="setting-panel__state setting-panel__state--default">預設：關閉</span></li>
    <li><span class="setting-panel__name">需要管理員核准</span> <span class="setting-panel__path">群組名稱 › 群組連結</span> <span class="setting-panel__state setting-panel__state--rec">建議：開啟</span></li>
    <li><span class="setting-panel__name">新增成員</span> <span class="setting-panel__path">群組名稱 › 權限</span> <span class="setting-panel__state setting-panel__state--default">可設：只有管理員</span></li>
    <li><span class="setting-panel__name">編輯群組資訊</span> <span class="setting-panel__path">群組名稱 › 權限</span> <span class="setting-panel__state setting-panel__state--default">可設：只有管理員</span></li>
    <li><span class="setting-panel__name">自動銷毀訊息</span> <span class="setting-panel__path">群組名稱 › 自動銷毀訊息</span> <span class="setting-panel__state setting-panel__state--rec">敏感群組：一天或一週</span></li>
  </ul>
  <figcaption>整理自本頁群組一節的內文，不是實際畫面。選單名稱依 Signal 的正體中文介面字串，2026 年 11 月核對。</figcaption>
</figure>

待審核的加入申請在群組設定的「要求 & 邀請」裡。Signal 不要求實名，審核新成員要自己想辦法，例如直接問對方，或請已經認識他的成員確認[^ssd-groups]。

### 成員的移除

點群組名稱 > 成員的名字 >「從群組中移除」。移除成員不會刪掉他手機上的舊訊息，改短自動銷毀的時間也不會。你自己在 24 小時內刪除自己傳的訊息，所有成員的手機上都會一起刪除。知道某位成員正在被刑事調查、或手機已經被扣押時，變更群組設定之前先諮詢律師[^ssd-groups]。

### 通知與成員辨識

- **靜音**：在聊天列表長按對話，點靜音圖示，大型群組可以先請成員這樣做
- **資料夾**：可以把對話分到不同的資料夾，例如工作、家人、社區
- **暱稱**：點聯絡人的頭像 >「暱稱」，替同名或用假名的人取一個只有你看得到的名字，也可以加備註。Signal 看不到這些資料，但手機被取得時，備註可能洩漏對方的身分，風險高時備註寫得籠統一點，或乾脆不用[^ssd-groups]

社運組織的群組設計與隔離，見 [社運行動者的數位準備](../scenarios/activist.md) 的〈群組的分層〉。

## 本頁的來源與核對

本頁合併 EFF [Surveillance Self-Defense](https://ssd.eff.org/){target="_blank"} 的兩篇指南改寫，兩篇都以 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.zh-hant){target="_blank"} 授權：

- 〈[How to: Use Signal](https://ssd.eff.org/module/how-to-use-signal){target="_blank"}〉，審閱日 2026-06-15
- 〈[Creating and Managing Signal Groups](https://ssd.eff.org/module/creating-and-managing-signal-groups){target="_blank"}〉，審閱日 2026-12-03

改寫時把兩篇的設定合併成一份清單，把原文以美國社區為例的群組管理情境改成通則，並連到文件站既有的門號、安全碼與 Signal Proxy 說明。選單名稱依 Signal 官方 Android 與 iOS 原始碼裡的正體中文介面字串，Android 的「隱私鍵盤」2026 年 12 月另外核對。備份的恢復金鑰、連結預覽的預設值、裝置上備份的支援範圍三處跟原文不同，依 FBI 與 CISA 的公告、Signal 的公告與原始碼改寫。與原文不同之處由匿名網路社群 anoni.net 負責，不代表 EFF 的立場。

〈不綁門號的註冊〉與〈自動金鑰驗證〉兩節不出自 SSD，由社群依 Signal 的公告、說明頁與原始碼整理，出處見各節的註腳。

選單名稱 2026 年 11 月核對。Signal 改版頻繁，照著做卻找不到選項，歡迎到社群的線上聊天室（[Matrix 公開 room](https://anoni.net/services/){target="_blank"}）告訴我們。

## 相關閱讀

- [匿名通訊工具比較](./messaging-comparison.md)：Signal、SimpleX、Session、Briar、Matrix 的差異
- [端對端加密的保護範圍](../basics/e2ee.md)：門號註冊、安全碼與加密備份
- [Signal Proxy](./signal-proxy.md)：Signal 被封鎖時的連線方式
- [社運行動者的數位準備](../scenarios/activist.md)：群組設計、現場通訊與裝置設定

[^ssd-signal]: [How to: Use Signal](https://ssd.eff.org/module/how-to-use-signal){target="_blank"} - EFF Surveillance Self-Defense，審閱日 2026-06-15。
[^ssd-groups]: [Creating and Managing Signal Groups](https://ssd.eff.org/module/creating-and-managing-signal-groups){target="_blank"} - EFF Surveillance Self-Defense，審閱日 2026-12-03。
[^signal-login-forum]: [Beta feedback for the upcoming Android 8.28 release](https://community.signalusers.org/t/beta-feedback-for-the-upcoming-android-8-28-release/76457){target="_blank"} - Signal Community Forum，2026-09-16 的公告與討論串。
[^signal-login-support]: [Phone Numberless Registration for Android](https://support.signal.org/hc/en-us/articles/11197884108826-Phone-Numberless-Registration-for-Android){target="_blank"} - Signal Support。
[^signal-login-server]: 付款日期以憑證到期日的形式跟帳號一起存進資料庫，見 [LoginPurchaseManager.java](https://github.com/signalapp/Signal-Server/blob/main/service/src/main/java/org/whispersystems/textsecuregcm/subscriptions/LoginPurchaseManager.java){target="_blank"} 與 [Accounts.java](https://github.com/signalapp/Signal-Server/blob/main/service/src/main/java/org/whispersystems/textsecuregcm/storage/Accounts.java){target="_blank"} - signalapp/Signal-Server，2026-09 查證。
[^signal-akv]: [Introducing Automatic Key Verification](https://signal.org/blog/automatic-key-verification/){target="_blank"} - Signal Blog，2026-08-11。設定裡的說明文字見 [values-zh-rTW/strings.xml](https://github.com/signalapp/Signal-Android/blob/main/app/src/main/res/values-zh-rTW/strings.xml){target="_blank"} 的 `preferences_automatic_key_verification_body` - Signal-Android，2026-08 查證。
[^gtig-signal]: [Signals of Trouble: Multiple Russia-Aligned Threat Actors Actively Targeting Signal Messenger](https://cloud.google.com/blog/topics/threat-intelligence/russia-targeting-signal-messenger){target="_blank"} - Google Threat Intelligence Group，2025-02-20。
[^ic3]: [Russian Intelligence Services Continue to Target Commercial Messaging Applications](https://www.ic3.gov/PSA/2026/PSA260626){target="_blank"} - FBI 與 CISA，2026-06-26。
[^signal-backup]: [Back to Backups: A Year in Review](https://signal.org/blog/backup-improvements/){target="_blank"} - Signal Blog，2026-09-28。
[^signal-sync]: [A Synchronized Start for Linked Devices](https://signal.org/blog/a-synchronized-start-for-linked-devices/){target="_blank"} - Signal Blog，2025-01-27。
[^signal-linked]: [More linked devices are on the table (and the Android tablet)](https://signal.org/blog/linked-devices-and-android-tablets/){target="_blank"} - Signal Blog，2026-08-04。
[^signal-reglock]: [StoredRegistrationLock.java](https://github.com/signalapp/Signal-Server/blob/main/service/src/main/java/org/whispersystems/textsecuregcm/auth/StoredRegistrationLock.java){target="_blank"} 的 `REGISTRATION_LOCK_EXPIRATION_DAYS` - signalapp/Signal-Server，2026-12 查證。
[^signal-login-ios]: [Beta feedback for the upcoming iOS 8.42 release](https://community.signalusers.org/t/77406){target="_blank"} - Signal Community Forum，2026-12-17 的公告。
[^signal-preview]: [SettingsValues.kt](https://github.com/signalapp/Signal-Android/blob/v8.39.5/app/src/main/java/org/thoughtcrime/securesms/keyvalue/SettingsValues.kt){target="_blank"} 與 [LinkPreviewSettingStore.swift](https://github.com/signalapp/Signal-iOS/blob/main/SignalServiceKit/Messages/Interactions/LinkPreview/Manager/LinkPreviewSettingStore.swift){target="_blank"} - Signal-Android 與 Signal-iOS，2026-12 查證，沒有在實機上確認。
[^signal-ai]: [Signal is Serious About Protecting Your Privacy](https://signal.org/blog/protecting-your-privacy/){target="_blank"} - Signal Blog，2026-11-20。
[^bsi]: [Handlungsleitfaden bei Phishing über den Signal Support](https://www.bsi.bund.de/dok/phishing-signal-support){target="_blank"} - 德國 BSI 與聯邦憲法保衛局（BfV），德文，查證日 2026-12。

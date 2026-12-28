---
title: 郵件別名怎麼用，以及它把信任交給誰
description: 轉寄別名、自有網域 catch-all 與加號子地址的差別，別名在什麼場合有效、什麼場合接不上，以及台灣的實際情境。
icon: material/email-multiple-outline
---

# :material-email-multiple-outline: 郵件別名怎麼用，以及它把信任交給誰

「每個身分要有自己的 email」是 [怎麼維持多個網路身分](../basics/multiple-identities.md) 的第一條要求，照字面執行會卡住，五個身分代表五個信箱、五組密碼、五組兩階段驗證，多數人開到第三個就放棄。郵件別名把要求降到可執行的程度，一個信箱底下產生任意多個對外地址，每個服務給一個，需要時單獨關掉。代價是往來紀錄集中到轉寄商手上。

別名處理的是同一個地址在多個服務之間被串連，以及外洩之後查不出責任方。收件匣已經被詐騙信與釣魚信淹沒的話，別名幫不上忙，換一個地址也躲不掉已經流出去的名單，辨識與處置的做法在 [一般人平常該做到什麼](../scenarios/everyday-baseline.md)。挑之前可以先看 [威脅模型如何建立](../basics/threat-model.md)，確認自己在抗誰。

!!! tip "時間有限的話，先看這幾點"

    - 一個信箱底下產生多個對外地址，每個服務給一個。外洩時看寄件地址就知道是哪一家流出去的
    - 加號子地址（`you+shop@gmail.com`）擋不住任何人，把加號後面刪掉就還原成本尊
    - 轉寄服務把往來紀錄集中到一家業者手上，信任的總量沒有變少，換了受託對象
    - 自有網域的 catch-all 門檻最高，而且網域註冊資料可能公開，真名會跟所有別名連在一起
    - 銀行、券商、政府這類已經掌握你實名資料的服務，別名換不到身分隔離

## 別名運作起來是什麼樣子

你想訂某個環境團體的電子報，表單要填 email。你到轉寄服務按一下產生，取得 `amaze-gem-spider@duck.com`，填進表單送出。

對方的名單裡從此只有 `amaze-gem-spider@duck.com`，你真正的 `wang.xiaoming@gmail.com` 沒有出現過。電子報寄出來之後由轉寄服務接收，再原封轉進你平常的 Gmail 收件匣。你在同一個 App 裡讀信，不必多開一個信箱、不必記第二組密碼。

半年後，寄到 `amaze-gem-spider@duck.com` 的健身房廣告與投資詐騙信開始出現。地址只給過那個團體，你當下就知道名單從哪裡流出去。

你到轉寄服務的後台把它關掉。之後寄到該地址的信不會再進到收件匣，依服務不同，有的直接丟棄，有的退回給寄件人。整個過程不必聯絡任何人、不必找退訂連結、不必刪掉在該團體的帳號，而你的 Gmail 地址從頭到尾沒有離開自己手上。

要主動回信給該團體會多一道手續，見後面的「別名接不上的場合」。

## 別名解決的三件事

### 減少服務之間的比對支點

[社群平台怎麼收集你的資料](../basics/platform-tracking.md) 裡列了一項擋不掉的比對，平台之間靠 email 與手機號互相對照，把你在不同服務的帳號串成同一個人。二十家服務收到二十個不同地址之後，email 這條線就對不起來了。手機號、[裝置與瀏覽器指紋](../basics/browser-fingerprinting.md)、通訊錄上傳仍然存在，別名只處理其中一條。

### 外洩可以指名道姓

[一般人平常該做到什麼](../scenarios/everyday-baseline.md) 的第一步是到 [Have I Been Pwned](https://haveibeenpwned.com/){target="_blank"} 查自己被哪幾次外洩波及。查得到事件，查不到是誰把地址流出去的。

博客來、全聯 App、健身房會員各給一個別名，之後收到一封假冒某品牌、內容卻精準對得上你姓名與消費紀錄的詐騙信，看寄件地址就知道名單是哪一家流出去的，不必等對方自己公告。

### 撤銷不需要對方配合

關掉一個別名不必經過服務商同意，也不會通知對方。退訂鈕失效、客服不回、帳號刪不掉的時候，關別名是你單方面就能完成的動作。

報名一場活動之後被加進主辦方的長期電子報，信末的退訂連結卻指回一個要先註冊帳號才能操作的後台，關掉當初給出去的別名比走完對方的流程快得多。

## 三種做法

技術門檻差很多。轉寄服務與信箱內建的別名註冊完就能用，自有網域那一種需要你能自己登入網域註冊商的後台改設定。

不想讀完整個取捨空間的話，照這四行挑：

- 只想少收垃圾信、少被資料仲介串連，用轉寄服務，免費額度就夠
- 已經有 Proton、Fastmail 或 iCloud+ 帳號，先用它內建的，不必多開一家
- 要經營好幾年、不願意受制於某一家業者，而且你管得動 DNS，用自有網域
- 要對外公開一個窗口讓陌生人寫信進來，先看 [記者保護消息來源](../scenarios/journalist.md)，別名在該用途上只是墊底選項

### 轉寄服務

由第三方營運。你在它的介面產生別名，別人寄到別名的信由它轉進你原本的信箱，你的真實地址不會出現在對方手上。

| 服務 | 免費額度 | 付費方案 | 加密轉寄 | 營運者與管轄地 |
|---|---|---|---|---|
| [DuckDuckGo Email Protection](https://duckduckgo.com/email/){target="_blank"} | 不限數量，地址在 `@duck.com` | 沒有付費方案 | 沒有，改以不保存信件與標頭的聲明代替[^ddg-privacy] | DuckDuckGo，美國 |
| [SimpleLogin](https://simplelogin.io/){target="_blank"} | 10 個別名、1 個收件信箱 | 解鎖無限別名、自有網域、catch-all[^sl-pricing] | 付費方案支援 PGP | Proton，瑞士 |
| [addy.io](https://addy.io/){target="_blank"} | 自己子網域上的別名不限數量，共用網域的隨機別名 10 個，每月 10 MB 轉寄流量，不能用別名回信[^addy-faq] | 分 Lite 與 Pro 兩級，額度見官網 | 所有方案都支援[^addy-faq] | 準據法英格蘭與威爾斯，伺服器在荷蘭[^addy-legal] |
| [Firefox Relay](https://relay.firefox.com/){target="_blank"} | 5 個遮罩地址，不能用別名回信[^relay-faq] | 分兩級，低階給無限遮罩與自訂子網域，高階再加號碼遮罩。供應範圍 34 個國家與地區，不含台灣[^relay] | 沒有 | Mozilla，美國 |
| Apple Hide My Email | 沒有，需要 iCloud+ 訂閱 | 隨 iCloud+ 提供[^apple-hme] | 沒有 | Apple，美國 |

免費額度夠不夠用，DuckDuckGo 不限數量，addy.io 只限制共用網域的別名，其餘是 5 到 10 個。addy.io 自己子網域上的別名都帶著同一個使用者名稱，彼此可以連在一起，需要隔離身分時改用共用網域。要不要加密轉寄，addy.io 免費方案就有，SimpleLogin 要付費，其餘三家沒有。受託對象落在哪一國，擔心對手走司法途徑調資料的話，這一欄比價格重要。

DuckDuckGo 另外會移除信件裡的追蹤像素，也就是嵌在信裡的一張看不見的圖片，用來回報你有沒有打開信件。addy.io 官方聲明裡「不留存」的對象是信件內容，轉寄服務要運作就得知道哪個別名收到誰寄來的信，收發紀錄那一層的保留期間要另外看隱私政策。addy.io 也能自架，前提是你維護得動一台裝了 Postfix（處理收發信的伺服器軟體）的機器，官方另提供 Docker 容器版本，沒有伺服器經驗就用官方託管的版本，功能一樣。

Apple 的 Hide My Email 整合在 Safari 的表單自動填入、Mail 與「用 Apple 帳號登入」的流程裡，五家裡操作最順。代價是把身分綁在 Apple ID 底下，[怎麼維持多個網路身分](../basics/multiple-identities.md) 裡對第三方登入按鈕的警告同樣適用。

### 自有網域的 catch-all

三種做法裡門檻最高的一種，需要你能登入網域註冊商的後台修改 DNS 設定。沒有操作過的話跳過本節，前兩種已經夠用。

做法是自己註冊一個網域，把寄給該網域的信件全部收進同一個信箱，這種全部照收的設定叫 catch-all。地址隨手編，`bank@example.com`、`shop@example.com` 不必事先建立就直接生效。

好處是不依賴任何轉寄商，對方停止營運或封鎖你的帳號都不會讓你失去全部地址。換信箱服務時，到當初買網域的平台的 DNS 設定頁面，把 MX 紀錄（指定某個網域的信要送去哪台伺服器的一項設定）改指向新服務就完成搬家。

catch-all 對還沒被使用的地址一律照收，機器人隨機猜測的地址寄來的信會全數落地，垃圾信量通常比原本的信箱高出一截。原本的困擾就是收件匣太吵的話，catch-all 會讓情況變糟。

網域註冊資料（WHOIS）裡有註冊人的姓名、地址與聯絡信箱，公開多少依網域種類與註冊商而不同。`.tw` 的聯絡資訊從 2023 年起預設不公開[^twnic-whois]，`.com` 這類網域則由註冊商依規定與法律決定是否遮蔽[^icann-rdds]。註冊之後先查一次自己的網域，仍然顯示姓名的話，開啟註冊商的隱私保護再開始使用。註冊商一定持有真實資料，依法調閱時仍會交出。

同一個網域底下的別名彼此可連。`bank@example.com` 與 `dating@example.com` 共用一個網域，看到其中一個的人就知道另一個存在，加上公開的註冊資料與有服務專門保存的網域設定變更歷史，整組地址可以連回同一個人。抗垃圾信與外洩溯源時無所謂，做身分隔離時會直接毀掉隔離。[怎麼維持多個網路身分](../basics/multiple-identities.md) 的次要層要用自有網域的話，網域必須另外註冊、註冊人資料獨立、且不與長期層共用。

### 信箱服務內建的別名

信箱或密碼管理器本身就附別名功能，例如 Fastmail 的 Masked Email、Proton Pass 內建的別名（底層即 SimpleLogin）與 iCloud+ 的 Hide My Email。設定成本最低，代價是別名與該服務綁在一起，離開時別名一併消失。

### 三種做法的取捨

| 面向 | 轉寄服務 | 自有網域 catch-all | 信箱內建 |
|---|---|---|---|
| 起步成本 | 註冊即用 | 買網域、改 DNS 設定 | 已有帳號就能用 |
| 誰看得到往來紀錄 | 轉寄商 | 你的信箱服務商 | 信箱服務商 |
| 搬家難度 | 換轉寄商等於換掉所有地址 | 改 MX 指向新服務 | 別名跟著帳號一起消失 |
| 被服務商擋掉 | 常見，共用網域被個別網站誤判 | 少見 | 視網域而定 |
| 別名彼此可連 | 隨機字串產生時不易連 | 同網域，可連 | 視產生方式而定 |
| 註冊資料是否公開 | 否 | 依網域種類與註冊商而不同，註冊後先查一次 | 否 |
| 適合 | 一般日常帳號隔離 | 長期經營且能管 DNS 的人 | 已在該生態系內的使用者 |

## 加號子地址擋不住任何人

`you+shop@gmail.com` 常被當成免費的別名，實際上防護力接近零。在郵件規格裡，加號後面那一段本來就是可有可無的備註，前面那一段才是真正的帳號[^rfc5233]。任何取得地址的人把加號後面刪掉，就還原出本尊 `you@gmail.com`。

你在蝦皮用 `you+shopee@gmail.com` 註冊，蝦皮的會員名單外洩後被整理轉賣，取得名單的人刪掉 `+shopee` 就得到你的正式地址。會賣名單與會被入侵的對象，正好是最有動機去刪的一方。

加號子地址適合的用途是收件分類與規則設定，把訂閱信自動歸檔進資料夾。拿它做身分隔離無效，[怎麼維持多個網路身分](../basics/multiple-identities.md) 那套分層需求它一項都滿足不了。

## 別名把往來紀錄集中到一家

改用轉寄之後，二十家服務各自只留下你的一個別名，轉寄商的紀錄裡有全部二十家、每封信什麼時候到、以及沒有加密時的信件內容。信任的總量沒有變少，換了受託對象。

要壓縮轉寄商看得到的範圍，有幾種做法。addy.io 全方案與 SimpleLogin 付費方案支援用你自己的 PGP 公鑰加密轉寄內容，轉寄商就讀不到內文。前提是你已經有一組自己的 PGP 金鑰對並且保管得住私鑰（產生金鑰的步驟見 [PGP 加密郵件入門](./pgp.md)）。不想管理金鑰的話，改從司法管轄地與服務商的留存政策去挑，門檻低很多。收發雙方、時間與信件大小仍然留在轉寄商手上，[Metadata 是什麼](../basics/metadata.md) 描述的外圍資訊照樣完整。DuckDuckGo 的說明頁寫的是連標頭都不保存，你信不信任那份聲明是另一回事。自架 addy.io 把受託對象換成你自己，代價寫在前面那一節。

受託對象落在哪個司法管轄地也要算進去，前面表格最後一欄就是這一項。對手要透過司法途徑向轉寄商調資料時，走哪一國的程序、需要多久、你會不會被告知，都取決於受託對象落在哪一國。

選擇之前先問自己抗的是誰。抗資料仲介與垃圾信，轉寄服務綽綽有餘。抗有能力對轉寄商調資料的對手，加密轉寄或自架才有意義，[威脅模型如何建立](../basics/threat-model.md) 有判斷流程。

### 別人主動寫信進來時，暴露的是對方

上面談的都是你去註冊服務時留下什麼。把別名當成公開的聯絡窗口、讓陌生人主動寫信進來，暴露的對象就換成寄信的那一方。轉寄商收到的是對方的原始寄件地址、寄信時間與來源 IP，你這端的別名反而是被保護的一邊。

替二十個消息來源各建一個別名也解決不了問題，因為二十個別名全部指向同一個信箱，轉寄商的紀錄看得出它們屬於同一個人。轉寄商被要求交出資料或本身遭到入侵時，二十個來源的關聯性會一次暴露給同一個對象。

需要對外掛一個公開收件窗口的話，郵件別名的位置比直接給主信箱好，比專為此設計的管道差。完整取捨見 [記者保護消息來源](../scenarios/journalist.md)，該篇有 SecureDrop、Signal、Tor 上的隱蔽收件箱與 PGP 四種入口的比較，也有消息來源不熟工具時的處理方式。

## 別名接不上的場合

- **需要驗證身分的服務**：銀行、券商、電信、政府系統本來就掌握你的身分證字號與手機號（金融業把這套查驗稱為 KYC，認識你的客戶），別名在這些地方換不到身分隔離，頂多幫你抓出外洩是從哪一家來的
- **有強制力的對手**：法院命令、檢警調查或公司內部調查可以直接向轉寄商索取資料，別名擋不住。要看的是轉寄商在哪個司法管轄地、有沒有開加密轉寄，見上一節
- **被服務商擋掉**：轉寄服務的共用網域常被誤判為拋棄式信箱。SimpleLogin 為此設了回報管道，收到回報後逐一與網站聯繫要求解除封鎖，官方文件裡寫的繞法是改用自己的子網域或自有網域[^sl-block]。主流的 `disposable-email-domains` 封鎖清單有意區隔兩者，收錄的 8,347 個網域裡（2026-08-24 查）不含 `duck.com`、`addy.io`、`mozmail.com` 等轉寄網域。該專案要求提交者附上「該網域可產生拋棄式地址」的截圖才收[^ded]。擋人的是各家自訂的規則，不是這份公開清單
- **回信路徑**：SimpleLogin、DuckDuckGo 與 Apple 轉寄進來的信可以直接按回覆，對方看到的是別名[^reply]。addy.io 的免費方案無法用別名回信，信不會送達[^addy-faq]。Firefox Relay 只有付費方案可以回信，而且回覆時加上副本或密件副本會露出真實地址[^relay-faq]。從自己的信箱另外寫一封新信給對方，不管用哪一家都會露出真實地址，要主動寄信時，先到轉寄商的別名管理頁面取得代寄地址（reverse-alias）
- **帳號救援**：拿別名當救援信箱的服務，別名一關就救不回帳號。關閉之前先確認沒有服務依賴它
- **轉寄商本身的存續**：服務停止營運或封鎖你的帳號時，共用網域的地址全部失效。長期經營的身分放自有網域比較安全

## 台灣的幾個實際情境

電子發票手機條碼申請時要填手機號與 email 兩項，email 收驗證信[^einvoice]。手機號在台灣已經實名，別名在這裡換不到身分隔離，換到的是財政部系統外洩時你知道是它流出去的。對方已經握有你的實名資料，別名剩下的價值就是溯源。

依《個人資料保護法》第 3 條，你可以向業者查詢、更正，並要求刪除自己的資料[^pdpa]。2025 年的修正條文還沒有指定施行日期，獨立的主管機關也還沒有成立（見社群首頁的 [台灣個資法 2025 修法](https://anoni.net/join/privacy-guide/pdpa/){target="_blank"}）。要行使這些權利，前提是知道該找哪一家業者。別名把「我的地址不知道被誰賣了」變成「這個地址只給過某某公司」，是行使權利時拿得出來的具體事證。

電商、外送、購票、健身房會員這類會發促銷信也會外洩的服務，每家一個別名收益最高。銀行、券商、報稅、健保這類需要長期穩定且不能失聯的服務，用本尊地址，別為了隔離讓自己收不到重要通知。

## 已經在用 Proton Mail 的話

手上已經有 Proton 帳號的話，不必再去註冊一家轉寄服務，多一家等於多一個受託對象。Proton 的別名額度按方案切得很細。

| 方案 | hide-my-email 別名 | 說明 |
|---|---|---|
| Proton Free | 10 個 | 帳號本來就附 Proton Pass，不必另外註冊[^proton-alias] |
| Mail Plus | 10 個 | 與免費版相同。買它換到的是信箱地址數與自有網域，別名數量原地不動[^proton-plans] |
| Proton Unlimited | 無限 | 單獨訂閱 Pass Plus 也是無限 |
| Mail Essentials（商務入門） | 沒有 | 不含 Proton Pass，等於不含別名[^proton-business] |
| Workspace Standard 以上 | 無限 | 加購 Pass for Business（最低 3 席）也可以 |

開別名的位置在 Proton Mail 網頁版右側的 Security Center（盾牌圖示），或 Proton Pass 的 App 與瀏覽器擴充功能，兩邊共用同一份額度，底層就是前面提過的 SimpleLogin。

加號子地址在所有方案都能用，而且不佔那 10 個額度。前面說過它擋不住任何人，拿來做收件分類仍然有效，可以跟別名並用，別名給會外流的對象，加號地址給只需要分流歸檔的內部用途。

付費方案配上自有網域之後可以設 catch-all，免費版不行[^proton-catchall]，代價與前面寫過的一樣。

既有的獨立 SimpleLogin 帳號可以連結到 Proton 帳號。訂閱屬於 Unlimited、Proton for Business、Family 這幾種的話，連結後會自動升級成 SimpleLogin Premium，含無限別名、最多 5 個 catch-all 子網域與 PGP 加密轉寄。原本另外付費訂閱過的人記得取消，避免重複扣款[^proton-simplelogin]。

### 商務方案最容易誤判的一點

Mail Essentials 那一列最容易被誤判。組織升上商務方案之後，成員能用的別名還是各自免費帳號附帶的那 10 個，組織層級沒有任何整合管理。要在組織層級取得別名，路徑是 Workspace Standard 以上的整套方案，或加購 Pass for Business。

Proton 有非營利組織折扣，涵蓋 Mail、Drive、VPN、Pass 的商務版。官方頁面只寫「registered nonprofit organizations with proper documentation」，沒有指名國家、沒有指定認證機構、也沒有公布折扣幅度，全部要聯絡業務才拿得到報價[^proton-nonprofit]。立案國別會不會影響資格，公開資訊答不出來。折扣影響的是價格，不改變別名功能的規則。

### 多人共用與人員流動

組織如果是全體共用一組帳密，10 個別名會全部掛在同一組帳號上，沒有分權限機制，交接的風險等同交接整個信箱。

用 Pass for Business 的組織要注意金庫歸屬。共享金庫的擁有者刪除自己的 Proton 帳號時，該金庫連同裡面所有項目一併刪除，被分享的人也拿不回來[^proton-vault]。官方文件沒有寫明成員被管理員移除帳號時，他個人金庫裡建的別名會怎麼處理。組織共用用途的別名一律建在共享金庫，導入前先實測一次離職流程。

## 撤銷一個別名的流程

底下的流程針對某個服務的通知信箱，不涵蓋你長期對外公開的主要地址。已經印在名片、網站與報名表單上多年的組織聯絡信箱，換掉的成本落在找不到你的人身上，屬於改變對外聯絡方式，要另外規劃公告與並行期，別套用底下的步驟。

順序錯了會把自己鎖在門外：

1. 先查有沒有其他服務拿它當救援信箱或兩階段驗證的備援管道。查法是在信箱裡搜尋這個地址收過的驗證信與密碼重設信，寄件方就是依賴它的服務，逐一登入把聯絡地址換掉
2. 到該服務把帳號地址改成新別名，完成驗證信確認新地址真的收得到
3. 回轉寄商把舊別名設成停用，不要刪除。停用的別名可以隨時重新開啟，刪除之後多半無法復原[^alias-delete]，日後才發現有服務依賴它就來不及了
4. 自有網域的話，到信箱服務的收件規則設定加一條把該地址丟進垃圾桶，catch-all 不會因為你不再使用就停止接收

[家暴倖存者的數位準備](../scenarios/domestic-violence.md) 描述的離開後重建身分，用得上同一套流程。停用別名時，服務不會主動通知對方。之後的信件有的服務直接丟棄，有的會退信，對方收到退信就可能察覺你更換了地址，所以停用的時機要跟其他更動一起排進安全計畫。

## 怎麼開始

不必一次處理完所有帳號。先開一個轉寄服務的帳號，門檻最低的是 DuckDuckGo Email Protection，免費、數量不限、不需要填付款資訊。接著挑一家最常寄促銷信的電商，把帳號的通知信箱換成新產生的別名，觀察兩週。

習慣之後照 [一般人平常該做到什麼](../scenarios/everyday-baseline.md) 的順序，趁密碼管理器逐站更換密碼時順手把地址一起換掉。

產生別名的部分可以交給密碼管理器。開源密碼管理器 Bitwarden 的使用者名稱產生器內建六家轉寄服務的整合[^bw-gen]，SimpleLogin、addy.io、Firefox Relay、Fastmail、Forward Email、DuckDuckGo 都在裡面。清單裡的 Forward Email 是另一家開源轉寄服務，前面沒有單獨介紹。

設定時要先到轉寄服務的帳號設定頁面，找「API」或「開發者」分類產生一組金鑰，貼進 Bitwarden。之後新增登入項目時就能直接產生別名並存進金庫。

金庫本身要備份好。別名散在各處而你只記得幾個的狀況下，金庫是唯一一份記錄哪個地址對應哪個服務的完整索引，備份與復原的具體做法見 [密碼管理器入門](./password-manager.md) 的「備援與恢復策略」一節。

## :material-chat-question: 一同瞭解

<div class="grid cards" markdown>

- [:material-chat-question: 威脅模型如何建立](../basics/threat-model.md)
- [:material-account-multiple-outline: 怎麼維持多個網路身分](../basics/multiple-identities.md)
- [:material-chat-question: Metadata 是什麼](../basics/metadata.md)
- [:material-key-variant: 密碼管理器入門](./password-manager.md)
- [:material-shield-account-outline: 社群平台怎麼收集你的資料](../basics/platform-tracking.md)
- [:material-newspaper-variant-outline: 記者保護消息來源](../scenarios/journalist.md)

</div>

## :fontawesome-solid-diagram-project: 下一步可參與的專案

<div class="grid cards" markdown>

- [:material-shield-lock-outline: 個人隱私指引研究專題](https://anoni.net/join/privacy-guide/){target="_blank"}
- [:material-lifebuoy: 緊急求救](../help/index.md)
- [:material-translate-variant: 中文化與文件翻譯](https://anoni.net/join/i18n/){target="_blank"}

</div>

[^sl-pricing]: [SimpleLogin Pricing](https://simplelogin.io/pricing/){target="_blank"} - 免費與付費方案的別名數、信箱數、自有網域與 PGP 支援範圍在此頁。營運者 Proton 登記在瑞士，寫在 [SimpleLogin 首頁](https://simplelogin.io/){target="_blank"}。
[^addy-faq]: [addy.io FAQ](https://addy.io/faq/){target="_blank"} - GPG 加密轉寄的方案範圍、自架所需的 Postfix 設定與信件留存政策在此頁。方案限額見 [addy.io 首頁](https://addy.io/){target="_blank"}。
[^addy-legal]: [addy.io Terms](https://addy.io/terms/){target="_blank"} 與 [Privacy](https://addy.io/privacy/){target="_blank"} - 準據法為英格蘭與威爾斯法律，資料存放於荷蘭的伺服器，兩項分別寫在這兩頁。
[^relay]: [Firefox Relay](https://relay.firefox.com/){target="_blank"} - Mozilla，免費方案 5 個遮罩、付費兩級的功能差異與 34 個供應國家與地區的清單在此頁。
[^ddg-privacy]: [Does DuckDuckGo save my email messages?](https://duckduckgo.com/duckduckgo-help-pages/email-protection/privacy/does-duckduckgo-save-my-messages){target="_blank"} - DuckDuckGo 說明頁，不保存信件與標頭的說明在此頁。地址型態見 [Duck Addresses](https://duckduckgo.com/duckduckgo-help-pages/email-protection/duck-addresses){target="_blank"}。
[^apple-hme]: [Set up and use Hide My Email in iCloud+](https://support.apple.com/guide/icloud/set-up-hide-my-email-mm9d9012c9e8/icloud){target="_blank"} - Apple Support，需要 iCloud+ 訂閱與可產生地址的位置在此頁。
[^rfc5233]: [RFC 5233: Sieve Email Filtering: Subaddress Extension](https://www.rfc-editor.org/rfc/rfc5233.html){target="_blank"} - IETF 的郵件規格文件，把加號前的部分定名為 user、加號後的部分定名為 detail。
[^sl-block]: [Report blocking website](https://simplelogin.io/docs/report-blocking-website/){target="_blank"} - SimpleLogin 文件，回報流程與改用自有網域的建議在此頁。
[^ded]: [disposable-email-domains](https://github.com/disposable-email-domains/disposable-email-domains){target="_blank"} - 社群維護的拋棄式信箱網域清單，提交新網域需附上可產生拋棄式地址的截圖。
[^einvoice]: [手機條碼申請](https://www.einvoice.nat.gov.tw/accounts/signup/mw){target="_blank"} - 財政部電子發票整合服務平台，手機號與 email 兩項驗證流程在此頁。
[^proton-alias]: [Hide-my-email aliases](https://proton.me/support/pass-email-alias){target="_blank"} - Proton 支援文件，免費方案與 Mail Plus 各 10 個、Pass Plus 與 Unlimited 無限，以及建立別名的介面位置在此頁。
[^proton-plans]: [Proton plans](https://proton.me/support/proton-plans){target="_blank"} - Proton 支援文件的方案對照表，各方案的信箱地址數與 hide-my-email 額度在此頁。
[^proton-catchall]: [Catch-all addresses](https://proton.me/support/catch-all){target="_blank"} - Proton 支援文件，catch-all 需搭配自有網域且限付費方案。
[^proton-business]: [Proton for Business](https://proton.me/support/proton-for-business){target="_blank"} - Proton 支援文件，Mail Essentials 的地址數與自有網域數，以及 Proton Pass 只在 Workspace 與 Pass for Business 方案的分野在此頁。
[^proton-simplelogin]: [Link your SimpleLogin account to your Proton Account](https://proton.me/support/link-simplelogin-account-proton-account){target="_blank"} - Proton 支援文件，自動升級的方案清單、SimpleLogin Premium 的內容與重複扣款提醒在此頁。
[^proton-nonprofit]: [Nonprofit discount](https://proton.me/business/nonprofit-discount){target="_blank"} - Proton 商務方案的非營利折扣頁，資格敘述與需聯絡業務取得報價在此頁。
[^proton-vault]: [Share vaults in Proton Pass](https://proton.me/support/pass-browser-share){target="_blank"} - Proton 支援文件，共享金庫擁有者刪除帳號會連帶刪除整個金庫的說明在此頁。
[^bw-gen]: [Username Generator](https://bitwarden.com/help/generator/){target="_blank"} - Bitwarden 說明文件，六家轉寄服務的整合清單在此頁。
[^relay-faq]: [Firefox Relay FAQ](https://relay.firefox.com/faq/){target="_blank"} - Mozilla，回信限制與副本的說明，查證日 2026-12。
[^reply]: [SimpleLogin FAQ](https://simplelogin.io/faq/){target="_blank"}、[DuckDuckGo 的回信說明](https://duckduckgo.com/duckduckgo-help-pages/email-protection/duck-addresses/how-do-i-reply-from-my-duck-address){target="_blank"}與 [Apple 的隱藏電子郵件說明](https://support.apple.com/guide/icloud/what-you-can-do-with-icloud-and-hide-my-email-mme38e1602db/icloud){target="_blank"}，查證日 2026-12。
[^twnic-whois]: [網域名稱聯絡資訊預設不揭露的公告](https://twnic.tw/dnservice/policy/contents.php?id=20&lang=zh-tw){target="_blank"} - TWNIC。
[^icann-rdds]: [Registration Data Policy](https://www.icann.org/en/contracted-parties/consensus-policies/registration-data-policy){target="_blank"} - ICANN。
[^pdpa]: [個人資料保護法](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=I0050021){target="_blank"} - 全國法規資料庫，查證日 2026-12。
[^alias-delete]: [Delete an alias](https://simplelogin.io/docs/getting-started/delete-alias/){target="_blank"} - SimpleLogin，刪除之後同一個地址不能再使用。

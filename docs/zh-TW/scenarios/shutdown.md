---
title: 網路中斷時的準備與應對
description: 網路變慢、特定服務被封鎖、整個地區斷網與停電，各要如何判斷、還能使用什麼。包含斷網之前的準備、不經過網際網路的聯絡方式、斷網期間交換檔案的工具，以及恢復連線時先做的事。
icon: material/lan-disconnect
---

# :material-lan-disconnect: 網路中斷時的準備與應對

手機顯示有訊號，訊息卻無法送出時，先判斷是哪一種中斷，因為只有一個 App 被封鎖與整個地區斷網，可用的辦法完全不同。斷網之後就無法下載工具或查詢電話，所以多數的準備要在有網路的時候完成。

!!! tip "時間有限時的重點"

    - [把這個站存進裝置](../offline.md)，斷網時仍可以閱讀
    - 確認備份在沒有網路時可以開啟，特別是加密的備份
    - 跟三到五個必須聯絡上的人約好不經過網際網路的聯絡方式，以及見面的地點與時段（見[親友與夥伴的聯絡約定](../tools/contact-plan.md)）
    - 把重要的電話抄在紙上，並備好行動電源

## 中斷的等級 { #四種等級 }

| 等級 | 如何判斷 | 仍可使用 | 不要做的事 |
|---|---|---|---|
| <span class="moved-anchor" id="第一級降速與間歇中斷"></span>一、變慢或時斷時續 | 可以傳送文字，照片與影片失敗 | 文字訊息，大檔案延後再傳 | 反覆重開機或重裝 App |
| <span class="moved-anchor" id="第二級特定服務被擋"></span>二、特定服務被封鎖 | 同一條網路上，其他網站可以開啟 | 沒有被封鎖的服務、VPN 或 Tor | 因為一個 App 無法開啟，就當成全面斷網 |
| <span class="moved-anchor" id="第三級區域全斷"></span>三、整個地區斷網 | 行動網路與 Wi-Fi 都無法連線，旁邊的人也一樣 | 已經存好的內容、藍牙與區域網路、當面傳遞，一般電話與簡訊可能還能使用 | 一直重試，消耗電力 |
| <span class="moved-anchor" id="第四級連電力一起中斷"></span>四、同時停電 | 周圍也沒有電 | 電池剩下的時間、紙本與約好的見面 | 把電力用在不急的事 |

懷疑是第二級時，先開啟兩三個不同的網站確認，再到 OONI Explorer 查同一地區的近期量測（見[封鎖的確認方式](../basics/network-censorship.md#封鎖的確認方式)）。被封鎖時可以使用的工具，見[網路封鎖的手法與繞過方式](../basics/network-censorship.md)。

身邊沒有人可以問時，用自己的手機依序嘗試：

1. 關閉 VPN 與 Wi-Fi，只用行動網路開啟兩三個平常沒看過的網站，再反過來只用 Wi-Fi。看過的網站可能已經存在裝置裡，不能用來判斷
2. 兩邊都無法連線時，中斷的範圍可能比單一線路大。寬頻與手機屬於同一家業者的話，也可能只有那家業者故障
3. 撥一通電話。可以接通就先用電話與簡訊聯絡，簡訊要等對方回覆才能確定送達，iPhone 的 iMessage 需要網路，不算簡訊
4. 電話也打不通時，換一個號碼再試，仍然不通就照約好的地點與時段見面

手機的訊號格數只表示收訊強弱，不代表基地台後面的網路正常。

## 中斷之前的準備 { #中斷之前要完成的 }

- <span class="moved-anchor" id="裝置上要先有的東西"></span>**離線的內容**：存好[這個站](../offline.md)、所在地區的離線地圖，以及常用的參考資料。通訊錄只存在雲端的話，把重要的號碼抄在紙上
- **連線與通訊工具**：VPN 與 Tor Browser 在部分地區有法律風險，先看[繞過工具本身的風險](../basics/network-censorship.md#繞過工具本身的風險)，再裝好需要的工具並試用一次，Briar 也一樣要事先安裝
- **交換檔案的工具**：到[離線閱讀](../offline.md)勾選本機檔案加密、檔案 metadata 清除器與截圖遮蔽，這三頁不會自動存進裝置。需要的情境頁也一併勾選，再關閉網路試用一次
- <span class="moved-anchor" id="備份要離線也拿得到"></span>**備份**：至少留一份在電腦或外接硬碟。關閉網路之後實際開啟一次，因為有些服務要連線驗證才能解密。用[本機檔案加密](../utils/age.md)加密的檔案可以離線解開，前提是那一頁已經存進裝置，密碼也另外記好
- <span class="moved-anchor" id="電力"></span>**電力**：備好充飽的行動電源、車用充電器與使用電池的收音機，並先打聽附近哪些地方停電時仍有電。收音機只能收聽消息，不能用來聯絡
- <span class="moved-anchor" id="同住的人要先分工"></span>**同住的人**：先談好誰去接小孩與長輩、接不到時在哪裡等。家裡有插電的醫療設備、要冷藏的藥，或行動不便的人時，先問醫院或設備廠商停電時的做法，並決定何時換地方
- **家裡的紙本**：緊急聯絡人、藥名與劑量，以及證件收在哪裡，寫在紙上放在固定的位置，讓同住的人都知道

## 跟人事先約好的事

先照[親友與夥伴的聯絡約定](../tools/contact-plan.md)談好對象、內容、確認本人的方式與紙本的保管，再補上斷網時的部分：

- <span class="moved-anchor" id="一要談好的六件事"></span>**見面的時段**：寫清楚每天幾點、在哪裡、等多久，以及沒有等到時隔天是否再去
- **等多久才開始找人**：有約好見面的，從對方第一次沒有在約好的時段出現開始計算。沒有約見面的，才從恢復連線之後開始計算，因為斷網時經常無法報平安
- <span class="moved-anchor" id="五談好之後還有三步"></span>**見面的地點**：晚上與假日各走一次，並假設電梯與大眾運輸都停駛。示威現場的人不要固定在同一個地點會合，以免成為目標
- <span class="moved-anchor" id="四寫下來的取捨"></span>**紙本**：寫下求救暗語以外的約定，手機沒電時仍可以查看。可能被搜身的人，身上只寫代號與電話，見面的地點與時段記在腦中（見[紙本的保管](../tools/contact-plan.md#紙本的保管)）

### 備援的聯絡方式 { #二備援管道要走不同的路 }

兩個通訊 App 不能互為備援，因為斷網時會一起失效。每一種備援失效的情況不同，至少選一種不經過網際網路的：

| 方式 | 要留意 |
|---|---|
| 一般電話與簡訊 | 依電信業者 Telenor 的公告，緬甸 2021 年 2 月切斷行動數據時，語音與簡訊仍然開放[^telenor]。伊朗 2026 年 1 月斷網時，行動通訊也一併中斷[^iran]，所以不能保證可用。先確認手機已開啟 VoLTE，否則網路正常時也可能無法撥打 |
| 市話 | 光纖或有線電視的電話要靠家裡的數據機供電，停電時可能無法使用。台灣 2022 年 3 月的大停電，部分地區的市話也不通[^cht]。平時先拔掉話機與數據機的電源試撥一次，確認停電時能否使用 |
| 藍牙直接連線的 App | [Briar](../tools/messaging-comparison.md) 可以在沒有網路時，用藍牙或 Wi-Fi 跟附近的聯絡人同步，手機版只有 Android，雙方要事先安裝，聯絡人可以當面掃描 QR code 加入。Bridgefy 靠沿途的手機接力，曾兩度被研究人員找出可以讀取訊息、追蹤使用者或冒名發送的漏洞[^bridgefy]，不要用來傳敏感的內容。兩者都聯絡不到分散在各處的人 |
| 衛星電話或衛星網路 | 要用電，衛星網路也需要對方可以上網。部分國家限制持有，例如印度未經許可不得攜入或使用[^satphone] |
| 當面見面 | 不需要電力與網路，前提是事先約好地點與時段 |

## 斷網期間 { #中斷當下的工作方式 }

- <span class="moved-anchor" id="把工作切成離線做得完的單位"></span>**工作**：先做寫作、整理與加註說明這類不需要網路的事，要查的資料列成清單，等恢復連線再查。內容存成裝置上的檔案，因為雲端編輯器的分頁關閉之後，還沒有同步的文字可能會遺失
- **電力**：調暗螢幕，固定每天幾次查看是否恢復連線，幾個人在一起時輪流查看。沒有在等電話、簡訊或藍牙訊息時才開啟飛航模式，因為開啟之後收不到來電與簡訊，藍牙也可能一併關閉
- <span class="moved-anchor" id="所有東西會同時開始同步"></span>**自動同步**：關閉相簿與備份的自動同步，因為恢復連線時會同時開始上傳，包含你還沒有決定要不要傳出去的照片
- <span class="moved-anchor" id="排隊中的內容可能已經不該送出"></span>**還沒有送出的訊息**：斷網時先逐則看過，因為一有連線就會自動送出。現在不適合送出，或要先確認對方安全的，先刪除並另外記下內容。斷網期間情況可能已經改變，原本要公開的內容可能讓人暴露位置或受到傷害
- <span class="moved-anchor" id="中斷拖過幾天之後"></span>**持續幾天時**：先安排食物、飲水與睡眠，再安排聯絡。Kashmir 2019 年斷網之後，每天有數千人搭火車到有網路的城鎮，填寫求職申請或寄電子郵件[^kashmir]，烏克蘭政府在長時間停電時開放提供電力、暖氣與網路的據點[^ukraine]。先留意政府或鄰里是否公布類似的地點，出發之前把去向告訴家人

### 跟身邊的人交換檔案 { #跟眼前的人交換東西 }

以下的瀏覽器工具存進裝置之後，沒有網路也能使用，內容不會送出裝置：

| 要做的事 | 工具 |
|---|---|
| 把檔案傳到另一台裝置 | [QR code 影格串流](../utils/qr-stream.md)，一台播放、另一台用相機讀取，適合小檔案 |
| 交給對方一串網址或文字 | [QR code 產生器](../utils/qrcode.md)與 [QR code 讀取器](../utils/qr-read.md) |
| 用隨身碟託人帶走檔案 | 先用[本機檔案加密](../utils/age.md)，密碼事先跟收件人約好或打電話告訴對方，不要交給帶檔案的人。收件人也要先存好解密的工具 |
| <span class="moved-anchor" id="恢復連線之前先把要送的東西整理好"></span>先處理好要送出的照片與截圖 | [檔案 metadata 清除器](../utils/strip-metadata.md)與[截圖遮蔽](../utils/redact.md) |

iPhone 預設的 HEIC 照片無法用站內的清除器處理，拍攝前先到「設定」>「相機」>「格式」選「最相容」。螢幕與相機很耗電，<span class="moved-anchor" id="工具幫不上的地方"></span>電量不多時改用紙本或當面說明。

## 恢復連線之後 { #恢復連線的那一刻 }

排隊的訊息與照片可能在恢復連線的當下就送出，所以自動同步與還沒有送出的訊息，要在斷網期間就處理好（見上一節）。恢復之後依以下順序：

1. <span class="moved-anchor" id="先確認對方的狀況再傳輸"></span><span class="moved-anchor" id="三驗證的人必須先知道答案"></span>只開啟一個通訊管道，確認對方是否安全、是否為本人，以及這個管道現在是否仍可信任。有人換了號碼或帳號時，先回撥原本的號碼，再問約好的問題（見[本人的確認](../tools/contact-plan.md#本人的確認)）
2. <span class="moved-anchor" id="位置與時間會跟著內容一起送出"></span>照片通常含有拍攝的位置與時間，送出任何照片之前先清除（見[檔案與照片交出前的處理](../tools/share-files.md)）
3. 確認對方的情況之後，再送出訊息與檔案
4. 開啟相簿的自動同步之前，把不能上傳的照片移到不會同步的地方，因為清除工具只產生新的副本，相簿裡的原始檔仍有位置。有位置權限的 App 也逐一確認，不需要的關閉權限

斷網發生在抗議或衝突期間、手機可能被查看的話，另外照[裝置被檢查或拿走時的準備](../tools/device-checks.md)處理。

## 台灣的脈絡

- **停電與復電**：台電客服專線 `1911`，24 小時受理，市話與手機免付費，每通限 5 分鐘[^taipower]
- **網路線路中斷**：撥自己電信業者的客服，號碼先抄在紙上
- **緊急情況**：報警撥 `110`，火災與救護撥 `119`

台灣的對外連線仰賴海底電纜，登陸點、變電所與主要的輸電線可以在[Tor 中繼地球儀](../games/tor-network.md)放大查看。各家電信網路是否有人在量測，見 [ASN 多樣性與台灣的觀測缺口](https://anoni.net/projects/asn-coverage/asn-diversity/){target="_blank"}。這些資料只能說明設施是否集中，不能用來預測何時會中斷。

## 不同處境的差別 { #不同身分的差異 }

記者、行動現場與選舉觀察這幾頁不會自動存進裝置，需要的人先到[離線閱讀](../offline.md)勾選。

| 處境 | 另外要準備的事 |
|---|---|
| [記者](./journalist.md) | 斷網時仍要發稿，並保護消息來源，做法可以參考 CPJ 對伊朗、加薩與蘇丹記者的訪談[^cpj] |
| [集會與行動現場](./activist.md) | 群組失效時的聯絡方式與失聯流程 |
| [選舉觀察](./election-observer.md) | 依任務團隊的計畫回報 |
| [出差與出入境](./asia-travel.md) | 緬甸部分地區經常斷網，出發前約好聯絡方式 |

## 本頁的來源與限制 { #這套做法的證據強度 }

打電話與移動到有網路的地方，是斷網事件裡有報導的做法，公設據點的例子來自長時間停電。紙本名單、約定見面與等待時間依防災與記者安全的建議整理，我們查過伊朗、緬甸、Kashmir、蘇丹、衣索比亞、烏克蘭、古巴與香港的事件，沒有查到個人實際使用的紀錄，本頁的瀏覽器工具也一樣。這些約定花費不多，仍然值得先做，談好之後要實際試一次。

<span class="moved-anchor" id="本頁不做什麼"></span>任何一種備援都可能失效，所以不要只準備一種。通訊管制的法規各地不同，個別情況請問當地的律師。

## 求助管道

- [緊急求救](../help/index.md)：帳號、裝置與斷網時的步驟
- [Access Now 數位安全熱線](https://www.accessnow.org/help/){target="_blank"}：記者、行動者與公民團體的數位安全問題，24 小時受理
- [Access Now #KeepItOn](https://www.accessnow.org/keepiton/){target="_blank"}：各地斷網事件的通報與追蹤，英文

## 相關閱讀

<span class="moved-anchor" id="現在就能做的三件事"></span>

- [親友與夥伴的聯絡約定](../tools/contact-plan.md)：確認本人、約定的內容與紙本的保管
- [離線閱讀](../offline.md)：把這個站與瀏覽器工具存進裝置
- [網路封鎖的手法與繞過方式](../basics/network-censorship.md)：只有特定網站或 App 連不上時的處理
- [匿名通訊工具比較](../tools/messaging-comparison.md)：Briar 與其他工具在沒有網路時的差別

[^telenor]: [Data network restored in Myanmar](https://www.telenor.com/media/newsroom/data-network-restored-in-myanmar/){target="_blank"} - Telenor，2021 年 2 月。
[^bridgefy]: [Mesh Messaging in Large-scale Protests: Breaking Bridgefy](https://eprint.iacr.org/2021/214){target="_blank"} 與 [Breaking Bridgefy, again](https://www.usenix.org/conference/usenixsecurity22/presentation/albrecht){target="_blank"}（USENIX Security 2022）。
[^kashmir]: [How 'Internet Express' is helping Kashmiris go online](https://www.aljazeera.com/features/2020/1/13/how-internet-express-is-helping-kashmiris-go-online){target="_blank"} - Al Jazeera，2020-01-13。
[^ukraine]: [Points of Invincibility operational now](https://www.kmu.gov.ua/en/news/mvs-rozpochali-robotu-punkti-nezlamnosti){target="_blank"} - 烏克蘭政府網站，2022-11-24。
[^iran]: [Iran plunged into digital darkness](https://www.accessnow.org/press-release/keepiton-iran-digital-darkness-human-rights-abuses/){target="_blank"} - Access Now，2026 年 1 月。
[^cht]: [中央社報導](https://www.cna.com.tw/news/ahel/202203030188.aspx){target="_blank"} - 2022-03-03。
[^satphone]: [印度駐日本大使館的說明](https://www.indembassy-tokyo.gov.in/eoityo_pages/Njcz){target="_blank"} - 查證日 2026-12。
[^cpj]: [How Middle East journalists report during internet blackouts](https://cpj.org/2026/04/how-middle-east-journalists-report-during-internet-blackouts/){target="_blank"} - CPJ，2026 年 4 月。
[^taipower]: [台北市區營業處](https://service.taipower.com.tw/branch/d102/xmdoc/cont?xsmsid=0M242581318996871074&sid=0M244383200091891115){target="_blank"} - 台灣電力公司，查證日 2026-12。公共電話除外。

---
title: 家暴受害者的數位準備
description: 家暴離開前後的數位界線重建：共用裝置、雲端定位、追蹤類 App、求助管道的對外不留痕跡。對台灣讀者搭配 113 保護專線、保護令申請、現代婦女基金會等在地資源。
icon: material/shield-account-outline
region: [tw, hk]
---

# :material-shield-account-outline: 家暴受害者的數位準備

!!! danger "人身安全永遠優先"

    有立即危險時撥 `110`，需要討論或求助時撥 `113`，之後再回頭看本頁。這頁不取代專業協助。

    對方可能查看你的手機或電信帳單時，通話紀錄會留下撥過的號碼，盡量用學校、公司、診所或信任的人的電話撥打。本頁也用對方接觸不到的裝置閱讀，不要在上面登入你原本的 Apple、Google 帳號，因為對方可能收到新裝置登入的通知。現在用的裝置可能被查看時，先改用別的裝置，瀏覽紀錄只刪除本頁與相關的搜尋，全部清除容易引起注意。裝置上有追蹤類 App 時，刪除紀錄沒有作用。

家暴情境的數位風險，多半不是來自高明的技術攻擊。加害者擁有共用裝置、共用帳號、家庭方案的存取權，知道你的密碼，看過你解鎖手機。防得住陌生人的措施，防不住一個看過你輸入 PIN 的人。

本頁說明各個管道怎麼運作、怎麼在不驚動對方的前提下確認自己的處境，以及重建獨立數位身分的順序。整篇最重要的一句話寫在前面：**偵測與移除是兩個不同的決定**，第二個決定要放進安全計畫裡再做。

要先理解風險為什麼存在，可以回頭看 [威脅模型如何建立](../basics/threat-model.md) 與 [Metadata 是什麼](../basics/metadata.md)。緊急應對的整體清單見 [緊急求救](../help/index.md)。

## 科技濫用的實際管道

這些手法多半不需要特殊技術。它們用的是為家庭與伴侶設計的一般消費性功能，反過來對付家裡的某一個人。

<figure markdown="span">
    <img class="diagram-tall" src="https://assets.anoni.net/diagrams/tech-abuse-surface-v4.zh-TW.svg"
        alt="四個並排的方框，列出親密關係中的科技濫用最常走的四類管道，全部都是為家庭與伴侶設計的一般功能。第一類是帳號存取與共用方案，包含對方知道或猜得到的密碼、共用的 Apple ID 或 Google 帳號、Apple 家人共享與電信家庭方案、Google Family Link，以及密碼重設信寄到共用號碼或共用信箱這條救援管道。第二類是位置追蹤，包含尋找與 Google 地圖的位置分享、AirTag 這類藍牙追蹤器、車聯網 App、共用日曆與照片的地理標記。第三類是裝置上的追蹤類 App，在對方短暫取得手機時安裝，暗中轉發訊息、通話紀錄、照片、瀏覽行為與位置，而且可以完全不顯示圖示。第四類是智慧家庭與共用裝置，包含智慧鎖、攝影機、門鈴、溫控、語音助理與共用的串流帳號。下方的藍框指出最可靠的訊號往往是對方知道了他不該知道的事，並提醒離開受暴關係的前後是最危險的時期。">
    <figcaption>走的都是為家庭與伴侶設計的一般功能。先盤點再處理。在還沒確認裝置乾不乾淨之前，不要用那台裝置查求助資源或跟社工聯絡。證據要保留，不要為了「清乾淨」而大量刪除騷擾訊息，也不要存進對方看得到的雲端。</figcaption>
</figure>

### 帳號存取與共用方案

- **知道或猜得到的密碼**：親密伴侶往往已經知道或猜得出你的信箱、手機解鎖與網銀密碼
- **共用的 Apple ID 或 Google 帳號**：以「家庭方便」為名的安排，代表訊息、照片、瀏覽紀錄與聯絡人會自動同步到對方手上的裝置。iCloud 與 Google Drive 預設就會備份這些
- **家庭方案**：Apple 家人共享與電信的家庭方案會暴露購買紀錄、App 安裝紀錄，有時還有位置。Google Family Link 原本是給家長管理未成年子女的，帳號管理者握有直接的控制權與位置可見度，用在成年人身上就成了監控工具
- **救援管道**：密碼重設信寄到共用手機號碼或共用信箱，代表你就算改了密碼，對方仍然拿得回存取權

### 位置追蹤

- **尋找（Find My）與 Google 地圖的位置分享**：當初以「彼此都知道對方在哪」為由開啟的分享會一直持續，對方看得到你的即時位置，而且不會再有任何通知
- **藍牙追蹤器**：AirTag、Tile 或類似裝置放進包包、車內或孩子的物品裡，就能持續回報位置。iPhone 與 Android 會在 AirTag 與相容的追蹤器跟著你移動一段時間後發出警示[^2]，沒有收到警示不代表沒有追蹤器。Tile 與較舊的款式不一定會觸發警示，三星 SmartTag 要另外在 SmartThings 裡開啟偵測，自行用行動網路回報的 GPS 定位器則完全不在偵測範圍。對方把你加進 AirTag 的共享群組，或你曾在家人共享的物品上選過永久關閉警示時，也不會收到通知[^apple-safety]。偵測的步驟與找到之後的處理見 [藍牙追蹤器的偵測與處理](../tools/bluetooth-tracker.md)
- **車聯網 App**：許多車款有對應的 App，掌握帳號的人看得到車輛即時位置與行程紀錄
- **共用日曆與照片的地理標記**：共用日曆會透露你接下來會在哪裡。照片上傳或同步時經常帶著 GPS 座標，足以定位一個原本以為保密的新住處

### 裝置上的追蹤類 App

追蹤類 App（stalkerware，也稱 spouseware）通常在對方短暫取得你的手機時安裝，之後暗中把訊息、通話紀錄、照片、瀏覽行為與位置轉發出去[^3]，而且可以完全不顯示圖示。

可能的跡象包括電池比平常快沒電、待機時機身發熱、無法解釋的數據用量，或裝置行為異常。這些都不是確定的證據，**最可靠的訊號往往是對方知道了他不該知道的事**[^4]。

### 智慧家庭與共用裝置

- **智慧鎖、攝影機、門鈴與溫控**：掌握控制帳號的人看得到攝影機畫面、知道門什麼時候開，也可以把你鎖在外面。分居之後這些裝置經常還連在對方的帳號上
- **語音助理**：共用的 Alexa 或 Google Home 帳號會暴露例行事項、提醒，某些設定下還有互動紀錄
- **共用的串流與定位社交 App**：觀看紀錄、登入位置與聯絡人分享功能，都會洩漏日常作息

## 怎麼在不驚動對方的前提下確認

這是全篇最需要謹慎的地方。**移除或關閉監控本身就可能帶來危險**，刪掉追蹤類 App 或關掉位置分享，對方可能立刻收到通知，後果從爭執到肢體暴力都有可能[^5]。

偵測與移除要分開決定，移除只放在安全計畫裡進行，最好有專業工作者陪同。

依序進行：

1. **查資料的裝置**：用對方接觸不到的裝置查資料[^1]，並且不要在上面登入你原本的帳號。第一次在新裝置登入時，Apple 會寄出 email、簡訊或通知，已登入同一帳號的裝置還會看到附地圖的登入提示，Google 也會通知已登入的 Android 裝置，內容包含裝置類型、時間與地點[^apple-security][^google-alert]
2. **先查看，不更動**：在自己的手機上安靜地查看以下幾項，把結果記在對方接觸不到的地方，先不要更動任何設定。懷疑手機裡有追蹤類 App 時，對方也可能知道你打開過哪些畫面，這一步改成跟社工一起做
    - **登入中的裝置**：哪些裝置登入了你的 Apple 或 Google 帳號
    - **位置分享**：「尋找」與 Google 地圖正在把位置分享給誰
    - **Android 的 App 權限**：哪些 App 可以使用位置，以及「設定」的「協助工具」或「無障礙」裡，有沒有不認得的 App 正在使用。各品牌的選單名稱不同
    - **iPhone 的管理設定**：「設定」>「一般」>「VPN 與裝置管理」裡有沒有不認得的設定描述檔，以及「iCloud 備份」是否在你不知情時被開啟，部分追蹤工具從 iCloud 備份取得資料[^5]
3. **移除會被發現的準備**：刪除追蹤類 App、登出某台裝置、關閉位置分享都可能觸發通知，Coalition Against Stalkerware 建議先做好安全計畫，並且只在你認為安全時才嘗試移除[^5]。刪除追蹤類 App 也會一併刪掉證據，移除之前先照[保全證據](#保全證據而不打草驚蛇)一節記錄下來
4. **跟專業工作者討論**：家暴社工可以協助安排更動的順序，讓對方在你安全之前不會察覺。台灣可以先打 `113` 保護專線諮詢，擔心後續會通報或回電到家裡時，開頭就說明，並先問清楚會怎麼處理
5. **改用乾淨的裝置**：清理一台已經被入侵的手機，往往不如取得一台對方沒有見過、也沒有碰過的便宜新機安全。新機用全新的帳號設定，不登入舊帳號，也不從舊手機的備份還原，並放在對方找不到的地方

逐步的偵測指引，見 Safety Net Project 的 [spyware and phone surveillance](https://www.techsafety.org/spyware-and-stalkerware-phone-surveillance){target="_blank"} 與 Coalition Against Stalkerware 的 [偵測、移除與預防說明](https://stopstalkerware.org/stalkerware-detection-removal-and-prevention/){target="_blank"}（英文）。

### iPhone 的「安全檢查」

iOS 16 以上的 iPhone 可以用「安全檢查」，在同一個地方查看並停止跟其他人與 App 的分享。停止分享之後，對方可能注意到你的位置消失，系統版本較舊時還會在「訊息」收到通知，所以停止分享的時間要排進安全計畫，不要一看到就全部關閉[^apple-safety]。

位置在「設定」>「隱私權與安全性」>「安全檢查」，裡面有兩個選項：

- **管理分享與取用權限**：逐項檢視，可以只看不改
- **緊急重置**：立即停止跟所有人與 App 的分享。人已經到安全的地方，或跟社工談好時機之後再使用

每個畫面的右上角都有「快速結束」，點選之後立刻回到主畫面。按下之前做過的更動已經儲存，不會復原[^apple-safety]。「安全檢查」管不到 Google 帳號與多數第三方服務，這些要另外處理。

## 帳號與密碼怎麼安全地分開

重建一個對方沒有路徑進入的數位生活，技術步驟不難，難的是不要做得太早或太明顯。順序與時機跟操作本身一樣重要。

### 先在旁邊把新身分建起來

- **開一個新的信箱帳號**，在對方看不到的裝置與網路上完成，不要綁定現有的手機號碼或救援信箱。之後所有新帳號都以它為救援錨點
- **對方不知道的門號**：預付卡或放在另一台裝置上的第二門號，可以讓通話紀錄離開共用的電信帳戶。台灣的實名制限制見下方在地脈絡
- **使用密碼管理器**，讓新帳號都有夠強而且不重複的密碼，工具選擇見 [密碼管理器入門](../tools/password-manager.md)。在新身分裡建立一份新的，不要沿用舊的，也不要讓它同步到對方可以登入的 Apple 或 Google 帳號

### 更換帳號的優先順序

準備好、而且計畫已經就位時，依這個順序更換，因為前兩項是打開其他一切的鑰匙：

1. **信箱與雲端帳號**（救援錨點）。改密碼、移除對方的裝置、換掉共用的救援手機或信箱，這些更動會寄出通知，原本的救援信箱與電話也可能收到。新的對外地址用 [郵件別名](../tools/email-alias.md) 產生。停用別名之後，寄件人看到的情況依服務而不同，有的會退信，有的直接丟棄、不通知寄件人，所以對方可能因為退信而察覺
2. **兩階段驗證**：從簡訊改成驗證器 App（Android 的 Aegis、iOS 的 2FAS）或硬體金鑰，因為簡訊驗證碼會送到對方可能控制或查看的號碼。2FAS 預設開啟 iCloud 同步，驗證碼會出現在登入同一個 Apple 帳號的所有裝置上[^2fas]，先確認這個 Apple 帳號只有你在使用，否則先關閉同步再加入帳號
3. **銀行與金融帳戶**，注意共用的帳單與聯名卡會透露新的消費與新住址
4. **社群媒體**，接著是購物與串流

### 共用帳號留到最後，而且要小心

登出共用的 Apple 帳號、退出家庭方案、取消位置分享，對方都可能發現。封鎖對方也一樣，封鎖聯絡人會立即停止「尋找」的位置分享，iOS 18 以前的版本還會通知對方。同屬一個「家人共享」群組時，封鎖之後對方仍可能看到你的裝置位置[^apple-safety]。可能的話，等你人身安全之後再做，或是把它們安排成跟離開同一時間的一組協調動作，不要當成零星的更動，那等於公告「我在準備離開」。

## 保全證據而不打草驚蛇

證據可以支撐保護令、監護權與刑事告訴。蒐集的方式本身不能變成新的風險。

- **保留，不要刪除**。威脅訊息、位置追蹤的截圖、通話紀錄，日後都是證據。不要為了「清乾淨」而大量刪除騷擾訊息，也不要刪掉原始訊息
- **完整擷取上下文**。截圖要含訊息本身、寄件者、時間戳記與前後對話。平台允許的話匯出原始檔。用另一支相機拍下螢幕也比什麼都沒有好。原始截圖留著不動，要把副本交給社工與律師以外的人，或公開求助時，先用[截圖遮蔽](../utils/redact.md)蓋掉第三人的名字與頭像
- **不要存進共用的雲端**。證據不要備份到對方看得到的 iCloud 或 Google 帳號，放在對方碰不到的裝置或儲存空間，或交給信任的人與社工
- **維持一份有日期的紀錄**。逐次記下事件、日期與經過，這份紀錄在法律程序上本身就有用，也比要求自己完美截圖每一件事容易維持
- **對質之前先諮詢**。讓對方知道你在蒐證可能會使情況升溫。把證據交給社工、律師或警方，不要交給對方

## 離開是風險最高的時刻

這頁最重要的一件事不是任何技術步驟。**離開受暴關係的前後是最危險的時期**，抽象上安全的數位更動，在這個時間點可能正好是暴露計畫的引信。安全計畫（safety planning）存在的理由就是這個，把每一個動作包含數位動作的順序都排好，讓對方在你安全之前不會知道你要離開。

實務上的意涵：

- 突然一連串改密碼、被刪掉的追蹤 App、包包裡被發現的新手機，讀起來都是「這個人要走了」。這些動作要配合你的計畫安排時間，不是讀到這頁的當下就做
- 新信箱、新號碼、求助專線與保存的證據，都放在對方找不到的裝置上
- 圍繞實體接觸來規劃。對方拿得到又解得開的東西就不是私密的，跟上面執行什麼軟體無關
- 可以的話，跟受過訓練的社工一起做安全計畫。技術步驟是用來支撐安全計畫的，取代不了它

## 在地脈絡

以下是台灣與鄰近地區的實際狀況，會改變上面的建議怎麼落地。**這是一般性的說明，不是法律意見**，個別情況請諮詢在地的社工或律師。

### 門號實名制

在台灣申辦預付卡，電信業者要核對並登錄本人的身分證明文件[^6]。新辦的號碼仍然登記在真實身分底下，在對方經手家中文件或共用電信帳戶的家庭裡，新辦的門號有被發現的可能。

這不代表另辦號碼沒有意義，而是它帶來的區隔是操作上的而非絕對的，也因此更需要熟悉在地電信實務的社工協助。

### 共用裝置與大家庭

三代同堂與共用家庭裝置在台灣很常見，這擴大了「有正當理由實體接觸你的手機、帳號與路由器」的人數。施暴的未必只有伴侶，其他家庭成員也可能參與監控或控制。

「用對方碰不到的裝置」這個原則，在整個家戶共用硬體與帳號的情況下更難達成，所以公共圖書館的電腦或信任親友的裝置，在這裡比在單一家戶的情境中更重要。

### 台灣的求助管道與法律

- **`113` 保護專線**：衛生福利部的全國 24 小時專線，涵蓋家庭暴力、性侵害與性騷擾。提供諮詢、通報與社工轉介，也有英語、越南語、印尼語、泰語、日語的通譯。不方便說話時可以改用線上諮詢或簡訊[^7]，用之前先確認紀錄不會留在對方可以查看的裝置上。社工知悉疑似家暴時依法要通報主管機關，擔心後續聯絡被對方發現的話，開頭就說明哪些時間與電話可以聯絡你
- **緊急保護令**：依 [家庭暴力防治法](https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0050071&flno=16){target="_blank"} 第 16 條，法院認被害人有受家暴急迫危險者，應於 4 小時內以書面核發緊急保護令[^8]。[第 12 條](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0050071){target="_blank"}規定由檢察官、警察機關或直轄市、縣市主管機關聲請，本人不能直接向法院提出，要先聯絡警察或 `113`。通常保護令與暫時保護令可以由本人向地方法院家事庭聲請
- **未同住的伴侶**：年滿 16 歲，遭到現任或前任、沒有同住的親密伴侶傷害時，也可以依同一部法律第 63-1 條聲請保護令，不限伴侶的性別[^8]
- **住址的保密**：對方不知道你的新住處時，聲請書可以只寫送達處所，不寫住居所，並請求法院保密（第 12 條）[^8]。送達處所寫哪裡、孩子的學籍等其他文件會不會出現新地址，先跟社工或律師確認
- **跟蹤騷擾防制法**：2022 年 6 月 1 日施行，處罰反覆或持續、違反你的意願、與性或性別有關，並讓你心生畏怖、足以影響日常生活或社會活動的跟監、守候與騷擾通訊，包含以電子方式進行的[^9]。警察調查後認為有犯罪嫌疑時會核發書面告誡，告誡會直接送到對方手上。沒有立即危險時，報案前先跟 `113` 或社工討論安全計畫，報案時也向警方說明你的顧慮。對方是家人、現任或前任伴侶時，保護令依《家庭暴力防治法》聲請
- **私密影像被威脅公開或外流**：衛生福利部[性影像處理中心](https://siarc.mohw.gov.tw/){target="_blank"} `02-6605-7373`（每天 9:00 到 22:00）可以協助申請移除，先保留對話與網址再聯絡
- **現代婦女基金會**：[https://www.38.org.tw/](https://www.38.org.tw/){target="_blank"}
- **婦女救援基金會**：[https://www.twrf.org.tw/](https://www.twrf.org.tw/){target="_blank"}
- **勵馨基金會**：[https://www.goh.org.tw/](https://www.goh.org.tw/){target="_blank"}
- 各縣市政府社會局的家庭暴力暨性侵害防治中心

### 香港的落差

香港至今沒有專門的反跟蹤騷擾罪。法改會 2000 年建議立法後遭擱置，被跟蹤或被起底（未經同意公開他人個人資料、意圖造成傷害）時，只能援引民事侵權、性騷擾法規或 2021 年新增的「起底」刑事罪名間接處理，保護力道比台灣的跟騷法明顯較弱[^11]。

以下管道相對不受《國安法》直接衝擊，家暴屬於非政治化的公共服務：

- **社會福利署 24 小時熱線**：`2343 2255`
- **和諧之家（Harmony House）**：24 小時婦女熱線 `2522 0434`、男士熱線 `2295 1386`
- **風雨蘭（RainLily）**：香港首間性暴力危機支援中心，`2375 5322`
- **明愛向晴軒（向晴熱線）**：`18288`，24 小時危機支援[^10]

### 區域與國際資源

數位安全的緊急狀況可以找 [Access Now Helpline](https://www.accessnow.org/help/){target="_blank"}，24 小時多語支援並優先處理高風險者。其他地區的在地家暴服務，[Find a Helpline](https://findahelpline.com/){target="_blank"} 依國家列出經過查核的熱線。

## 相關閱讀

- [一般人平常該做到什麼](./everyday-baseline.md)：不分身分都要做到的那些，這一頁假設你已經做到
- [緊急求救](../help/index.md)：帳號被盜、裝置遺失、跟蹤騷擾、被斷網的綜合應對清單
- [怎麼維持多個網路身分](../basics/multiple-identities.md)：建立一組對方完全不知道的新帳號，以及避免新舊身分被平台串起來
- [LGBTQ+ 與性少數的匿名社交](./lgbtq.md)：家人控管下的本機痕跡管理，與共用家戶的情境高度重疊
- [威脅模型如何建立](../basics/threat-model.md)：判斷「誰能存取什麼、後果是什麼」的整體框架
- [Safety Net Project](https://www.techsafety.org/resources-survivors){target="_blank"}：美國 NNEDV 維運，英文世界最完整的家暴科技安全指引
- [Coalition Against Stalkerware](https://stopstalkerware.org/stalkerware-detection-removal-and-prevention/){target="_blank"}：追蹤類 App 的偵測、安全移除，以及移除監控的升溫風險

[^1]: [Stalkerware Detection, Removal and Prevention](https://stopstalkerware.org/stalkerware-detection-removal-and-prevention/){target="_blank"} - Coalition Against Stalkerware，關於求助時要使用對方沒有實際接觸過的裝置。
[^2]: [Apple and Google deliver support for unwanted tracking alerts in iOS and Android](https://www.apple.com/newsroom/2024/05/apple-and-google-deliver-support-for-unwanted-tracking-alerts-in-ios-and-android/){target="_blank"} - Apple Newsroom，2024-05-13。
[^3]: [Spyware and Stalkerware: Phone Surveillance](https://www.techsafety.org/spyware-and-stalkerware-phone-surveillance){target="_blank"} - Safety Net Project（NNEDV）。
[^4]: [Stalkerware Detection, Removal and Prevention](https://stopstalkerware.org/stalkerware-detection-removal-and-prevention/){target="_blank"} - Coalition Against Stalkerware，關於對方的行為變化是最常見的警訊。
[^5]: [Stalkerware Detection, Removal and Prevention](https://stopstalkerware.org/stalkerware-detection-removal-and-prevention/){target="_blank"} - Coalition Against Stalkerware，關於移除可能被發現、先做安全計畫、移除會刪掉證據，以及 iCloud 備份的檢查。
[^6]: [詐欺犯罪危害防制條例](https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=D0080226){target="_blank"}第 15 條與第 16 條 - 全國法規資料庫，2026-01-21 修正公布的版本，查證日 2026-12。
[^7]: [113 保護專線](https://dep.mohw.gov.tw/DOPS/cp-1183-6499-105.html){target="_blank"} - 衛生福利部保護服務司，查證日 2026-12。通報義務見[家庭暴力防治法](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0050071){target="_blank"}第 50 條。
[^8]: [家庭暴力防治法](https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=D0050071){target="_blank"} - 全國法規資料庫，緊急保護令見第 16 條，聲請書的住居所見第 12 條，未同居的親密伴侶見第 63-1 條，查證日 2026-12。
[^9]: [跟蹤騷擾防制法](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0080211){target="_blank"} - 全國法規資料庫，2022-06-01 施行。
[^10]: [風雨蘭服務](https://rainlily.org.hk/chi/service){target="_blank"} - ACSVAW 關注婦女性暴力協會，以及 [24-Hour Harmony House Woman Hotline](https://findahelpline.com/organizations/24-harmony-house-24-hour-woman-hotline){target="_blank"} - Find a Helpline。
[^11]: [Stalking](https://familyclic.hk/en/category/topics/daily-lives-legal-issues/stalking/){target="_blank"} - Family CLIC，關於香港缺乏專門反跟蹤罪，以及仰賴民事救濟與 2021 年起底罪的現況。
[^apple-safety]: [人身安全使用手冊](https://help.apple.com/pdf/personal-safety/zh_TW/personal-safety-user-guide-zh_TW.pdf){target="_blank"} - Apple，2026-10-23 版。共享群組、「安全檢查」、停止分享與封鎖的說明都出自這一份。永久關閉警示的選項見 [Apple 支援](https://support.apple.com/zh-tw/119874){target="_blank"}。
[^apple-security]: [安全性與「Apple 帳號」](https://support.apple.com/zh-tw/102614){target="_blank"} - Apple 支援。登入提示附的地圖見[人身安全使用手冊](https://help.apple.com/pdf/personal-safety/zh_TW/personal-safety-user-guide-zh_TW.pdf){target="_blank"}。
[^google-alert]: [在發現不尋常的活動時保護帳戶安全](https://support.google.com/accounts/answer/7305876?hl=zh-Hant){target="_blank"} - Google 帳戶說明。
[^2fas]: [How does iCloud synchronization work?](https://2fas.com/support/2fas-auth-mobile-app/how-does-icloud-synchronization-work/){target="_blank"} - 2FAS，查證日 2026-12。

---
title: 學生的校園隱私
description: 學校發的平板、學校帳號、校園網路與學生證都會留下紀錄。本頁寫給國高中生與大學生，說明學校與教育單位實際看得到什麼、如何把學校與私人的生活分開、書包與手機的檢查規定，以及對學校的做法有疑問時可以走的管道。
icon: material/school-outline
region: [tw]
---

# :material-school-outline: 學生的校園隱私

學校發的平板、學校帳號、校園 Wi-Fi 與學生證都會留下紀錄，除了老師，教育局、教育部與提供服務的廠商也可能取得。本頁寫給台灣的國高中生與大學生，家長的部分見[家長與孩子的網路隱私](./parents-youth.md)。

!!! tip "時間有限時的重點"

    - 學校發的平板、學校帳號與學校的 Wi-Fi，都當成會被看到的地方
    - 私人的帳號、敏感的搜尋與對話，用自己的裝置與行動網路
    - 不要用學校的 email 註冊私人服務，畢業前備份要留的資料
    - 對學校的做法有疑問，可以找學生代表或學生會，或在期限內提出申訴

!!! note "家長會看你的手機時"

    先讀[家長會看手機的時候](#家長會看手機的時候)，再決定要不要更動設定，因為新增密碼或關閉位置會被發現。家長傷害或威脅你時，情況緊急就直接用手邊的電話撥 `110`。還可以等的話，用家人接觸不到的電話撥 `113`，社工依法可能要通報並聯絡你的家人，可以先問清楚會如何處理。

## 學校可以看到的資料 { #學校看得到的資料 }

以下依教育部、縣市與廠商的公開文件整理，寫的是管理者可以做到的事，不代表每所學校都這樣做。

| 項目 | 學校或教育單位可以看到 |
|---|---|
| <span class="moved-anchor" id="學校發的平板"></span>學校發的平板 | 使用時間與平板上的 App，上課時老師可以同時看到約 30 位學生的畫面[^jamf-qa]。帶回家、連上家裡的網路時，App 與網站的限制仍然有效。課後能否看到畫面，沒有查到公開的說明，先當成可以 |
| <span class="moved-anchor" id="學校帳號"></span>學校帳號 | 帳號裡的信件與檔案，以及雲端硬碟的檢視、下載與分享紀錄[^google-admin][^google-logs] |
| <span class="moved-anchor" id="校園網路"></span>校園網路 | 以中山大學為例，無線網路記錄登入的帳號、使用時間、IP 與裝置的識別碼[^nsysu-wifi]。連過哪些網站，也要假設可能被看到 |
| <span class="moved-anchor" id="學生證與監視器"></span>學生證與監視器 | 到校與離校的刷卡時間（以臺北市為例[^tp-card]），以及監視器的畫面 |

**平板**由教育部的行動裝置管理系統（MDM）與學校使用的廠商系統管理，教育部每天收集每台平板的使用時間[^hualien][^moe-2024]。學校可以限制 App 與網站，重設平板之後管理設定會自動裝回[^jamf-basic]。教育部提供給學校的同意書範例寫明，學校保留監管、檢查與存取平板的權利，並儲存學生的電子郵件與網路存取紀錄[^thsd][^chjh]。管理者對受管理的 iPad 開啟「遺失模式」時，可以查到位置，解除時你會收到通知[^apple-lost]。已經在平板登入過私人帳號的話，先登出，再用自己的裝置更換密碼。

**帳號**多半是 Google Workspace 或 Microsoft 365。Google 的管理工具可以搜尋與匯出信件與檔案，檢視與分享紀錄保存 6 個月[^google-vault][^google-logs]。Microsoft 365 有類似的功能，但沒有查到教育版是否包含[^ms-ediscovery][^ms-audit]。臺北市的 Google 帳號由教育局建立，使用資料會進入教育局的報表[^tp-google][^tp-cool]。

**網路**方面，國中小與高中職經過教育部的「不當資訊防護系統」，封鎖色情、賭博、暴力與毒品等網站，網站被誤擋時可以通報維運的中山大學團隊[^tanwp][^moe-tanwp]。系統是否保存瀏覽紀錄，沒有公開資料。大學依各校規定，例如暨南大學的使用紀錄至少保存 6 個月[^ncnu]。教育部的規範要求學校不得任意窺視使用者的資料，但是維護系統安全、有合理懷疑違反校規或配合司法調查時例外[^moe-campus-net]。學校管理的電腦與平板可能經過設定，讓管理者查看加密網站的內容，所以不要用來登入私人帳號[^ssd]。

**學生證**以臺北市為例，資料的蒐集單位包括教育局、學校、市立圖書館、臺北捷運與悠遊卡公司，不同意的學生仍可以領取不記名的卡[^tp-card]。學校要使用人臉辨識時，教育部的指引規定，未成年學生除了本人，也要取得法定代理人同意，不同意時要提供替代方案[^moe-bio]。2026 年 5 月輔仁大學圖書館發現偽裝成偵煙器的攝影機之後，教育部要求各校盤點校內有錄影功能的設備[^cameras]。

## 學校與私人的分開

- **私人的事用自己的裝置與網路**：健康、性別、感情與政治這類搜尋與對話，不要用學校的平板、電腦或 Wi-Fi
- **學校帳號只做學校的事**：不要用學校的 email 註冊社群或購物網站，也不要在學校的雲端硬碟放私人檔案。學校帳號可能在畢業後停用或刪除[^openid]，要留的作品提前備份
- **自己的手機與帳號**：家長會看手機的人，先讀下一小節再更動。沒有這種情況的話，設定手機密碼、開啟兩步驟驗證，並關閉用不到的位置權限，照[一般人平常該做到什麼](./everyday-baseline.md)完成。社群帳號設成不公開，並檢查誰在追蹤你，步驟見[社群平台的隱私設定](../tools/social-media-settings.md)
- **朋友的照片**：先說好哪些照片不要公開或標註。參加 LGBTQ+ 或政治活動的照片被標註時，不支持的家長或學校可能因此知道你的性傾向或政治參與[^ssd]

### 家長會看手機的時候

先分清楚是哪一種情況，再決定要做什麼：

- **家長拿你的手機來看**：可以看到通知、對話、照片與瀏覽紀錄。突然新增密碼、刪光紀錄或關閉位置分享都容易被發現，先讀[會被對方發現的更動](../tools/shared-home.md#會被對方發現的更動)
- **手機加入 Family Link 或家人共享**：到手機的設定裡查看「家人共享」、「螢幕使用時間」或「家長監護」。Family Link 的家長可以看到位置、使用的 App 與時間，從監護功能裡不能查看訊息、email、Chrome 的瀏覽紀錄與過去的搜尋[^familylink-see]。家長更改你的帳號密碼並登入之後，可能看到帳號裡的信件與檔案，更改時你會收到通知
- **裝了其他監控 App**：對話與畫面都可能被看到，無痕視窗沒有作用

不想讓家長看到的內容，用公立圖書館的電腦開無痕視窗查詢，用完登出並關閉視窗。想找大人談的話，可以先問對方「哪些事一定要告訴家長或通報」，再決定說多少，因為老師遇到疑似受傷害或性別事件時依法要通報。正在受到傷害時直接說出來，通報是為了讓大人介入保護你。還沒有準備讓家人知道性傾向或性別認同的人，先跟[同志諮詢熱線](./lgbtq.md#求助管道)談。

## 書包與手機的檢查規定

高中、國中與國小檢查學生的身體、書包或上鎖的置物櫃，依教育部的注意事項要有特定條件，一般學生要涉嫌犯罪或攜帶違法、違禁物品，而且經學校緊急會商認定可能危害他人，才能檢查。學校的會議事先認定的特定學生，適用另外的條件。檢查時至少要有兩人執行並全程錄影，你想在場時學校應該同意，也可以請一到兩位教職員或同學陪同[^discipline]。

手機在上課時被收走，通常是依同一份注意事項的暫時保管，保管期間不得損壞，沒有妨害學習或校園安全時要還給學生，或通知家長領回[^discipline]。注意事項裡沒有查看手機內容的條文。老師要求解鎖時：

1. 先問依據與要看的內容，並說明你不同意。不要說謊，也不要搶回手機
2. 請自己信任、看到內容也不會讓你受到傷害的大人到場，例如導師、輔導老師或家人
3. 記下時間、在場的人與對方說的話
4. 被看過之後，用其他裝置更換重要帳號的密碼，並告訴對話裡可能受影響的朋友
5. 覺得不合規定時，在期限內申訴（見[提出疑問的管道](#提出疑問的管道)）

學校可能依校規處理上課使用手機的行為，拒絕解鎖是否會另外處分，要看各校的規定。手機交出去之前，可以的話先關機，因為重新開機之後要輸入密碼才能解鎖。

各校的手機使用規定，依教育部 2019 年的原則要邀請學生代表一起討論，並經校務會議通過[^mobile-rule]。教育部 2025 年提出更嚴格的草案，2026 年 8 月表示學校仍依 2019 年的原則辦理，會再依新修訂的《學校衛生法》評估是否修改[^cna-health]。

## 提出疑問的管道

先問資訊組或學務處：用了哪些平台與監控工具、記錄哪些資料、保存多久、誰可以看到。接著依情況選擇：

- **自己的資料**：公立學校屬於公務機關，你可以依個人資料保護法請求查詢、閱覽或複製學校保存的個人資料，學校要在 15 天內決定，必要時可以延長 15 天[^pdpa]。私立學校適用非公務機關的規定，同樣可以提出請求[^pdpa][^moj-private]
- **學生代表與學生會**：高中的校務會議裡，學生代表不得少於成員的 8%，訂定生活輔導與獎懲規章的會議也要有學生代表出席，學校應輔導學生成立學生會[^hs-act]。大學的校務會議學生代表不得少於十分之一[^univ-act]。國中小的學生只能列席校務會議[^edu-act]
- **申訴**：高中生或學生自治組織認為學校的措施違法或不當、損害自己的權益，可以在知道的隔天起 30 天內以書面向學校申訴，不服再向主管機關申訴[^hs-act]。大學要把申訴制度寫在學生手冊裡[^univ-act]，國中小由家長代為申訴[^edu-act]
- **校刊、連署與公開討論**：把問題寫出來，或找同學一起連署。臺中女中 2019 年在宿舍裝設人臉辨識，學生指出事前沒有取得同意，學校調查意見之後在 2020 年拆除[^tcgs]

<span class="moved-anchor" id="常聽到的理由與回應"></span>學校以安全為由時，可以請學校提出監控讓學生更安全的依據。未滿 18 歲的學生，也可以引用《兒童權利公約》第 16 條：兒童的隱私與通訊不受恣意或非法干預，這份公約在台灣有國內法的效力[^crc]。

## 本頁的來源與核對

本頁參考 EFF [Surveillance Self-Defense](https://ssd.eff.org/){target="_blank"} 的〈[Privacy for Students](https://ssd.eff.org/module/privacy-students){target="_blank"}〉改寫，該篇審閱日 2020-03-01，以 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.zh-hant){target="_blank"} 授權。

原文以美國學校為例，本頁沿用它對校園監控的分類與把學校跟私人分開的建議，其餘依註腳的教育部文件、法規、廠商說明與新聞改寫成台灣的版本。與原文不同之處由匿名網路社群 anoni.net 負責，不代表 EFF 的立場。

2026 年 11 月核對，手機管理的段落在 12 月補查。各縣市與各校的做法不同，你的學校實際用了哪些系統，以學校的公告與規定為準。

## 相關閱讀

- [家長與孩子的網路隱私](./parents-youth.md)：跟孩子一起決定的方式，以及家長監護的限制
- [社群平台的隱私設定](../tools/social-media-settings.md)：決定同學、老師、陌生人看得到你什麼
- [LGBTQ+ 與性少數的匿名社交](./lgbtq.md)：帳號分層與家人控管下的本機痕跡
- [網路封鎖的手法與繞過方式](../basics/network-censorship.md)：學校網路的過濾屬於哪一種封鎖

[^ssd]: [Privacy for Students](https://ssd.eff.org/module/privacy-students){target="_blank"} - EFF Surveillance Self-Defense，審閱日 2020-03-01。
[^hualien]: [花蓮縣國民中小學促進數位學習載具使用要點](https://xc.hlc.edu.tw/~sljh_www/uploads/tadnews/file/nsn_4454_1_eDU.pdf){target="_blank"} - 花蓮縣政府，學校轉載。
[^moe-2024]: [113 年精進方案推動工作說明](https://www.klgsh.kl.edu.tw/wp-content/uploads/sites/67/2024/05/02-113年精進方案推動工作說明EDU0315-會議版.pdf){target="_blank"} - 教育部資訊及科技教育司，2024-03-15，學校轉載。
[^jamf-basic]: [行動載具管理 MDM 研習 iOS 系統初階操作](https://www.pmai.tn.edu.tw/wp-content/uploads/sites/25/2023/05/112.05.17-行動載具管理MDM研習-第3場次-iOS系統初階操作-講師簡報-05.22更新.pdf){target="_blank"} - 2023-05-18，學校轉載。
[^jamf-qa]: [行動載具管理 MDM 研習 iOS 系統進階操作 Q&A](https://www.pmai.tn.edu.tw/wp-content/uploads/sites/25/2023/05/112.05.24-行動載具管理MDM研習-第4場次-iOS系統進階操作-QA.pdf){target="_blank"} - 2023-05-24，學校轉載。
[^apple-lost]: [Lock and locate devices](https://support.apple.com/guide/deployment/lock-and-locate-devices-depb980a0be4/web){target="_blank"} - Apple Platform Deployment。
[^thsd]: [111 年推動中小學數位學習精進方案 BYOD & THSD 實施計畫第二次徵件](https://www.htjh.tp.edu.tw/wp-content/uploads/doc/t230/111%20年推動中小學數位學習精進方案%20-%20BYOD%20&%20THSD%20實施計畫第二次徵件.pdf){target="_blank"} - 教育部，附錄 1 同意書參考範例，學校轉載。
[^chjh]: [學習載具管理規定及同意書](https://www.chjh.ilc.edu.tw/wp-content/uploads/sites/1482/2024/06/學習載具管理規定及同意書.pdf){target="_blank"} - 宜蘭縣立中華國中，2024-06。
[^openid]: [教育體系單一簽入服務研習 Q&A](https://www.pmai.tn.edu.tw/wp-content/uploads/sites/25/2023/11/112.10.24-教育體系單一簽入服務Open-ID研習-第3場次-QA-1.pdf){target="_blank"} - 2023-10-24，學校轉載。
[^tp-google]: [114 年臺北市公立高級中等以下各級學校申請 Google Workspace 帳號暨酷 AI 學習平臺整合推動計畫](https://www.cyhs.tp.edu.tw/uploads/1764289157911VPI72CvB.pdf){target="_blank"} - 臺北市政府教育局，學校轉載。
[^tp-cool]: [Google Workspace 帳號暨酷 AI 學習平臺整合推動計畫說明會](https://www.yaes.tp.edu.tw/uploads/1764809976571rWueBmkT.pdf){target="_blank"} - 臺北市政府教育局，2025-11-21，學校轉載。
[^google-admin]: [If your account is managed by an administrator](https://support.google.com/accounts/answer/181692?hl=en){target="_blank"} - Google 帳戶說明。
[^google-vault]: [Vault 總覽](https://knowledge.workspace.google.com/vault/getting-started/vault-overview?hl=zh-Hant){target="_blank"} - Google Workspace 管理說明。Vault 在教育版的 Fundamentals、Standard、Plus 都有，見[比較教育版](https://knowledge.workspace.google.com/admin/getting-started/editions/compare-education-editions?hl=en){target="_blank"}。
[^google-logs]: [雲端硬碟記錄事件](https://knowledge.workspace.google.com/admin/reports/drive-log-events?hl=zh-Hant){target="_blank"} - Google Workspace 管理說明。保存期間見 [Data retention and lag times](https://knowledge.workspace.google.com/admin/reports/data-retention-and-lag-times?hl=en){target="_blank"}。
[^ms-ediscovery]: [Learn about eDiscovery](https://learn.microsoft.com/en-us/purview/edisc){target="_blank"} - Microsoft Learn。
[^ms-audit]: [Audit solutions overview](https://learn.microsoft.com/en-us/purview/audit-solutions-overview){target="_blank"} - Microsoft Learn。
[^tanwp]: [TANet 不當資訊防護系統說明](https://tnrc.edu.tw/var/file/81/1081/img/613/516993901.pdf){target="_blank"} - 臺南區域網路中心轉載。
[^moe-tanwp]: [教育部攜手國立中山大學創建不當資訊網路防護系統](https://depart.moe.edu.tw/ed2700/News_Content.aspx?n=727087A8A1328DEE&sms=49589CE1E2730CC8&s=92ABD7DA331EAF76){target="_blank"} - 教育部資訊及科技教育司，2023-07-31。
[^nsysu-wifi]: [國立中山大學校園無線網路使用規範](https://regs.nsysu.edu.tw/rule/file/202508291750340674.pdf){target="_blank"} - 國立中山大學。
[^ncnu]: [國立暨南國際大學校園網路使用辦法](https://cc.ncnu.edu.tw/var/file/1/1001/img/518267081.pdf){target="_blank"} - 國立暨南國際大學，第十一條。
[^moe-campus-net]: [校園網路使用規範](https://edu.law.moe.gov.tw/LawContent.aspx?id=FL051333){target="_blank"} - 教育部主管法規查詢系統。
[^tp-card]: [台北通數位學生證個人資料蒐集、處理及利用同意書](https://www.hs.ntnu.edu.tw/static/webroot/G162269182249820/application/NN165528245103404.pdf){target="_blank"} - 臺北市政府，學校轉載。
[^moe-bio]: [學校使用生物特徵辨識技術個人資料保護指引](https://www.sfsh.tn.edu.tw/resource/openfid.php?id=8365){target="_blank"} - 教育部，學校轉載。
[^tcgs]: [臺中市校園人臉辨識系統爭議專案報告](https://www.rdec.taichung.gov.tw/media/599098/1091006-4-臺中市校園人臉辨識系統爭議-108課綱前導學校未依課程計畫書執行之亂象暨教學正常化落實情形及各校學生權利-學生代表會議席次保障專案報告-教育局.pdf){target="_blank"} - 臺中市政府教育局，2020-10-06。另見[中女中宿舍擬以人臉辨識代理舍監 爆隱私爭議](https://news.pts.org.tw/article/492908){target="_blank"} - 公視新聞網，2020-09-04。
[^cameras]: [針孔風波引發學生不安 教育部促校園盤點設備](https://udn.com/news/story/6885/9534565){target="_blank"} - 聯合新聞網，2026-05-30。另見[輔大針孔案校方說明不被接受 學生會嚴正抗議提出四項訴求](https://udn.com/news/story/7321/9533832){target="_blank"} - 聯合新聞網。
[^discipline]: [學校訂定教師輔導與管教學生辦法注意事項](https://edu.law.moe.gov.tw/LawContent.aspx?id=GL002147){target="_blank"} - 教育部，2024-02-05 修正，第二十九至三十一點。
[^mobile-rule]: [高級中等以下學校校園行動載具使用原則](https://www.dmps.ptc.edu.tw/uploads/1717381719037f60K6hlx.pdf){target="_blank"} - 教育部，2019-06-17，學校轉載，第三點。
[^cna-health]: [學校衛生法三讀 教部將評估是否修手機管理規範](https://www.cna.com.tw/news/ahel/202608220171.aspx){target="_blank"} - 中央社，2026-08-22。草案內容見[校園手機使用原則草案 國中小集中保管、高中由親師生議定](https://www.cna.com.tw/news/ahel/202505210073.aspx){target="_blank"} - 中央社，2025-05-21。
[^pdpa]: [個人資料保護法](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=I0050021){target="_blank"} - 全國法規資料庫，第 3、10、13 條。
[^moj-private]: [法務部 102 年 6 月 24 日法律字第 10200571790 號書函](https://laws.gov.taipei/law/Interpretation/Content/FE259819){target="_blank"} - 臺北市法規查詢系統轉載，私立學校屬非公務機關。
[^hs-act]: [高級中等教育法](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=H0060043){target="_blank"} - 全國法規資料庫，第 25、53、54、55 條。
[^univ-act]: [大學法](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=H0030001){target="_blank"} - 全國法規資料庫，第 15、33 條。
[^edu-act]: [國民教育法](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=H0070001){target="_blank"} - 全國法規資料庫，第 19、45 條。
[^familylink-see]: [Add & manage supervision on a current Google Account](https://support.google.com/families/answer/9055704?hl=en){target="_blank"} - Google For Families 說明，查證日 2026-12。
[^crc]: [兒童權利公約施行法](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0050193){target="_blank"} - 全國法規資料庫，第 2 條。

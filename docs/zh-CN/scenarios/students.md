---
title: 学生的校园隐私
description: 学校发的平板、学校账号、校园网络与学生证都会留下记录。本页写给初中、高中与大学的学生，说明学校与教育单位实际看得到什么、如何把学校与私人的生活分开、书包与手机的检查规定，以及对学校的做法有疑问时可以走的渠道。
icon: material/school-outline
region: [tw]
---

# :material-school-outline: 学生的校园隐私

学校发的平板、学校账号、校园 Wi-Fi 与学生证都会留下记录，除了老师，教育局、台湾教育部与提供服务的厂商也可能取得。本页写给初中、高中与大学的学生，家长的部分见[家长与孩子的网络隐私](./parents-youth.md)。

!!! note "本页以台湾的学校为例"

    学校的系统、检查规定与申诉渠道都依台湾教育部的文件与法规。中国大陆、香港、澳门与新马的学校制度不同，本页没有涵盖，[学校与私人的分开](#学校与私人的分开)一节仍然适用。

!!! tip "时间有限时的重点"

    - 学校发的平板、学校账号与学校的 Wi-Fi，都当成会被看到的地方
    - 私人的账号、敏感的搜索与对话，用自己的设备与移动网络
    - 不要用学校的邮箱注册私人服务，毕业前备份要留的数据
    - 对学校的做法有疑问，可以找学生代表或学生会，或在期限内提出申诉

!!! note "家长会看你的手机时"

    先读[家长会看手机的时候](#家长会看手机的时候)，再决定要不要改动设置，因为新增密码或关闭位置会被发现。家长伤害或威胁你时，情况紧急就直接用手边的电话报警，中国大陆与台湾拨 `110`，港澳与新马拨 `999`。还可以等的话，在台湾用家人接触不到的电话拨 `113`，社工依法可能要通报并联系你的家人，可以先问清楚会如何处理。

## 学校可以看到的数据 { #学校看得到的数据 }

以下依台湾教育部、县市与厂商的公开文件整理。文件写的是管理者可以做到的事，不代表每所学校都这样做。

| 项目 | 学校或教育单位可以看到 |
|---|---|
| <span class="moved-anchor" id="学校发的平板"></span>学校发的平板 | 使用时间与平板上的 App，上课时老师可以同时看到约 30 位学生的画面[^jamf-qa]。带回家、连上家里的网络时，App 与网站的限制仍然有效。课后能否看到画面，没有查到公开的说明，先当成可以 |
| <span class="moved-anchor" id="学校账号"></span>学校账号 | 账号里的信件与文件，以及云端硬盘的查看、下载与分享记录[^google-admin][^google-logs] |
| <span class="moved-anchor" id="校园网络"></span>校园网络 | 以中山大学为例，无线网络记录登录的账号、使用时间、IP 与设备的识别码[^nsysu-wifi]。连过哪些网站，也要假设可能被看到 |
| <span class="moved-anchor" id="学生证与监视器"></span>学生证与监控摄像头 | 到校与离校的刷卡时间（以台北市为例[^tp-card]），以及监控摄像头的画面 |

**平板**由台湾教育部的移动设备管理系统（MDM）与学校使用的厂商系统管理，台湾教育部每天收集每台平板的使用时间[^hualien][^moe-2024]。学校可以限制 App 与网站，重置平板之后管理设置会自动装回[^jamf-basic]。台湾教育部提供给学校的同意书范例写明，学校保留监管、检查与访问平板的权利，并保存学生的电子邮件与网络访问记录[^thsd][^chjh]。管理者对受管理的 iPad 开启「遗失模式」时，可以查到位置，解除时你会收到通知[^apple-lost]。已经在平板登录过私人账号的话，先退出登录，再用自己的设备更换密码。

**账号**多半是 Google Workspace 或 Microsoft 365。Google 的管理工具可以搜索与导出邮件与文件，查看与分享记录保存 6 个月[^google-vault][^google-logs]。Microsoft 365 有类似的功能，但没有查到教育版是否包含[^ms-ediscovery][^ms-audit]。台北市的 Google 账号由教育局创建，使用数据会进入教育局的报表[^tp-google][^tp-cool]。

**网络**方面，中小学经过台湾教育部的「不当资讯防护系统」，封锁色情、赌博、暴力与毒品等网站，网站被误挡时可以通报维护的中山大学团队[^tanwp][^moe-tanwp]。系统是否保存浏览记录，没有公开资料。大学依各校规定，例如暨南大学的使用记录至少保存 6 个月[^ncnu]。台湾教育部的规范要求学校不得任意窥视用户的数据，但是维护系统安全、有合理怀疑违反校规或配合司法调查时例外[^moe-campus-net]。学校管理的电脑与平板可能经过设置，让管理者查看加密网站的内容，所以不要用来登录私人账号[^ssd]。

**学生证**以台北市为例，数据的收集单位包括教育局、学校、市立图书馆、台北捷运与悠游卡公司，不同意的学生仍可以领取不记名的卡[^tp-card]。学校要使用人脸识别时，台湾教育部的指引规定，未成年学生除了本人，也要取得法定代理人同意，不同意时要提供替代方案[^moe-bio]。2026 年 5 月辅仁大学图书馆发现伪装成烟雾探测器的摄像头之后，台湾教育部要求各校盘点校内有录像功能的设备[^cameras]。

## 学校与私人的分开

- **私人的事用自己的设备与网络**：健康、性别、感情与政治这类搜索与对话，不要用学校的平板、电脑或 Wi-Fi
- **学校账号只做学校的事**：不要用学校的邮箱注册社交媒体或购物网站，也不要在学校的云端硬盘放私人文件。学校账号可能在毕业后停用或删除[^openid]，要留的作品提前备份
- **自己的手机与账号**：家长会看手机的人，先读下一小节再改动。没有这种情况的话，设置手机密码、开启两步验证，并关闭用不到的位置权限，照[一般人平常该做到什么](./everyday-baseline.md)完成。社交账号设成不公开，并检查谁在关注你，步骤见[社交平台的隐私设置](../tools/social-media-settings.md)
- **朋友的照片**：先说好哪些照片不要公开或标注。参加 LGBTQ+ 或政治活动的照片被标注时，不支持的家长或学校可能因此知道你的性倾向或政治参与[^ssd]

### 家长会看手机的时候

先分清楚是哪一种情况，再决定要做什么：

- **家长拿你的手机来看**：可以看到通知、对话、照片与浏览记录。突然新增密码、删光记录或关闭位置分享都容易被发现，先读[会被对方发现的更动](../tools/shared-home.md#会被对方发现的更动)
- **手机加入 Family Link 或家人共享**：到手机的设置里查看「家人共享」、「屏幕使用时间」或「家长控制」。Family Link 的家长可以看到位置、使用的 App 与时间，从家长控制功能里不能查看消息、邮件、Chrome 的浏览记录与过去的搜索[^familylink-see]。家长更改你的账号密码并登录之后，可能看到账号里的邮件与文件，更改时你会收到通知
- **装了其他监控 App**：对话与画面都可能被看到，无痕窗口没有作用

不想让家长看到的内容，用公立图书馆的电脑开无痕窗口查询，用完退出登录并关闭窗口。想找大人谈的话，可以先问对方「哪些事一定要告诉家长或通报」，再决定说多少，因为在台湾，老师遇到疑似受伤害或性别事件时依法要通报。正在受到伤害时直接说出来，通报是为了让大人介入保护你。还没有准备让家人知道性倾向或性别认同的人，先跟[台湾同志咨询热线](./lgbtq.md#台湾)谈。

## 书包与手机的检查规定

高中、初中与小学检查学生的身体、书包或上锁的储物柜，依台湾教育部的注意事项要有特定条件，一般学生要涉嫌犯罪或携带违法、违禁物品，而且经学校紧急会商认定可能危害他人，才能检查。学校的会议事先认定的特定学生，适用另外的条件。检查时至少要有两人执行并全程录像，你想在场时学校应该同意，也可以请一到两位教职员或同学陪同[^discipline]。

手机在上课时被收走，通常是依同一份注意事项的暂时保管，保管期间不得损坏，没有妨害学习或校园安全时要还给学生，或通知家长领回[^discipline]。注意事项里没有查看手机内容的条文。老师要求解锁时：

1. 先问依据与要看的内容，并说明你不同意。不要说谎，也不要抢回手机
2. 请自己信任、看到内容也不会让你受到伤害的大人到场，例如班主任、辅导老师或家人
3. 记下时间、在场的人与对方说的话
4. 被看过之后，用其他设备更换重要账号的密码，并告诉对话里可能受影响的朋友
5. 觉得不合规定时，在期限内申诉（见[提出疑问的渠道](#提出疑问的管道)）

学校可能依校规处理上课使用手机的行为，拒绝解锁是否会另外处分，要看各校的规定。手机交出去之前，可以的话先关机，因为重新开机之后要输入密码才能解锁。

各校的手机使用规定，依台湾教育部 2019 年的原则要邀请学生代表一起讨论，并经校务会议通过[^mobile-rule]。台湾教育部 2025 年提出更严格的草案，2026 年 8 月表示学校仍依 2019 年的原则办理，会再依新修订的《学校卫生法》评估是否修改[^cna-health]。

## 提出疑问的渠道 { #提出疑问的管道 }

先问信息组或学务处：用了哪些平台与监控工具、记录哪些数据、保存多久、谁可以看到。接着依情况选择：

- **自己的数据**：公立学校属于公务机关，你可以依个人资料保护法请求查询、阅览或复制学校保存的个人资料，学校要在 15 天内决定，必要时可以延长 15 天[^pdpa]。私立学校适用非公务机关的规定，同样可以提出请求[^pdpa][^moj-private]
- **学生代表与学生会**：高中的校务会议里，学生代表不得少于成员的 8%，制定生活辅导与奖惩规章的会议也要有学生代表出席，学校应辅导学生成立学生会[^hs-act]。大学的校务会议学生代表不得少于十分之一[^univ-act]。初中与小学的学生只能列席校务会议[^edu-act]
- **申诉**：高中生或学生自治组织认为学校的措施违法或不当、损害自己的权益，可以在知道的隔天起 30 天内以书面向学校申诉，不服再向主管机关申诉[^hs-act]。大学要把申诉制度写在学生手册里[^univ-act]，初中与小学由家长代为申诉[^edu-act]
- **校刊、联署与公开讨论**：把问题写出来，或找同学一起联署。台中女中 2019 年在宿舍装设人脸识别，学生指出事前没有取得同意，学校调查意见之后在 2020 年拆除[^tcgs]

<span class="moved-anchor" id="常听到的理由与回应"></span>学校以安全为由时，可以请学校提出监控让学生更安全的依据。未满 18 岁的学生，也可以引用《儿童权利公约》第 16 条：儿童的隐私与通讯不受恣意或非法干预，这份公约在台湾有国内法的效力[^crc]。

## 本页的来源与核对

本页参考 EFF [Surveillance Self-Defense](https://ssd.eff.org/){target="_blank"} 的〈[Privacy for Students](https://ssd.eff.org/module/privacy-students){target="_blank"}〉改写，该篇审阅日 2020-03-01，以 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.zh-hant){target="_blank"} 授权。

原文以美国学校为例，本页沿用它对校园监控的分类与把学校跟私人分开的建议，其余依注脚的台湾教育部文件、法规、厂商说明与新闻改写成台湾的版本。与原文不同之处由匿名网络社区 anoni.net 负责，不代表 EFF 的立场。

2026 年 11 月核对，手机管理的段落在 12 月补查。各县市与各校的做法不同，你的学校实际用了哪些系统，以学校的公告与规定为准。

## 相关阅读

- [家长与孩子的网络隐私](./parents-youth.md)：跟孩子一起决定的方式，以及家长控制的限制
- [社交平台的隐私设置](../tools/social-media-settings.md)：决定同学、老师、陌生人看得到你什么
- [LGBTQ+ 与性少数的匿名社交](./lgbtq.md)：账号分层与家人控管下的本机痕迹
- [网络封锁的手法与绕过方式](../basics/network-censorship.md)：学校网络的过滤属于哪一种封锁

[^ssd]: [Privacy for Students](https://ssd.eff.org/module/privacy-students){target="_blank"} - EFF Surveillance Self-Defense，审阅日 2020-03-01。
[^hualien]: [花莲县国民中小学促进数位学习载具使用要点](https://xc.hlc.edu.tw/~sljh_www/uploads/tadnews/file/nsn_4454_1_eDU.pdf){target="_blank"} - 花莲县政府，学校转载。
[^moe-2024]: [113 年精进方案推动工作说明](https://www.klgsh.kl.edu.tw/wp-content/uploads/sites/67/2024/05/02-113年精進方案推動工作說明EDU0315-會議版.pdf){target="_blank"} - 教育部资讯及科技教育司，2024-03-15，学校转载。
[^jamf-basic]: [行动载具管理 MDM 研习 iOS 系统初阶操作](https://www.pmai.tn.edu.tw/wp-content/uploads/sites/25/2023/05/112.05.17-行動載具管理MDM研習-第3場次-iOS系統初階操作-講師簡報-05.22更新.pdf){target="_blank"} - 2023-05-18，学校转载。
[^jamf-qa]: [行动载具管理 MDM 研习 iOS 系统高级操作 Q&A](https://www.pmai.tn.edu.tw/wp-content/uploads/sites/25/2023/05/112.05.24-行動載具管理MDM研習-第4場次-iOS系統進階操作-QA.pdf){target="_blank"} - 2023-05-24，学校转载。
[^apple-lost]: [Lock and locate devices](https://support.apple.com/guide/deployment/lock-and-locate-devices-depb980a0be4/web){target="_blank"} - Apple Platform Deployment。
[^thsd]: [111 年推动中小学数位学习精进方案 BYOD & THSD 实施计划第二次征件](https://www.htjh.tp.edu.tw/wp-content/uploads/doc/t230/111%20年推動中小學數位學習精進方案%20-%20BYOD%20&%20THSD%20實施計畫第二次徵件.pdf){target="_blank"} - 教育部，附录 1 同意书参考范例，学校转载。
[^chjh]: [学习载具管理规定及同意书](https://www.chjh.ilc.edu.tw/wp-content/uploads/sites/1482/2024/06/學習載具管理規定及同意書.pdf){target="_blank"} - 宜兰县立中华国中，2024-06。
[^openid]: [教育体系单一签入服务研习 Q&A](https://www.pmai.tn.edu.tw/wp-content/uploads/sites/25/2023/11/112.10.24-教育體系單一簽入服務Open-ID研習-第3場次-QA-1.pdf){target="_blank"} - 2023-10-24，学校转载。
[^tp-google]: [114 年台北市公立高级中等以下各级学校申请 Google Workspace 账号暨酷 AI 学习平台整合推动计划](https://www.cyhs.tp.edu.tw/uploads/1764289157911VPI72CvB.pdf){target="_blank"} - 台北市政府教育局，学校转载。
[^tp-cool]: [Google Workspace 账号暨酷 AI 学习平台整合推动计划说明会](https://www.yaes.tp.edu.tw/uploads/1764809976571rWueBmkT.pdf){target="_blank"} - 台北市政府教育局，2025-11-21，学校转载。
[^google-admin]: [If your account is managed by an administrator](https://support.google.com/accounts/answer/181692?hl=en){target="_blank"} - Google 帐户说明。
[^google-vault]: [Vault 总览](https://knowledge.workspace.google.com/vault/getting-started/vault-overview?hl=zh-Hant){target="_blank"} - Google Workspace 管理说明。Vault 在教育版的 Fundamentals、Standard、Plus 都有，见[比较教育版](https://knowledge.workspace.google.com/admin/getting-started/editions/compare-education-editions?hl=en){target="_blank"}。
[^google-logs]: [云端硬盘记录事件](https://knowledge.workspace.google.com/admin/reports/drive-log-events?hl=zh-Hant){target="_blank"} - Google Workspace 管理说明。保存期间见 [Data retention and lag times](https://knowledge.workspace.google.com/admin/reports/data-retention-and-lag-times?hl=en){target="_blank"}。
[^ms-ediscovery]: [Learn about eDiscovery](https://learn.microsoft.com/en-us/purview/edisc){target="_blank"} - Microsoft Learn。
[^ms-audit]: [Audit solutions overview](https://learn.microsoft.com/en-us/purview/audit-solutions-overview){target="_blank"} - Microsoft Learn。
[^tanwp]: [TANet 不当资讯防护系统说明](https://tnrc.edu.tw/var/file/81/1081/img/613/516993901.pdf){target="_blank"} - 台南区域网路中心转载。
[^moe-tanwp]: [教育部携手国立中山大学创建不当资讯网络防护系统](https://depart.moe.edu.tw/ed2700/News_Content.aspx?n=727087A8A1328DEE&sms=49589CE1E2730CC8&s=92ABD7DA331EAF76){target="_blank"} - 教育部资讯及科技教育司，2023-07-31。
[^nsysu-wifi]: [国立中山大学校园无线网络使用规范](https://regs.nsysu.edu.tw/rule/file/202508291750340674.pdf){target="_blank"} - 国立中山大学。
[^ncnu]: [国立暨南国际大学校园网络使用办法](https://cc.ncnu.edu.tw/var/file/1/1001/img/518267081.pdf){target="_blank"} - 国立暨南国际大学，第十一条。
[^moe-campus-net]: [校园网络使用规范](https://edu.law.moe.gov.tw/LawContent.aspx?id=FL051333){target="_blank"} - 教育部主管法规查询系统。
[^tp-card]: [台北通数位学生证个人资料搜集、处理及利用同意书](https://www.hs.ntnu.edu.tw/static/webroot/G162269182249820/application/NN165528245103404.pdf){target="_blank"} - 台北市政府，学校转载。
[^moe-bio]: [学校使用生物特征辨识技术个人资料保护指引](https://www.sfsh.tn.edu.tw/resource/openfid.php?id=8365){target="_blank"} - 教育部，学校转载。
[^tcgs]: [台中市校园人脸识别系统争议专案报告](https://www.rdec.taichung.gov.tw/media/599098/1091006-4-臺中市校園人臉辨識系統爭議-108課綱前導學校未依課程計畫書執行之亂象暨教學正常化落實情形及各校學生權利-學生代表會議席次保障專案報告-教育局.pdf){target="_blank"} - 台中市政府教育局，2020-10-06。另见[中女中宿舍拟以人脸识别代理舍监 爆隐私争议](https://news.pts.org.tw/article/492908){target="_blank"} - 公视新闻网，2020-09-04。
[^cameras]: [针孔风波引发学生不安 教育部促校园盘点设备](https://udn.com/news/story/6885/9534565){target="_blank"} - 联合新闻网，2026-05-30。另见[辅大针孔案校方说明不被接受 学生会严正抗议提出四项诉求](https://udn.com/news/story/7321/9533832){target="_blank"} - 联合新闻网。
[^discipline]: [学校制定教师辅导与管教学生办法注意事项](https://edu.law.moe.gov.tw/LawContent.aspx?id=GL002147){target="_blank"} - 教育部，2024-02-05 修正，第二十九至三十一点。
[^mobile-rule]: [高级中等以下学校校园行动载具使用原则](https://www.dmps.ptc.edu.tw/uploads/1717381719037f60K6hlx.pdf){target="_blank"} - 教育部，2019-06-17，学校转载，第三点。
[^cna-health]: [学校卫生法三读 教部将评估是否修手机管理规范](https://www.cna.com.tw/news/ahel/202608220171.aspx){target="_blank"} - 中央社，2026-08-22。草案内容见[校园手机使用原则草案 国中小集中保管、高中由亲师生议定](https://www.cna.com.tw/news/ahel/202505210073.aspx){target="_blank"} - 中央社，2025-05-21。
[^pdpa]: [个人资料保护法](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=I0050021){target="_blank"} - 全国法规资料库，第 3、10、13 条。
[^moj-private]: [法务部 102 年 6 月 24 日法律字第 10200571790 号书函](https://laws.gov.taipei/law/Interpretation/Content/FE259819){target="_blank"} - 台北市法规查询系统转载，私立学校属非公务机关。
[^hs-act]: [高级中等教育法](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=H0060043){target="_blank"} - 全国法规资料库，第 25、53、54、55 条。
[^univ-act]: [大学法](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=H0030001){target="_blank"} - 全国法规资料库，第 15、33 条。
[^edu-act]: [国民教育法](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=H0070001){target="_blank"} - 全国法规资料库，第 19、45 条。
[^familylink-see]: [Add & manage supervision on a current Google Account](https://support.google.com/families/answer/9055704?hl=en){target="_blank"} - Google For Families 说明，查证日 2026-12。
[^crc]: [儿童权利公约施行法](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0050193){target="_blank"} - 全国法规资料库，第 2 条。

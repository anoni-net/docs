---
title: 从你的身分开始
subtitle: 依身分挑一条阅读路径
description: 依照一般大众、公民团体、新闻媒体、独立记者、开源科技开发者五种身分，各给一条起步的阅读路径。每条路径都指向站上既有的文章，分成二十分钟与一周两种深度。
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

# :material-sign-direction: 从你的身分开始

站上的页面不少，第一次进来很难判断哪几篇跟自己有关。下面依身分各给一条起步路径，二十分钟的版本先读三篇，一周的版本再补十篇上下。公民团体、新闻媒体、独立记者三条写在本页，一般大众另成一页。开发者那张卡片连到社区首页的参与页，依手上的资源分成四条参与路线。

每条路径都指向站上既有的文章，本身不写新的内容。想直接找某个风险的完整处理流程，到[场景](../scenarios/index.md)看，那里按处境分篇。

## 五个入口

<div class="grid cards" markdown>

- :material-account-outline:{ .lg .middle style="color: var(--cat-privacy);" } **一般大众**

    ---

    没有特殊处境，只是不想被平台与广告商过度侧写。从最低成本的调整开始，也是其他四种身分共用的基线。

    [:octicons-arrow-right-24: 一般大众的起步路径](./everyone.md)

- :material-account-group:{ .lg .middle style="color: var(--brand-cyan-500);" } **公民团体**

    ---

    倡议组织、社福团体、研究型 NGO 的专职人员与志愿者。组织数据盘点、匿名线索渠道、匿名捐款与个人信息保护的限制。

    [:octicons-arrow-right-24: 公民团体的起步路径](#civil-society)

- :material-newspaper-variant-outline:{ .lg .middle style="color: var(--cat-privacy);" } **新闻媒体**

    ---

    编辑台、法务与 IT 都在的媒体组织。公开的收件渠道、素材保存与调取应对、查证时不烧掉来源。

    [:octicons-arrow-right-24: 新闻媒体的起步路径](#media)

- :material-account-edit-outline:{ .lg .middle style="color: var(--cat-privacy);" } **独立记者**

    ---

    自由撰稿人、独立媒体的一人团队、公民记者。同一台设备怎么分层、一个人怎么收线索、出国采访的准备。

    [:octicons-arrow-right-24: 独立记者的起步路径](#independent-journalist)

- :material-console:{ .lg .middle style="color: var(--brand-cyan-500);" } **开源科技开发者**

    ---

    会架服务器、会写程序、会处理数据、会写文档的人。架设节点、观测数据分析、校园提案、文档与翻译，四条可以认领的线。

    [:octicons-arrow-right-24: 开发者的参与路径](https://anoni.net/zh-cn/join/){target="_blank"}

</div>

## 把一条路径存进设备

选好身分之后，可以把该路径连到的页面一次存进手机或电脑，没有网络时照样能读。Tor Browser 与 onion、IPFS 版不提供离线功能，原因见[离线阅读](../offline.md)。

<div id="start-offline"></div>

<script src="../js/offline-library.js"></script>

## 公民团体 {#civil-society}

适用倡议组织、社福团体、研究型 NGO、地方社区的专职人员与长期志愿者。组织的处境跟个人不同，你要保护的东西通常属于别人，捐款人、服务对象、愿意说话的内部员工，出问题时承担后果的也是他们。

二十分钟的版本先建立判断依据，一周的版本补到能实际调整组织的做法。

### 你大概正在处理的三件事 {#civil-society-situations}

#### 组织的数据散在各种免费服务上

共用的表单、群组聊天室、成员个人邮箱转寄的文件。真的出事时很难盘点哪些数据还在谁手上，谁的访问权限从来没有收回。先把要保护的东西与要防的对手写下来，后面选工具才有依据。

先填 [威胁模型清单](../utils/threat-model.md)，三题答完会产出一份可以带进会议讨论的摘要。

#### 有人想提供线索，却不敢用实名渠道

对方可能是体制内的员工、当事人，或不想曝光的目击者。一般的表单与邮箱会留下可比对的记录，对方需要一条能自己判断风险的通道。

看 [上传机敏信息流程](https://anoni.net/zh-cn/join/upload-sensitive/){target="_blank"}，社区自己在用的那条通道就是这样做的：文件传上自架的 Send，链接设成一次下载就失效并加上密码，再把链接给收件人。

#### 捐款人不想留下记录，组织仍需开立收据

公益劝募条例、政治献金法与洗钱防制在这里互相牵制，可行的空间比多数人想的窄。

看 [倡议组织的匿名捐款渠道](https://anoni.net/zh-cn/join/payments-research/nonprofit-donation/){target="_blank"}，组织方与捐款人两种角色分开写。

### 二十分钟：先读这三篇 {#civil-society-20min}

1. [威胁模型清单](../utils/threat-model.md)：三题答完会标出答案里的错配，例如对手填到国家级、成本却填最低。填的内容默认不存，重新加载就没了，要留可以用 passkey 加密存在设备上
2. [社运行动者的数字准备](../scenarios/activist.md)：动员前、行动现场、行动之后的逐步建议，可以当成组织成员的共用基线
3. [匿名通讯工具比较](../tools/messaging-comparison.md)：决定组织对内对外各用哪一套之前先看

### 一周：把基本功补起来 {#civil-society-week}

#### 组织内部的协作

- [威胁模型如何建立](../basics/threat-model.md)：清单背后的三题怎么想出来的，带团队讨论时需要这一篇
- [Metadata 是什么，为什么重要](../basics/metadata.md)：谁跟谁在什么时候联络过，内容加密挡不住这一层
- [什么是 CryptPad](../tools/what-is-cryptpad.md)：共笔与表单的替代方案
- [沟通与协作工具](https://anoni.net/zh-cn/services/){target="_blank"}：Matrix、CryptPad、Send、表单，社区自架的几套都开放使用

#### 组织的网站

- [组织网站遇到重大漏洞时的确认与应对](https://anoni.net/zh-cn/join/org-website-vulnerability/){target="_blank"}：网站的哪一层归谁更新、要问主机商或外包商什么，以及修补后的检查

#### 对外的线索与捐款

- [上传机敏信息流程](https://anoni.net/zh-cn/join/upload-sensitive/){target="_blank"}：社区自己在用的那条通道，文件走自架的 Send，链接会自动失效
- [文件 metadata 清除器](../utils/strip-metadata.md)：发布素材前在浏览器里清干净，文件不会送出去
- [倡议组织的匿名捐款渠道](https://anoni.net/zh-cn/join/payments-research/nonprofit-donation/){target="_blank"}：完整流程与法规限制

#### 台湾的法规 {#civil-society-law}

下面三篇以台湾脉络撰写，其他地区读者请对照自身处境评估。

- [台湾个资法 2025 修法](https://anoni.net/zh-cn/join/privacy-guide/pdpa/){target="_blank"}：组织持有个人信息的义务有变动
- [揭弊者保护法的技术观察](https://anoni.net/zh-cn/join/privacy-guide/whistleblower/){target="_blank"}：内部员工愿意说话时，法律保护到哪里
- [治理章程](https://anoni.net/zh-cn/about/governance/){target="_blank"}：社区自己的决策方式与争议处理，需要写组织章程时可以参考

### 个人的基线也要顾 {#civil-society-baseline}

组织的制度做好了，成员个人的账号被盗一样会把整条线拉开。下面两篇跟身分无关，每一种处境都适用。

- [一般人平常该做到什么](../scenarios/everyday-baseline.md)：依实际效果排序的做法，二十分钟读完
- [常被误认为匿名的网络](../basics/mistaken-for-anonymity.md)：加密 DNS、IPFS 这类工具为什么不等于匿名，以及判断任何工具的四个提问

### 带得走的东西 {#civil-society-take-away}

- 威胁模型清单答完按「复制摘要」，贴进组织的共笔或会议记录，换人接手时不用重问一次
- [沟通与协作工具](https://anoni.net/zh-cn/services/){target="_blank"}的 Matrix、CryptPad 与 Send 都开放社区使用，不需要另外架
- 有问题到 [Matrix 公开 room](https://anoni.net/zh-cn/services/){target="_blank"} 问，需要传敏感文件寄 [whisper@anoni.net](mailto:whisper@anoni.net)

### 这条路径没有处理的 {#civil-society-not-covered}

- **成员个人在集会现场的准备**：[社运行动者的数字准备](../scenarios/activist.md)有写，路径里列的是组织层面的部分
- **账号已经被盗、设备已经遗失**：先看 [紧急求救](../help/index.md)
- **香港与澳门的组织**：上面的法规段落全部以台湾脉络撰写。2020 年《国安法》与 2024 年《维护国家安全条例》之后，香港的倡议组织面对的风险层级与可用的求助渠道都跟台湾差距很大，请对照自身处境重新评估
- **在中国大陆运作的组织**：处境与上面的假设差距最大，[在中国大陆的公开平台传播信息](../scenarios/mainland-speech.md)比这一节贴近，建议先读那一篇

## 新闻媒体 {#media}

适用有编辑台、法务与 IT 的媒体组织。组织能做到的事跟个人不同，收件渠道、素材保存、刊出后的记录清理都需要跨部门对齐，一个记者自己改工具解决不了。

想找个人层级的做法，看[独立记者](#independent-journalist)那一节。

### 你大概正在处理的三件事 {#media-situations}

#### 官网有联络邮箱，却没有一条来源敢用的通道

一般邮箱会在寄件端与收件端各留一份记录，寄信的人也无从判断风险。愿意提供内部文件的人多半清楚这一点，所以他们选择不寄。

看[公开的安全收件管道](../scenarios/journalist.md#公开的安全收件管道)，里面说明一条可公开的渠道需要哪些条件。

#### 素材散在记者的个人设备与各种云端

采访录音、拍到的文件、通讯记录，分别落在个人手机、私人云盘与公司邮箱。真的收到调取要求时，编辑台通常答不出来哪些东西还留着、留在谁手上。

看[媒体侧的记录](../scenarios/journalist.md#媒体侧的记录)，处理的正是组织这一层。

#### 收到疑似内部文件，需要在不烧掉来源的前提下查证

查证动作本身会留下痕迹。向第三方求证的问法、报导写出来的细节，都可能把范围缩小到只剩几个人。

看[报导细节的来源指纹](../scenarios/journalist.md#报导细节的来源指纹)。

### 二十分钟：先读这三段 {#media-20min}

1. [公开的安全收件管道](../scenarios/journalist.md#公开的安全收件管道)：对外要先有一条渠道，其余都建立在上面
2. [威胁模型清单](../utils/threat-model.md)：三题答完会产出一份摘要，适合带进编辑台会议讨论。填的内容留在浏览器分页里，不会存到任何地方
3. [媒体侧的记录](../scenarios/journalist.md#媒体侧的记录)：组织保存了什么、保存多久，决定被调取时交得出什么

### 一周：把制度补起来 {#media-week}

#### 建立收件渠道

- [OnionShare](../tools/onionshare.md)：来源不需要注册账号就能传文件给你
- [上传机敏信息流程](https://anoni.net/zh-cn/join/upload-sensitive/){target="_blank"}：社区自己在用的那条通道，文件走自架的 Send，链接会自动失效
- [匿名通讯工具比较](../tools/messaging-comparison.md)：后续联络走哪一套

#### 素材的保存与清理

- [Metadata 是什么，为什么重要](../basics/metadata.md)：文件本身以外还带了什么
- [文件 metadata 清除器](../utils/strip-metadata.md)：发布前在浏览器里清干净，文件不会送出去
- [加密储存](../scenarios/journalist.md#加密储存)：素材留在哪里、谁有钥匙

#### 查证与刊出

- [隐形字符检测](../utils/invisible.md)：有一节专门说明记者查证时怎么避免烧掉来源，文件里的隐形标记是常见的追人手法
- [报导细节的来源指纹](../scenarios/journalist.md#报导细节的来源指纹)：哪些细节写出去就缩小了范围
- [报导刊出后的整理](../scenarios/journalist.md#报导刊出后的整理)：记者端、来源端、媒体端各自要做的事

#### 三地的法规脉络 {#media-law}

- [法规与通讯记录](../scenarios/journalist.md#法规与通讯记录)：台湾调取的门槛与实务
- [香港的脉络](../scenarios/journalist.md#香港的脉络)：2020 年《国安法》之后的差异
- [中国大陆的脉络](../scenarios/journalist.md#中国大陆的脉络)：风险最重的一端在境内协作者身上
- [揭弊者保护法的技术观察](https://anoni.net/zh-cn/join/privacy-guide/whistleblower/){target="_blank"}：台湾的内部员工愿意说话时，法律保护到哪里

### 个人的基线也要顾 {#media-baseline}

编辑台的制度做好了，记者个人的账号被盗一样会把来源暴露出去。下面两篇跟身分无关，每一种处境都适用。

- [一般人平常该做到什么](../scenarios/everyday-baseline.md)：依实际效果排序的做法，二十分钟读完
- [常被误认为匿名的网络](../basics/mistaken-for-anonymity.md)：加密 DNS、IPFS 这类工具为什么不等于匿名，以及判断任何工具的四个提问

### 带得走的东西 {#media-take-away}

- 威胁模型清单答完按「复制摘要」，贴进编辑台的共笔，换人接手时不用重问一次
- [隐形字符检测](../utils/invisible.md)与[文件 metadata 清除器](../utils/strip-metadata.md)都在浏览器里执行，不送出任何数据，可以直接推荐给整个编辑台
- 有问题到 [Matrix 公开 room](https://anoni.net/zh-cn/services/){target="_blank"} 问，需要传敏感文件寄 [whisper@anoni.net](mailto:whisper@anoni.net)

### 这条路径没有处理的 {#media-not-covered}

- **记者个人的设备与账号分层**：见[独立记者](#independent-journalist)那一节，写的是个人能自己完成的部分
- **出国采访与研讨会**：见[出差与研讨会的数字准备](../scenarios/asia-travel.md)
- **已经发生的安全事件**：先看[紧急求救](../help/index.md)

## 独立记者 {#independent-journalist}

适用自由撰稿人、独立媒体的一人团队、公民记者。面对的威胁跟大型媒体的记者相同，可以投入的成本与能仰赖的支援差很多，所以优先顺序需要重排。

有编辑台、法务与 IT 的组织，看[新闻媒体](#media)那一节。

### 你大概正在处理的三件事 {#independent-journalist-situations}

#### 一台手机与一台笔记本，承载采访与生活的全部

同一支手机联络来源、联络家人、登录银行。设备遗失或被查扣时，失去的东西是整批的，来源的联络记录也在里面。

先看[怎么维持多个网络身分](../basics/multiple-identities.md)，分层的通用做法都在那一篇。

#### 没有机构邮箱，来源只能从个人社交账号找到你

对方在你的公开账号私信，消息内容与双方的关联都留在平台上。你需要一条能公开贴出来、对方自己就能评估风险的通道。

看[公开的安全收件管道](../scenarios/journalist.md#公开的安全收件管道)，一个人也做得起来。

#### 出国采访，设备要过海关

入境查验设备在部分地区是常态，解锁与否都有代价。里面若有来源的联络记录，风险由对方承担。

看[出差与研讨会的数字准备](../scenarios/asia-travel.md)，十四地逐一整理。

### 二十分钟：先读这三篇 {#independent-journalist-20min}

1. [记者保护消息来源](../scenarios/journalist.md)：从第一次接触到报导刊出的完整流程，先通读一次建立全貌
2. [威胁模型清单](../utils/threat-model.md)：三题答完会标出答案里的错配，例如对手填到国家级、成本却填最低。填的内容默认不存，重新加载就没了，要留可以用 passkey 加密存在设备上
3. [怎么维持多个网络身分](../basics/multiple-identities.md)：一个人要撑起多重身分，靠的是规则而非工具

### 一周：把基本功补起来 {#independent-journalist-week}

#### 把工作与生活分开

- [邮件别名怎么用，以及它把信任交给谁](../tools/email-alias.md)：注册用的邮箱与采访用的邮箱分开，成本很低
- [密码管理器入门](../tools/password-manager.md)：分层之后账号会变多，人脑记不住
- [密语与密码生成器](../utils/passphrase.md)：在浏览器里生成，不送出任何数据
- [匿名通讯工具比较](../tools/messaging-comparison.md)：跟来源联络走哪一套

#### 一个人也做得到的几件事

- [什么是 Tor](../tools/what-is-tor.md)：查资料时不让对方看到你在查
- [OnionShare](../tools/onionshare.md)：来源不用注册账号就能传文件给你，不需要架服务器
- [什么是 Tails](../tools/what-is-tails.md)：处理特别敏感的素材时，换一个干净的操作环境
- [文件 metadata 清除器](../utils/strip-metadata.md)：发稿前清掉照片与文档里的座标与设备信息

#### 出门采访

- [出差与研讨会的数字准备](../scenarios/asia-travel.md)：东亚与东南亚十四地的审查、SIM 实名与入境查机对照，目的地不在清单上时，[复制页内的 prompt](../scenarios/asia-travel.md#ai-briefing) 请自己的 AI 整理一份

#### 三地的法规脉络 {#independent-journalist-law}

- [法规与通讯记录](../scenarios/journalist.md#法规与通讯记录)：台湾调取的门槛与实务
- [香港的脉络](../scenarios/journalist.md#香港的脉络)：2020 年《国安法》之后的差异
- [中国大陆的脉络](../scenarios/journalist.md#中国大陆的脉络)：风险最重的一端在境内协作者身上

### 个人的基线也要顾 {#independent-journalist-baseline}

一个人工作的时候，个人的基线就是工作的基线，同一组账号与同一台设备两边都在用。下面两篇跟身分无关，每一种处境都适用。

- [一般人平常该做到什么](../scenarios/everyday-baseline.md)：依实际效果排序的做法，二十分钟读完
- [常被误认为匿名的网络](../basics/mistaken-for-anonymity.md)：加密 DNS、IPFS 这类工具为什么不等于匿名，以及判断任何工具的四个提问

### 带得走的东西 {#independent-journalist-take-away}

- 威胁模型清单答完按「复制摘要」，贴到你自己选的地方，换题目时回头再填一次
- [隐形字符检测](../utils/invisible.md)：取得文件先扫一次，隐形标记是常见的追人手法
- [沟通与协作工具](https://anoni.net/zh-cn/services/){target="_blank"}的 Matrix、CryptPad 与 Send 都开放使用，一人团队不必自己架
- 有问题到 [Matrix 公开 room](https://anoni.net/zh-cn/services/){target="_blank"} 问，需要传敏感文件寄 [whisper@anoni.net](mailto:whisper@anoni.net)

### 这条路径没有处理的 {#independent-journalist-not-covered}

- **机构层级的素材保存与调取应对**：见[新闻媒体](#media)那一节
- **已经发生的安全事件**：先看[紧急求救](../help/index.md)
- **在中国大陆工作的记者**：处境与上面的假设差距最大，[在中国大陆的公开平台传播信息](../scenarios/mainland-speech.md)贴近得多，建议先读那一篇

## 跟站上其他入口的差别

| 你想找的 | 去哪里 |
|---|---|
| 我是谁，该从哪几篇开始读 | 本页 |
| 我面对某个风险，要完整的处理流程 | [场景](../scenarios/index.md) |
| 某个工具的用途、限制与设置 | [工具](../tools/index.md) |
| 匿名、隐私、metadata 这些词的意思 | [概念](../basics/index.md) |
| 我想加入社区一起做事 | [社区参与](https://anoni.net/zh-cn/join/){target="_blank"} |
| 现在就需要找到人求助 | [紧急求救](../help/index.md) |

## 地区差异请自行评估

上面三条路径与一般大众那一页的法规段落多数以台湾脉络撰写，社区的直接经验也在台湾。中国大陆、香港、澳门读者阅读时请对照自身处境重新评估，风险层级与可用的求助渠道差距很大。

在中国大陆的读者，[在中国大陆的公开平台传播信息](../scenarios/mainland-speech.md)写的是实名与网号网证之后的环境，比五个身分入口更贴近你的处境，建议先读那一篇。

## 找不到你的身分

这五种身分是社区目前接触最多的对象，涵盖不到的处境还很多。到 [Matrix 公开 room](https://anoni.net/zh-cn/services/){target="_blank"} 说明你的状况，会帮助我们判断下一个入口页要写哪一种。有实务经验想分享，也可以匿名寄到 [whisper@anoni.net](mailto:whisper@anoni.net)。

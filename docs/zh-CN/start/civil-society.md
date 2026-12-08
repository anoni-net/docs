---
title: 公民团体
description: 给公民团体与倡议组织的起步路径。从组织数据盘点开始，接到匿名线索渠道、匿名捐款与台湾个人信息保护法规的实务限制，二十分钟与一周两种深度。
icon: material/account-group
# 這條路徑含有場景頁。start/index.md 的路徑下載按鈕旁會掛敏感提醒，
# 由 hooks/offline_index.py 經 offline-index.json 的 paths 帶過去。
offline_caution: true
---

# :material-account-group: 公民团体从这里开始

适用倡议组织、社福团体、研究型 NGO、地方社区的专职人员与长期志愿者。组织的处境跟个人不同，你要保护的东西通常属于别人，捐款人、服务对象、愿意说话的内部员工，出问题时承担后果的也是他们。

下面的路径都指向站上既有的文章。二十分钟的版本先建立判断依据，一周的版本补到能实际调整组织的做法。

## 你大概正在处理的三件事

### 组织的数据散在各种免费服务上

共用的表单、群组聊天室、成员个人邮箱转寄的文件。真的出事时很难盘点哪些数据还在谁手上，谁的访问权限从来没有收回。先把要保护的东西与要防的对手写下来，后面选工具才有依据。

先填 [威胁模型清单](../utils/threat-model.md)，三题答完会产出一份可以带进会议讨论的摘要。

### 有人想提供线索，却不敢用实名渠道

对方可能是体制内的员工、当事人，或不想曝光的目击者。一般的表单与邮箱会留下可比对的记录，对方需要一条能自己判断风险的通道。

看 [上传机敏信息流程](https://anoni.net/zh-cn/join/upload-sensitive/){target="_blank"}，社区自己在用的那条通道就是这样做的：文件传上自架的 Send，链接设成一次下载就失效并加上密码，再把链接给收件人。

### 捐款人不想留下记录，组织仍需开立收据

公益劝募条例、政治献金法与洗钱防制在这里互相牵制，可行的空间比多数人想的窄。

看 [倡议组织的匿名捐款渠道](https://anoni.net/zh-cn/join/payments-research/nonprofit-donation/){target="_blank"}，组织方与捐款人两种角色分开写。

## 二十分钟：先读这三篇

1. [威胁模型清单](../utils/threat-model.md)：三题答完会标出答案里的错配，例如对手填到国家级、成本却填最低。填的内容留在浏览器分页里，重新整理就没了
2. [社运行动者的数字准备](../scenarios/activist.md)：动员前、行动现场、行动之后的逐步建议，可以当成组织成员的共用基线
3. [匿名通讯工具比较](../tools/messaging-comparison.md)：决定组织对内对外各用哪一套之前先看

## 一周：把基本功补起来

### 组织内部的协作

- [威胁模型如何建立](../basics/threat-model.md)：清单背后的三题怎么想出来的，带团队讨论时需要这一篇
- [Metadata 是什么，为什么重要](../basics/metadata.md)：谁跟谁在什么时候联络过，内容加密挡不住这一层
- [什么是 CryptPad](../tools/what-is-cryptpad.md)：共笔与表单的替代方案
- [沟通与协作工具](https://anoni.net/zh-cn/services/){target="_blank"}：Matrix、CryptPad、Send、表单，社区自架的几套都开放使用

### 组织的网站

- [组织网站遇到重大漏洞时的确认与应对](https://anoni.net/zh-cn/join/org-website-vulnerability/){target="_blank"}：网站的哪一层归谁更新、要问主机商或外包商什么，以及修补后的检查

### 对外的线索与捐款

- [上传机敏信息流程](https://anoni.net/zh-cn/join/upload-sensitive/){target="_blank"}：社区自己在用的那条通道，文件走自架的 Send，链接会自动失效
- [文件 metadata 清除器](../utils/strip-metadata.md)：发布素材前在浏览器里清干净，文件不会送出去
- [倡议组织的匿名捐款渠道](https://anoni.net/zh-cn/join/payments-research/nonprofit-donation/){target="_blank"}：完整流程与法规限制

### 台湾的法规

下面三篇以台湾脉络撰写，其他地区读者请对照自身处境评估。

- [台湾个资法 2025 修法](https://anoni.net/zh-cn/join/privacy-guide/pdpa/){target="_blank"}：组织持有个人信息的义务有变动
- [揭弊者保护法的技术观察](https://anoni.net/zh-cn/join/privacy-guide/whistleblower/){target="_blank"}：内部员工愿意说话时，法律保护到哪里
- [治理章程](https://anoni.net/zh-cn/about/governance/){target="_blank"}：社区自己的决策方式与争议处理，需要写组织章程时可以参考

## 个人的基线也要顾

组织的制度做好了，成员个人的账号被盗一样会把整条线拉开。下面两篇跟身分无关，每一种处境都适用。

- [一般人平常该做到什么](../scenarios/everyday-baseline.md)：依实际效果排序的做法，二十分钟读完
- [常被误认为匿名的网络](../basics/mistaken-for-anonymity.md)：加密 DNS、IPFS 这类工具为什么不等于匿名，以及判断任何工具的四个提问

## 带得走的东西

- 威胁模型清单答完按「复制摘要」，贴进组织的共笔或会议记录，换人接手时不用重问一次
- [沟通与协作工具](https://anoni.net/zh-cn/services/){target="_blank"}的 Matrix、CryptPad 与 Send 都开放社区使用，不需要另外架
- 有问题到 [Matrix 公开 room](https://anoni.net/zh-cn/services/){target="_blank"} 问，需要传敏感文件寄 [whisper@anoni.net](mailto:whisper@anoni.net)

## 这条路径没有处理的

- **成员个人在集会现场的准备**：[社运行动者的数字准备](../scenarios/activist.md)有写，路径里列的是组织层面的部分
- **账号已经被盗、设备已经遗失**：先看 [紧急求救](../help/index.md)
- **香港与澳门的组织**：上面的法规段落全部以台湾脉络撰写。2020 年《国安法》与 2024 年《维护国家安全条例》之后，香港的倡议组织面对的风险层级与可用的求助渠道都跟台湾差距很大，请对照自身处境重新评估
- **在中国大陆运作的组织**：处境与上面的假设差距最大，[在中国大陆的公开平台传播信息](../scenarios/mainland-speech.md)比这一页贴近，建议先读那一篇

---
title: 关于文档站
description: anoni.net 文档站写给谁、与社区首页如何分工、如何写成、三个语言版本的关系、错误如何更正，以及内容的授权。社区本身的介绍在 anoni.net。
icon: material/book-information-variant
---

# :material-book-information-variant: 关于文档站

文档站写给刚开始接触匿名网络与隐私的人，读者不需要先知道 Tor、.onion 是什么。内容从概念、工具到不同处境的准备，写成读完就能照着做的步骤，也追踪台湾的网络观测与相关法规。内容由匿名网络社区 anoni.net 的成员撰写与维护，源文件与修改记录都公开在 [GitHub](https://github.com/anoni-net/docs){target="_blank"}。

整站可以存进手机或电脑，网络受限或断线时照样能读，做法见[离线阅读](../offline.md)。

社区的介绍、参与方式与自架服务在 [anoni.net](https://anoni.net/zh-cn/about/){target="_blank"}，这一页只谈文档站本身。

## 文档站与 anoni.net 的分工

一页内容要放在哪里，看它写给谁。读之前需要先懂 Tor 的内容放在 [anoni.net](https://anoni.net/zh-cn/){target="_blank"}，例如架设 Tor 中继节点、网桥与 onion 服务的指南，以及读懂 OONI 观测数据的方法，读者是要运营节点或自己分析数据的技术同好。不需要先懂 Tor、读完就能保护自己的内容放在文档站。写新内容前不确定该放哪一边，可以先在 Matrix 上询问。

## 内容范围

| 分类 | 内容 |
|---|---|
| [开始](../start/index.md) | 按身份整理的起步路径，从公民团体、媒体到一般读者 |
| [指南](../guides/index.md) | 概念、工具、场景三个层次由浅到深，另有外部研究报告的中译 |
| [在地脉络](../taiwan/index.md) | 台湾的连线观测、法规与制度 |
| [小工具](../utils/index.md) | 在浏览器里运行的工具，数据不会上传 |
| [软件更新日志](../changelog/index.md) | 匿名网络工具与常用操作系统的版本更新 |
| [博客存档](../blog/index.md) | 2026 年 12 月以前的外部文章翻译与文档站更新，之后不再新增 |

关注的范围是华语六地区（中国大陆、香港、澳门、新加坡、马来西亚、台湾），以及在各地之间移动的华语用户。台湾是社区唯一能以第一手经验发言的地方，其他地区依据公开资料与当地联系人的说法撰写，用到二手材料的段落会在页面上标明。

## 写作与审稿

写作风格与文件格式、PR 流程分别写在社区首页的[写作风格规范](https://anoni.net/zh-cn/join/writing-style/){target="_blank"}与[贡献者百科](https://anoni.net/zh-cn/join/contributor-handbook/){target="_blank"}。每一个修改都经过 PR，提交时先由 linter 检查标点与句型，合并前经过维护者审阅。

社区不限制贡献者使用哪一家的 AI 工具协助写作与翻译，AI 的产出跟人工撰写走同一套流程。文章里的数字、引文与来源链接，提交 PR 的人要实际点开核对，并为内容负责。

内容不提供可被滥用的操作配方，引用他人的观测时不揭露个人账号，涉及受害者与未公开研究的资料走[上传敏感信息流程](https://anoni.net/zh-cn/join/upload-sensitive/){target="_blank"}。

## 三个语言版本

- **正体中文**是正本，新文章先写正体中文
- **简体中文**从正体中文同步，词汇与政治措辞调整成简体中文读者惯用的说法
- **英文**是另外整理的版本，不逐页对应。英文世界已经有人写得更完整的主题，英文版直接链接过去

翻译的做法与分工见[中文化与文档翻译](https://anoni.net/zh-cn/join/i18n/){target="_blank"}。三个语言版本不一定同时上线，简体中文与英文按人力陆续补上。

## 更正

写错的地方直接修改原文，影响读者做法的更正另外写成公告。公告说明改了什么、依据在哪里，以及照着旧版做过准备的人要补上什么，例如 [2026/08 的更正回顾](../blog/posts/docs-corrections-202608.md)与 [2026/09 的文档站更新回顾](../blog/posts/site-updates-202609.md)。

发现错误或过时的内容，可以到 [GitHub 开 Issue](https://github.com/anoni-net/docs/issues){target="_blank"}，或写信到 <whisper@anoni.net>（PGP 公钥见[联系页](https://anoni.net/zh-cn/contact/#pgp){target="_blank"}）。

## 阅读方式

文档站同时发布成标准网站、Tor onion 与 IPFS 镜像三份，内容相同，差别在过程中谁可以看到什么，见[你正在用哪一种方式阅读](./how-you-are-reading.md)。标准网站另外可以存进设备，没有网络时照样能读，见[离线阅读](../offline.md)。

## 授权

内容以 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.zh-hans){target="_blank"} 授权，转载或改作时注明出处即可，写法是「anoni.net 文档站，页面网址，CC BY 4.0」。

少数外部资料沿用原始的授权，例如互动作品用到的 OONI 数据是 CC BY-NC-SA 4.0，清单见 repo 根目录的 [`NOTICE`](https://github.com/anoni-net/docs/blob/main/NOTICE){target="_blank"}。程序代码的授权另外标示，Tor 中继节点观测（Pulse）是 MIT，OONI 观测覆盖率（ASN Coverage）是 GPL-3.0。

## 相关阅读

- [贡献者百科](https://anoni.net/zh-cn/join/contributor-handbook/){target="_blank"}
- [中文化与文档翻译](https://anoni.net/zh-cn/join/i18n/){target="_blank"}
- [文档站的视觉规范](https://github.com/anoni-net/docs/blob/main/docs/VISUAL_GUIDE.md){target="_blank"}（GitHub 上的说明文件，正体中文）
- [品牌素材](https://anoni.net/zh-cn/brand/){target="_blank"}
- [社区首页 anoni.net](https://anoni.net/zh-cn/){target="_blank"}

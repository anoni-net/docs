---
title: 工具层
subtitle: 工具的选择、比较与加固
description: 匿名网络工具的入门索引，依连线、环境、观测、日常基本功四个层次分群，帮你判断自己这个情境该先读哪几篇。
icon: material/toolbox-outline
---

# :material-toolbox-outline: 工具层

读完[概念层](../basics/index.md)后，这个分类介绍几个在匿名网络讨论中最常被提到的工具。文章按连线、环境、观测、日常基本功四个层次排列，每个层次解决一类问题，挑跟你情境相关的那一群开始读就好，不必整本看完。动工具之前可以先看 [威胁模型如何建立](../basics/threat-model.md)，确认自己在抗谁，避免「工具当答案」的误区。

## 四个层次的关系 { #先看这篇 }

<figure markdown="span">
    <img class="diagram-tall" src="https://assets.anoni.net/diagrams/tool-layers-v4.zh-CN.svg"
        alt="四个工具层的结构关系。连线层的 Tor 工具家族是核心，环境层的匿名操作系统把整个连线层包在里面，让系统预设走 Tor 而且关机不留痕迹。观测层独立在旁边，记录的是连线遇到了什么，把封锁与降速转成有时间、地点、ASN 的公开数据，它不保护连线。日常隐私基本功横跨在最底下，通讯软件、密码管理与匿名支付这些不管你用哪一层都要。四层不是阶梯，挑跟情境相关的那一群读就好。">
    <figcaption>四层之间，哪一层包住哪一层。四层不是阶梯，也没有先后顺序。挑跟你情境相关的那一群读就好，判断依据回到威胁模型。</figcaption>
</figure>

环境层把连线层整个包在里面，所以装了 Tails 等于同时有了连线层。观测层独立在旁边，记录连线遇到了什么，本身不保护连线。日常基本功横跨在最底下，不管上面用哪一层都要。匿名、隐私与规避审查的差别，以及新闻媒体、公民团体为什么需要匿名网络，写在社区首页的[匿名网络](https://anoni.net/zh-cn/about/anonymity-network/){target="_blank"}。

## 连线层：Tor 工具家族

想匿名浏览、传档的人，从这群开始。其中 Signal Proxy 与 VPN 两篇不属于 Tor 家族，同样是绕行封锁会用到的连接工具，放这里对照着读。想开一个浏览器分页，为受审查地区的人转发 Tor 连接，见社区首页的 [Tor Snowflake 网桥](https://anoni.net/zh-cn/join/tor-snowflake/){target="_blank"}。

- [什么是 Tor](./what-is-tor.md)：Tor 如何使用、跟 VPN 差在哪、什么时候不该用。
- [Tor Browser 进阶设定](./tor-browser-advanced.md)：网桥、安全等级、Onion 站点与身分隔离。
- [手机上的 Tor](./tor-browser-mobile.md)：Android 的官方 Tor Browser 与 iOS 的 Onion Browser，安装、第一次启动、确认连接真的经由 Tor，以及什么时候该改用电脑。
- [经 Tor 可以看的台湾新闻网站](./taiwan-news-over-tor.md)：在中国被封锁、经 Tor 实际测试过打得开的 20 个网站，以及打不开时的处理方式。
- [Signal Proxy](./signal-proxy.md)：Signal 被封锁的地区怎么用 proxy 连回服务，以及运营者看得到什么。
- [OnionShare](./onionshare.md)：透过 Tor 起临时 onion service，匿名传档、收档、架站、聊天。
- [VPN 的风险与选择](./vpn-guide.md)：VPN 的具体风险、怎么挑值得信任的服务、各地能不能用，以及什么时候该改用 Tor。
- [加密 DNS 怎么选、怎么确认真的生效](./encrypted-dns.md)：DoH、DoT、DoQ 的差别，resolver 业者的挑选准则，各平台的栏位收什么、失败时会不会静默退回明文。

## 环境层：匿名作业系统

要把整个作业系统一起切开的高敏感任务（采访、处理外来文件、行动现场），从这群开始。

- [什么是 Tails](./what-is-tails.md)：从 USB 启动、默认走 Tor、关机后不留痕迹的可携式系统，以及何时该改用 Tails。跟 Whonix、Qubes 的比较在社区首页的[技术文章](https://anoni.net/zh-cn/articles/tails-vs-whonix-vs-qubes/){target="_blank"}。
- [GrapheneOS：高度隐私的行动作业系统](./grapheneos.md)：把 Android 安全强化并去 Google 化的手机系统，以及 Google 收紧 AOSP 后它面临的处境。

## 观测层：网络审查的可验证记录

想确认自己遇到的是否为封锁，见[网络封锁的手法与绕过方式](../basics/network-censorship.md#封锁的确认方式)，里面写了 OONI Probe 的用法与结果的读法。

想把「连不上」、「跑很慢」变成可引用的公开数据，或想发起封锁测量活动的人，相关的工具放在社区首页的 [OONI 观测覆盖率](https://anoni.net/zh-cn/projects/asn-coverage/){target="_blank"}底下，包含[什么是 OONI](https://anoni.net/zh-cn/projects/asn-coverage/what-is-ooni/){target="_blank"} 与 [OONI Run v2 操作说明](https://anoni.net/zh-cn/projects/asn-coverage/ooni-run-v2/){target="_blank"}。想盘点某国有多少 Tor 中继、带宽多大、落在哪些电信网络，可以用社区自架的 [AI 助手的 Tor 节点查询](https://anoni.net/zh-cn/projects/onionoo-mcp/){target="_blank"}。

## 日常隐私基本功

想从通讯、协作、账号、金流、AI 使用先补齐基础的人，从这群开始。各篇主题各自独立，不必照顺序。

- [手机隐私设置逐步指引](./phone-privacy-settings.md)：拿着自己的手机照编号调整，iPhone、Android、Samsung Galaxy 各有对照的路径，约三十分钟。
- [社交平台的隐私设置](./social-media-settings.md)：LINE、Facebook、Instagram、Threads 与微信上决定同事、前任、家人与陌生人能不能找到你、看得到你什么的设置，以及 Facebook 社团的管理方式。
- [蓝牙追踪器的检测与处理](./bluetooth-tracker.md)：AirTag 这类追踪器被偷放进包里或车上时，iPhone 与 Android 检测得到哪些、收到提醒后如何找出来，以及找到之后先顾安全再决定是否停用。
- [网络钓鱼的辨识与防范](./phishing.md)：假登录页与鱼叉式钓鱼如何运作，更新、密码管理器、passkey、附件与邮件图片这几项防范，以及输入了密码之后的处理。
- [设备加密与数据抹除](./device-encryption.md)：Windows、Mac、Linux、iPhone、Android 的全盘加密，恢复密钥存在哪里，以及出售或送出设备前的清除。
- [设备被检查或拿走时的准备](./device-checks.md)：盘查、出入境与活动现场之前要移走哪些内容、何时需要另一支手机、当天的锁定方式，以及拿回设备之后的处理。
- [亲友与伙伴的联系约定](./contact-plan.md)：失联多久要开始找人、备用的联系渠道、确认本人的方式，以及群组的规则。
- [文件与照片交出前的处理](./share-files.md)：遮住画面里的人与地点、清除位置与作者信息，以及各种发送方式的差别。
- [共用设备与账号的隐私](./shared-home.md)：跟家人、伴侣或室友共用时，对方可以看到的内容、会被发现的更动，以及账号与电脑的分开方式。
- [恶意软件的防范与处理](./malware.md)：常见的传播方式、杀毒与安装来源、入侵迹象，以及发现之后先断网、换设备改密码、重装系统的顺序。
- [网上银行盗转的防范](./online-banking.md)：台湾近期网银盗转的三种情形、银行正在更换的验证方式、可以更改的转账与通知设置，以及出现不明转账时的处理顺序。
- [匿名通讯工具比较](./messaging-comparison.md)：Signal、SimpleX、Session、Briar、Matrix 的端对端加密、Metadata 与身分模型差异。
- [Signal 的设置与群组管理](./signal-guide.md)：注册锁定、电话号码的显示、阅后即焚、通知与备份这几项值得调整的设置，以及大型群组的权限、管理员与群组规则。
- [什么是 CryptPad](./what-is-cryptpad.md)：服务器读不到内容的在线协作办公套件，文档在浏览器端就完成加密，社区自建站点内建简体与正体中文界面。
- [密码管理器入门](./password-manager.md)：Bitwarden、KeePassXC、1Password、Apple Passwords 的取舍，加上 TOTP、Passkey、硬件金钥。
- [Asian Diceware 密语字典](./asian-diceware.md)：社区参考 EFF 做的 7776 字密语词表，混入亚洲外来语，教你怎么用骰子或安全随机数产生好记又够强的密语。
- [什么是 age](./what-is-age.md)：规范一页、密钥一行、没有选项的文件加密格式。怎么用、格式长什么样、跟 PGP 差在哪，以及站上的文件加密工具为什么选它。
- [PGP 加密邮件入门](./pgp.md)：记者或组织请你用 PGP 加密发信时，在 Thunderbird 新建密钥、导入对方的公钥、核对指纹并发出加密邮件，Proton Mail 要补的设置，以及 PGP 无法保护的部分。
- [邮件别名怎么用，以及它把信任交给谁](./email-alias.md)：转发服务、自有域名 catch-all 与加号子地址的差别，别名把往来记录集中到谁手上，以及哪些场合用得上、哪些场合接不上。
- [RSS 订阅入门](./rss.md)：不必注册账号、按发布时间排列的网站追踪方式，阅读器如何挑选、本地与云端阅读器的取舍，以及经由 Tor 读取 onion 版本的 feed。
- [加密货币的隐私光谱](./crypto-privacy-spectrum.md)：BTC、Monero、Zcash、稳定币的隐私差异与自管钱包、multisig。
- [用 AI 工作时怎么避免数据外泄](./ai-privacy.md)：贴进去的内容去了哪里、消费版与企业版的分野、删除对话为什么不等于数据消失、你没有主动贴却也送出去的那些，以及境内服务的另一套框架。

---
title: GrapheneOS：高度隐私的行动作业系统
description: GrapheneOS 把 Android 大幅安全强化并去 Google 化，是目前 hardening 最彻底的行动作业系统。当 Google 收紧 AOSP、app 厂商用 attestation 锁定非官方系统，它为重视隐私的用户保留一台自己能掌握的手机。
icon: material/cellphone-lock
---

# :material-cellphone-lock: GrapheneOS：高度隐私的行动作业系统

手机是我们身上最贴身的一台装置，随身携带、长时间连网，里面有定位、通讯录、消息、相簿、健康记录。原厂 Android 默认绑一个 Google 账号，在背景持续回传遥测数据（装置状态与使用情形），多数应用程序又各自蒐集可识别你的资讯。想重新掌握这台手机，自行决定它连接哪些服务、向外送出哪些数据，[GrapheneOS](https://grapheneos.org/){target="_blank"} 是目前社区最常推荐的选择。

GrapheneOS 是一套以 AOSP（Android Open Source Project，Android 的开源核心）为基底、把安全防护大幅强化并移除 Google 绑定的行动作业系统，由非营利的 GrapheneOS Foundation 维护、开源开发。它缩小一台 Android 手机的攻击面、补强容易外泄数据的环节，同时把是否使用 Google 服务、以及使用方式的选择权交还给你。它的重点是安全与隐私，不在于让桌面更好看。

!!! tip "30 秒结论"

    - **它是什么**：把 Android 安全强化、移除 Google 绑定的手机作业系统，非营利、开源。
    - **它保护**：缩小手机被入侵的攻击面、把 Google 服务关进沙箱、给你逐 app 的网络与传感器开关。
    - **它不保护**：GrapheneOS 不是匿名工具，无法阻挡电信商的基地台定位，要匿名仍要搭配 [Tor](./what-is-tor.md)。
    - **硬件**：目前几乎只运作于 Google Pixel，因为只有它同时提供可重新锁回的 bootloader、安全晶片与长期更新。

    展开细节见下方各节。

## 它保护什么：核心设计

GrapheneOS 的功能可以分成三组：缩减攻击面、减少对 Google 的依赖、纳入实体与胁迫风险。以下描述以官方 [Features](https://grapheneos.org/features){target="_blank"} 页为准。

### 缩减攻击面

- **hardened_malloc**：GrapheneOS 自制的内存分配器，针对最常见的一类漏洞（内存破坏）做防御，从底层降低被攻破的机会。
- **MTE（Memory Tagging Extension，内存标记）**：ARM 的硬件功能，能在程序误用内存时当场拦截，把可能的入侵挡在造成伤害之前。需要 Pixel 8 系列之后的 ARMv9 晶片才支持。在支持的机型上，系统层默认启用。自行安装的 app 只对已知兼容的默认启用，其他的可以到 Settings 开启。
- **Vanadium 浏览器**：强化版的 Chromium，默认关闭 JavaScript JIT（一种把网页程序即时编译加速的机制，也是常见的攻击入口），可逐站打开。少数互动密集的网页速度会略慢，可针对该网站单独开启。
- **verified boot 与重锁 bootloader**：安装完成后，GrapheneOS 会引导你把 bootloader 重新锁回并关掉 OEM 解锁，完整启用 verified boot（开机时逐层验证系统没被窜改）。
- **Auditor app**：用手机的安全晶片，对韧体与系统的真伪和完整性做硬件层级的验证，确认没被动过手脚。

### 减少对 Google 的依赖

- **默认完全不含 Google 服务**：开机就是一套不向 Google 报到的系统（俗称 degoogled）。
- **sandboxed Google Play**：需要用到 Google app 时，GrapheneOS 把整套 Google Play 服务（Google Play 服务、Play 商店、服务框架）当成一般、无特权的应用程序，关进标准的应用程序沙箱执行。官方说明 Google Play 在 GrapheneOS 上「完全无法取得任何特殊访问或权限」。
- **逐 app 的 Network 权限**：可以对单一 app 整个断网。关闭后系统对它回报「网络不通」，连间接的网络访问也一并阻挡。
- **逐 app 的 Sensors 权限**：关闭后，该 app 无法访问加速度计、陀螺仪、指南针、气压计、温度计这些 Android 原本没有独立权限控管的传感器。
- **Storage Scopes 与 Contact Scopes**：不必把整个储存空间或整本通讯录交给一个 app，可以只授权它看你指定的文件或联络人。Contact Scopes 默认让 app 读到的通讯录是空的。

### 纳入实体与胁迫风险

- **duress PIN/password（胁迫密码）**：选择性功能，默认不启用，不设定就不会误触。启用后你会多一组密码，在任何要求解锁的画面输入它，会不可逆地抹除整台装置（连已安装的 eSIM 一起）。在部分地方，执法人员要求解锁时抹除设备，可能被追究妨碍侦查或湮灭证据，要不要设置先问过律师（见[还被扣留时](./device-checks.md#被扣留之后)）。要求解锁的人是伴侣或家人时，抹除会立刻被发现，可能更危险。
- **auto-reboot（自动重开机）**：默认 18 小时没有解锁就自动重开机，回到开机后尚未首次解锁的加密状态（BFU，Before First Unlock）。数据在这个状态下更难被鉴识工具取出。时间可在 10 分钟到 72 小时之间调整或关闭。
- **USB-C 控制**：默认「锁定时只充电、不传数据」，缩小用 USB 连接埠攻击的缝隙。

## 它不解决什么：与匿名的界线

隐私与匿名的界线对 anoni.net 的读者特别重要。GrapheneOS 把重点放在 privacy（隐私）与 security（安全），它让别人更难入侵你的手机、更难从你的 app 蒐集数据，但它不宣称让你匿名。

只要连上电信商的行动网络，你就必然要向电信商表明身分，GrapheneOS 无法改变这一点，唯一能避免基地台层级定位的方式是开飞航模式。要在网络层匿名（不泄漏真实 IP、不被绑定浏览身分），仍要靠 [Tor](./what-is-tor.md)。GrapheneOS 官方也把内建的 DNS-over-TLS 明提到成「不是 Tor 或 VPN 的替代品」。

操作前先读 [匿名与隐私的差别](../basics/anonymity-vs-privacy.md)，确认你要的是哪一种保护，再用 [威胁模型如何建立](../basics/threat-model.md) 厘清自己在抗谁。桌面端的整机隔离方案见 [Tails、Whonix、Qubes 的差别](https://anoni.net/zh-cn/articles/tails-vs-whonix-vs-qubes/){target="_blank"}，行动端的 OS 强化跟桌面端的匿名作业系统处理的是不同层次的问题，依威胁模型搭配使用。

## 为什么几乎只支持 Pixel

GrapheneOS 对硬件的要求很严格，列在官方 [FAQ](https://grapheneos.org/faq){target="_blank"}：bootloader 要能解锁、刷完客制系统后还能重新锁回（重锁才能完整启用 verified boot）、要有安全晶片提供的 StrongBox keystore 与硬件金钥验证、韧体与作业系统都要 A/B 双槽更新加上防回滚保护、原厂还要给够长的安全更新（GrapheneOS 要求至少 5 年）。Pixel 8 以后的机型是 7 年，Pixel 6、7 系列是 5 年，两者不同。Pixel 6 与 6 Pro 在 2026 年 11 月已经停止收到 Google 的更新，GrapheneOS 把它们转为旧机型延伸支持，补丁级别停在 2026-11-01，并建议停止使用（见[官方发布页](https://grapheneos.org/releases){target="_blank"}）。

目前同时满足这些条件的消费级手机几乎只有 Google Pixel。Pixel 从第 6 代到第 10 代搭载 Titan M2 安全晶片，第 11 代换成 Titan M3，第 3 到 5 代是第一代 Titan M。这颗晶片是金钥保护与硬件验证的信任根。

GrapheneOS 目前只能运作于 Google 自家的 Pixel 上，但它要对付的，正是 Google 服务对手机的渗透。Google 对 Pixel 与 Android 的每一个政策调整，都会直接影响 GrapheneOS 的处境，例如从 Android 16 起，Google 不再公开 Pixel 的 device tree（描述机型硬件、让系统能驱动它的配置文件），第三方开发者只能自行反推补回。

## 实务补充与地区差异

- **取得管道**：Pixel 在台湾有官方销售，Google 商店与中华电信、台湾大哥大、神脑、momo、PChome、虾皮等渠道都有销售。中国大陆与港澳没有行货，多数人透过水货、海外代购或出国时自行购入。买之前先到官方 [FAQ](https://grapheneos.org/faq){target="_blank"} 确认型号与支持期限。官方只建议购买 Pixel 8 以后的机型，Pixel 6a 的更新到 2027 年 7 月、Pixel 7 与 7 Pro 到 2027 年 10 月为止，买二手机时不要选[^gos-devices]。Pixel 11 系列目前属于实验性支持。二手机另外要确认 bootloader 可以解锁，部分国外的运营商合约机无法解锁。
- **app 锁定的实际冲击**：银行、政府、企业验证类 app 越来越常用 attestation（设备认证，检查手机是否处于原厂认可的状态）检查装置，GrapheneOS 使用者可能遇到某些 app 拒绝执行。对把手机当主要上网装置的人，转用前要先确认每天必用的 app 有哪些可能受影响、自己能否接受，再决定是否转移。
- **在中国大陆的情境不同**：Google 服务在中国大陆本就难以使用，degoogle 与 sandboxed Google Play 的意义跟海外不一样，但「装什么系统、装什么 app 由谁决定」的问题一样存在，甚至更尖锐。本地大量 app 同时走自家的装置认证与实名要求，非官方系统一样容易被挡。
- **侧载限制正在逼近**：Google 在 2025 年 8 月宣布对侧载应用程序要求「开发者验证」，执行方式是认证设备上的 Play services 组件，涵盖 Android 8 以上[^android-verify]。2026 年 9 月 30 日先在巴西、印尼、新加坡、泰国生效，2027 年 1 月起推行到全球，之后的几个月逐步扩大到所有安装来源[^android-verify-2027]。
- 取得管道、app 锁定、侧载限制，指向的都是同一件事，谁有权决定你买来的手机上能执行什么系统、能装什么 app。GrapheneOS 让使用者在原厂系统之外仍然有选择。

## 常见问题

??? question "我一定要买 Pixel 吗？"

    目前实务上几乎是。只有 Pixel 同时满足 GrapheneOS 要求的可重锁 bootloader、安全晶片、完整 verified boot 与长期更新。跟 Motorola 合作的第一款是 Signature 27，手机已经上市，GrapheneOS 的正式支持预定在 2027 年初[^gos-moto]，现在买来还不能安装。

??? question "安装 GrapheneOS 后，还能使用 Google 地图、Gmail 吗？"

    可以。透过 sandboxed Google Play，你能安装官方的 Google app，差别在于整套 Google Play 服务是以无特权的一般 app 身分被关进沙箱，没有系统层权限。你可以完全不装，也可以只在需要的设定档里安装，是否使用全由你决定。

??? question "GrapheneOS 能让我匿名吗？"

    不能，也不该这样期待。GrapheneOS 做的是 hardening 与去 Google 化，连上电信网络就会向电信商表明身分，这不是 GrapheneOS 能解决的范围。要匿名请搭配 [Tor](./what-is-tor.md)，并先读 [匿名与隐私的差别](../basics/anonymity-vs-privacy.md) 厘清需求。

??? question "银行 app、政府 app 能正常使用吗？"

    视 app 类别而定。通讯、浏览与多数一般 app 透过 sandboxed Google Play 大多正常运作。最容易被挡下的是用 Play Integrity 之类 attestation 检查装置的银行、政府、支付 app，它们可能把 GrapheneOS 判为不合格而拒绝执行。

    PrivSec 维护的[银行 app 兼容清单](https://privsec.dev/posts/android/banking-applications-compatibility-with-grapheneos/){target="_blank"}依国家与地区列出回报的结果。清单由用户回报，GrapheneOS 不保证内容正确[^gos-bank]，app 改版之后结果也可能改变。

    转移之前先列出每天必用的 app 逐一查询，没有列在上面的到 [GrapheneOS 官方论坛](https://discuss.grapheneos.org/){target="_blank"}搜索，并保留一支旧手机，确认转账与付款都正常之后再全面转移。

??? question "与 LineageOS、CalyxOS、/e/OS 有什么不同？"

    四套的取舍不同。GrapheneOS 是 hardening 最彻底的一套，要求在 Pixel 上重锁 bootloader 以维持完整的安全模型。CalyxOS 走 microG（一套开源的 Google 服务替代实现）加上重锁 bootloader 的实用中间路线，选用前值得知道它从 2025 年 8 月起暂停开发、2026 年 7 月恢复，目前重新处于积极维护状态。LineageOS 支持的机型最广，但不提供同等的安全强化，而且在很多机型上解锁 bootloader 后就削弱了 Android 默认的安全保护。/e/OS 以延续旧硬件可用与去 Google 化的默认值为主，没有公布可与其他几套相比的 hardening 说明。要最高的安全与隐私选 GrapheneOS，要照顾更多旧机型或想更简便，可以看其他几套。

## 接下来

GrapheneOS 的安装是在电脑上用官方 [Web Installer](https://grapheneos.org/install/web){target="_blank"} 对 Pixel 刷机，整个流程在浏览器里有步骤导引，过程会引导你重锁 bootloader。解锁与重锁 bootloader 都会清除手机里的全部数据，开始之前先备份[^gos-install]。

需要准备一条 USB 数据线，以及一台可以运行 Chromium 系列浏览器的电脑，例如 Chrome 或 Edge，不要使用无痕窗口，因为存储空间通常不足以解压缩系统文件。开始之前先到手机的开发者选项开启 OEM 解锁[^gos-install]。操作前先厘清自己的威胁模型，再决定是否以及如何使用 sandboxed Google Play。

行动端的 OS 强化只是整体隐私实践的一块。连线层的 [Tor](./what-is-tor.md)、通讯层的 [匿名通讯工具比较](./messaging-comparison.md)、账号层的 [密码管理器入门](./password-manager.md)，依你的威胁模型整体搭配。

## :material-chat-question: 一同了解

<div class="grid cards" markdown>

- [:material-chat-question: 威胁模型如何建立](../basics/threat-model.md)
- [:material-incognito: 匿名与隐私的差别](../basics/anonymity-vs-privacy.md)
- [:material-compare-horizontal: Tails、Whonix、Qubes 的差别](https://anoni.net/zh-cn/articles/tails-vs-whonix-vs-qubes/){target="_blank"}

</div>

## :fontawesome-solid-diagram-project: 下一步可参与的项目

<div class="grid cards" markdown>

- [:material-message-lock-outline: 匿名通讯工具比较](./messaging-comparison.md)
- [:material-key-outline: 密码管理器入门](./password-manager.md)

</div>
[^gos-devices]: [Frequently Asked Questions](https://grapheneos.org/faq){target="_blank"} - GrapheneOS，建议购买的机型与各机型的支持期限，查证日 2026-12。
[^gos-moto]: [Signature 27 的支持时程](https://grapheneos.social/@GrapheneOS/117810180710232363){target="_blank"} - GrapheneOS 官方账号，2026-12-19。
[^gos-bank]: [Usage guide](https://grapheneos.org/usage){target="_blank"} - GrapheneOS，说明清单由第三方维护、不保证正确。
[^gos-install]: [Web installer](https://grapheneos.org/install/web){target="_blank"} - GrapheneOS，查证日 2026-12。
[^android-verify]: [Developer verification FAQ](https://developer.android.com/developer-verification/guides/faq){target="_blank"} - Android Developers。
[^android-verify-2027]: [Android developer verification 的全球时程](https://developer.android.com/blog/posts/android-developer-verification-2027){target="_blank"} - Android Developers Blog，2026-11-19。

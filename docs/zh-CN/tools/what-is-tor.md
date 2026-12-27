---
title: 什么是 Tor
description: Tor 是让使用者连线时不交出 IP 与行为轨迹的开源匿名网络。Tor 如何使用、跟 VPN 差在哪、什么时候不该用，一次说清楚。
icon: simple/torproject
---

# :simple-torproject: 什么是 Tor？

<figure markdown="span">
    <a target="_blank"
       href="../../assets/images/tor_diagram.original.webp">
        <img src="../../assets/images/tor_diagram.original.webp"
            alt="Tor Relay 运作流程"
            title="Tor Relay 运作流程"
        >
    </a>
    <figcaption>Tor Relay 运作流程</figcaption>
</figure>

[Tor（The Onion Router）](https://www.torproject.org/){target="_blank"} 是由志工营运、透过多层加密与随机路径把网络连线匿名化的开源网络。Tor 解决的问题很具体：连上一个网站时，默认会把 IP 位址、浏览指纹、连线时序留给对方与沿路所有观察者。Tor 把这条连线拆成三段，让没有任何单一节点同时知道「你是谁」与「你在连什么」。

跟 VPN 的差别常被混淆。VPN 把流量集中到一个信任的服务提供者：你信任 VPN 业者不记录、不交数据，业者本身就是单点。Tor 不需要信任任一节点，就能达成「没有任何节点同时看到完整路径」这件事。要看更完整的对照与选择逻辑，可以接着读 [什么是匿名网络](https://anoni.net/zh-cn/about/anonymity-network/){target="_blank"} 与 [威胁模型如何建立](../basics/threat-model.md)。VPN 本身的具体风险、怎么挑值得信任的服务、什么时候 VPN 够用而不必动用 Tor，见 [VPN 的风险与选择](./vpn-guide.md)。

## Onion routing 如何运作

每次发送请求时，Tor 客户端会挑选一条包含三个节点的随机路径。数据先用最内层加密，再用中层，再用外层。离开你的电脑后，每经过一个节点剥一层加密，像剥洋葱一样，到达出口节点时才看到原始连线。

关键设计是「每个节点只看得到前后一站」：

- **入口节点**（Guard Relay）知道你的真实 IP，但只看到「你要连下一个 Tor 节点」。它不知道你最终要连哪个网站。
- **中间节点**（Middle Relay）什么都不知道。它前后都是 Tor 节点，连你的 IP 都看不到。
- **出口节点**（Exit Relay）看得到你最终要连的网站，但看到的来源 IP 是中间节点，不是你。

要把这三段资讯兜起来才能识别你，必须有人同时控制入口跟出口节点，并做时序分析。Tor 网络全球超过 8,000 个节点分散在不同国家、不同运营者手上（大学、非营利组织、托管公司、个人志工），这个攻击成本本身就是 Tor 的安全来源。实时节点数可查 [Tor Metrics](https://metrics.torproject.org/networksize.html){target="_blank"}。

<figure markdown="span">
    <a target="_blank"
       href="../../assets/images/tor_relays.svg">
        <img src="../../assets/images/tor_relays.svg"
            alt="Tor Relay 类型"
            title="Tor Relay 类型"
        >
    </a>
    <figcaption>Tor Relay 类型</figcaption>
</figure>

## 中继点与网桥 { #中继点与桥接点 }

Tor 的节点分两类：公开的中继点（Relay）与隐藏的网桥（Bridge）。

中继点清单是公开的，这是 Tor 设计的一部分：任何人都能验证网络上有哪些节点、谁在运营、运营多久了。公开可查也是 Tor 比起私有匿名网络（例如某些 VPN）多一层信任的原因。

但公开清单也是封锁的目标。在中国、伊朗、白俄罗斯这类严重审查地区，当地 ISP 会直接封锁所有公开的 Tor 中继 IP。为了让这些地区的人仍能连上 Tor，社区另外设计了**网桥（Bridge）**：IP 不公开、靠官方网页、Email、Telegram 等管道分发给有需要的人。

网桥还可以搭配 **Pluggable Transports** 进一步伪装流量：

- **Obfs4**：把 Tor 流量看起来像随机乱码，避免被 DPI 直接特征识别。
- **meek**：把流量包装成连到大型 CDN 的 HTTPS 连接（早年也用过 Google、Amazon、Azure，后来各家陆续关闭了 domain fronting），审查者要嘛全挡、要嘛放行。
- **[Snowflake](./tor-browser-advanced.md#连线Connection-Assist-与桥接)**：把流量包装成 WebRTC（视频会议常用协议），由全球志工的浏览器分页临时当网桥。

!!! info "anoni.net 是台湾的社区"

    在审查不重的地区（如台湾），使用 Tor 不需要网桥（直接用公开中继就连得上），但可以开 [Snowflake 浏览器分页](https://anoni.net/zh-cn/join/tor-snowflake/){target="_blank"} 变成网桥给审查地区的人用。这是门槛最低的网络自由贡献方式。

!!! warning "香港读者：参与前请先评估风险"

    香港对外连线同样不受全面封锁，开 Snowflake 分页在技术上一样可行，但参与前要把国安监控算进来，详见 [Tor Snowflake 网桥](https://anoni.net/zh-cn/join/tor-snowflake/){target="_blank"} 给香港读者的提醒。

## Tor 适合做什么、不适合做什么

Tor 不是万能匿名钮。把它用在不对的场景，会付出效能代价但拿不到你以为的保护。操作前回头看 [威胁模型如何建立](../basics/threat-model.md) 对齐预期。

**适合**：

- 敏感议题的浏览与研究（医疗、性、政治、金融困境），想避免浏览行为被广告网络或 ISP 收集。
- 跨境连线、规避地区封锁。
- 跟记者、爆料者、跨境合作对象的初次接触（搭配 [.onion 服务](./tor-browser-advanced.md) 或 [OnionShare](./onionshare.md)）。
- 需要把连线跟你个人「彻底切开」的单次任务（搭配 [Tails](./what-is-tails.md) 效果更完整）。

**不适合**：

- 登录会绑定你个人身分的服务（网银、Gmail、政府服务）。Tor 不会让你比较匿名，反而可能触发风控、要你做额外验证。
- 需要本地 IP 的金流服务（许多银行、政府服务只接受当地 IP）。
- 高频宽即时应用（4K 影音、在线游戏、视频会议）。Tor 的多层加密与多跳路径会让延迟明显。
- 点对点文件分享（BitTorrent 等）。Tor 出口节点频宽有限，这类流量会伤害网络给其他人用的容量，也容易暴露你的真实 IP。
- 「我所有上网都走 Tor 就比较安全」的全包式期待。Tor 处理的是连线层匿名，跟浏览器指纹、登录身分绑定、文件 [Metadata](../basics/metadata.md) 是不同层级的问题。

## 使用 Tor Browser 的注意事项

Tor 很难做到完全匿名，知道它的限制，可以避开多数意外[^ssd-tor]：

- **只有 Tor Browser 里的浏览会匿名**：装了 Tor Browser 不代表整台电脑都走 Tor，同一台电脑上的普通浏览器与其他 App 仍然直接连接
- **下载的文件**：从 Tor 下载的文件可能内嵌网络上的资源，在 Tor 之外用普通软件打开时会联网下载，你的真实 IP 地址就会暴露。Tor Browser 还开着时尤其要小心
- **登录与填写个人资料**：用 Tor Browser 登录账号或在表单填写可以识别身份的资料，网站就能认出你，也可能知道你在用 Tor
- **别人看得到你在用 Tor**：能看到你网络流量的人，看不到你连去哪里，但看得到你在用 Tor。需要隐藏这一点时改用网桥（见 [Tor Browser 进阶设定](./tor-browser-advanced.md)）
- **不要另外安装扩展**：Tor Browser 已经内置隐私保护的设置，不需要再装广告或追踪器拦截，多装的扩展反而可能让你被认出来

下载 Tor Browser 只从[官方网站](https://www.torproject.org/download/){target="_blank"}，用搜索引擎找的话先确认网址正确。下载过程中要求你接受其他的 HTTPS 证书时，不要继续。不确定下载的文件是不是正版，可以照 Tor Project 的说明[验证 Tor Browser 的签名](https://support.torproject.org/tbb/how-to-verify-signature/){target="_blank"}[^ssd-tor]。手机版的安装见 [手机上的 Tor](./tor-browser-mobile.md)。

本节依 EFF Surveillance Self-Defense 的〈[How to: Use Tor](https://ssd.eff.org/module/how-to-use-tor){target="_blank"}〉（审阅日 2025-01-28，[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.zh-hans){target="_blank"}）改写，与原文不同之处由匿名网络社区 anoni.net 负责，不代表 EFF 的立场。

## 常见问题

??? question "Tor 跟 VPN 哪个比较匿名？"

    Tor。VPN 把信任集中到一个业者身上：业者宣称不记录不代表不能记录，且该业者一被司法传唤就有风险。Tor 把信任分散到三个独立节点，没有任何一方同时知道你的真实 IP 与目的网站，不需要假设任何一方诚实。VPN 的优势在速度与兼容性（解地理限制、看串流），Tor 的优势在「结构性不需要信任」。

??? question "出口节点不是看得到我的明文流量吗？"

    对，所以 Tor 必定要搭配 HTTPS 用。出口节点看得到你连的目标网站与未加密内容，但看不到你的真实 IP。HTTPS 加密后出口节点只看得到「有人连 example.com」，看不到具体传输内容。Tor Browser 内建 HTTPS-Only 模式，没走 HTTPS 的网站会警告。

??? question "用 Tor 连 Gmail 安全吗？"

    技术上没问题，但要想清楚目的。如果你登录既有 Gmail 账号，Google 会看到「同一个账号从 Tor 出口节点登录」，可能触发风控、要你二步验证。连线本身是安全的，但 Google 已经知道你是谁。匿名邮件可以考虑 [Proton Mail 的 .onion 站](https://proton.me/tor){target="_blank"} 或 [Tuta](https://tuta.com/){target="_blank"}，并用独立账号搭配 Tor 开通。

??? question "ISP 看得到我在用 Tor 吗？"

    在不开网桥的情况下，看得到。ISP 看到你的 IP 连到一个公开 Tor 入口节点的 IP（公开清单查得到），它会知道你在用 Tor，但看不到你接下来连什么。这层「技术可见度」在哪里都一样，但「被看到在用 Tor」会不会有后果，要看所在地区的威胁模型。以香港为例，2020 年《国安法》后监控与寒蝉效应升高，记者、社运工作者被观察到使用 Tor 虽不违法，仍可能引来额外关注，判断方式见 [威胁模型如何建立](../basics/threat-model.md) 与 [VPN 的风险与选择](./vpn-guide.md)。如果你在意这层暴露（例如在敏感工作场所网络，或身处监控较强的地区），可以开网桥 + Pluggable Transports 把这层也藏起来。

??? question "Tor 速度为什么这么慢？"

    三层加密 + 三跳节点 + 出口节点频宽有限是物理结构，不会大改善。但有两个简单的调整能改善体感：某个网站特别慢时用 [New Tor Circuit for this Site](./tor-browser-advanced.md#身份隔离New-Identity-与-New-Tor-Circuit) 换一条线路（中间与出口节点会随机换掉，Tor Browser 没有指定出口地区的选项）、避免高频宽内容（看 8K 影片不是 Tor 的设计目的）。换线路时入口节点会保留，慢在入口节点的话换了帮助不大。整体的 Tor 网络容量取决于全球有多少志工愿意运作节点，[Tor Relay 校园建立](https://anoni.net/zh-cn/join/relay-on-campus/){target="_blank"} 等社区推动也是为了把更多本地频宽接进网络。

??? question "Tor 真的不会被破解吗？"

    没有绝对安全。已知攻击面包括：同时控制入口与出口的时序关联分析（学界研究、极大规模才可能）、浏览器指纹（Tor Browser 已强化但不是零）、使用者操作失误（在 Tor 里登录带身分的账号就破功）。对多数连线层匿名需求，Tor 是目前被广泛采用的工具，但仍要依自己的威胁模型评估是否足够。要看更深的攻击面讨论可以从 [威胁模型如何建立](../basics/threat-model.md) 开始。

## 接下来

下载安装 Tor Browser 是起点，[Tor 官方下载页](https://www.torproject.org/download/){target="_blank"} 有 Windows、macOS、Linux、Android 版本（iOS 因为平台限制，官方推荐 Onion Browser，敏感的浏览先看 [iOS 的 IP 泄露问题](./tor-browser-mobile.md#iOS-只有-Onion-Browser)）。装好后先读 [Tor Browser 进阶设定](./tor-browser-advanced.md) 处理网桥、安全等级、隔离策略，再看 [Tor Snowflake](https://anoni.net/zh-cn/join/tor-snowflake/){target="_blank"} 学习如何贡献一个分页的网桥。

更投入的人可以接 [Tor Relay 架设指南](https://anoni.net/zh-cn/join/setup-tor-relay/){target="_blank"} 或 [Tor Relay 校园建立](https://anoni.net/zh-cn/join/relay-on-campus/){target="_blank"}，把本地频宽接进全球网络。

## :material-chat-question: 一同了解

<div class="grid cards" markdown>

- [:material-chat-question: 威胁模型如何建立](../basics/threat-model.md)
- [:material-chat-question: 匿名与隐私不一样](../basics/anonymity-vs-privacy.md)
- [:material-chat-question: 什么是匿名网络](https://anoni.net/zh-cn/about/anonymity-network/){target="_blank"}

</div>

## :fontawesome-solid-diagram-project: 下一步可参与的项目

<div class="grid cards" markdown>

- [:material-snowflake: 启动 Tor Snowflake 网桥](https://anoni.net/zh-cn/join/tor-snowflake/){target="_blank"}
- [:material-school-outline: Tor Relay 校园建立](https://anoni.net/zh-cn/join/relay-on-campus/){target="_blank"}
- [:material-server-network: Tor Relay 架设指南](https://anoni.net/zh-cn/join/setup-tor-relay/){target="_blank"}

</div>
[^ssd-tor]: [How to: Use Tor](https://ssd.eff.org/module/how-to-use-tor){target="_blank"} - EFF Surveillance Self-Defense，审阅日 2025-01-28。

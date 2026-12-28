---
title: Tor Browser 进阶设定
description: 网桥、安全等级、Onion 站点、身份隔离与常见错误排解。
icon: material/cog-outline
---

# :material-cog-outline: Tor Browser 进阶设定

Tor Browser 的默认值已能涵盖大部分日常情境，但在被封锁的网络、进阶威胁模型、需要切换多个身份时，默认值不够用。这篇文章逐项看 Tor Browser 的进阶设定：连线（Connection Assist 与网桥）、安全等级、身份隔离、电路检视、Onion 站点偏好、指纹抗性、移动版，最后列出在台湾常见的错误消息与排解步骤。动设定之前可以先回头看 [威胁模型如何建立](../basics/threat-model.md)，知道自己在抗谁。

如果还没读过 Tor 的基本原理，可以先看 [什么是 Tor](./what-is-tor.md)。本文默认读者已知道 Guard、Middle、Exit 三层中继。

## 连线：Connection Assist 与网桥 { #连线Connection-Assist-与桥接 }

Tor Browser 11.5 起，**Connection Assist**[^1] 达到稳定版本：先直接连接，连不上时依你的地区自动尝试合适的网桥（bridge）配置。在台湾多数情境不需要网桥，网络自由度高、ISP 不主动封锁 Tor 入口节点。在中国、伊朗、缅甸这类审查地区才需要。

不想让网络运营商发现你在用 Tor 时也可以用网桥，但要先设置好网桥再连接，因为 Connection Assist 会先直接连到公开的节点。网桥可以降低被发现的机会，无法保证[^hide-tor]。

可选的网桥类型：

- **WebTunnel**：把流量伪装成一般的 HTTPS 连接。不在内置的网桥菜单里，要先取得地址再粘贴
- **Snowflake**：通过志愿者的浏览器短暂转接，入口一直更换。内置，可以直接选用
- **meek**：把流量伪装成连到大型云服务（Tor Browser 15.0 以前叫 meek-azure）。内置，速度很慢
- **obfs4**：把流量打乱成无法识别的数据。内置，但在审查严格的地区可能无法使用

在中国，Tor 官方建议先让 Connection Assist 自动尝试，连不上再用 WebTunnel，仍然不通时改用 Snowflake 或 meek，清单里没有 obfs4[^censored]。人在境外时先把 WebTunnel 的地址取得并存好，因为境内可能连不上取得网桥的网站。

取得网桥的方式有以下几种[^getting-bridges]，取得的地址粘贴到「≡」>「Settings」>「Connection」的「Bridges」里：

- **Tor Browser**：在同一个「Bridges」区块点「Request bridges」
- **Telegram**：发消息给 `@GetBridgesBot`，输入 `/webtunnel` 可以取得 WebTunnel
- **网站**：到 [bridges.torproject.org](https://bridges.torproject.org/){target="_blank"}，在「Advanced options」选 WebTunnel
- **email**：写信给 `bridges@torproject.org`，只接受 Gmail 或 Riseup 的邮箱

<figure markdown="span">
    <a href="https://assets.anoni.net/docs/tb-connection-assist.png" target="_blank">
        <img src="https://assets.anoni.net/docs/tb-connection-assist.png"
            alt="Tor Browser 的 Connection Assist 与网桥设定"
            title="Tor Browser 的 Connection Assist 与网桥设定"
            class="brand-frame">
    </a>
    <figcaption>Tor Browser 的 Connection Assist 与网桥设定（详见 <a href="https://support.torproject.org/zh-CN/bridges/" target="_blank">Tor 官方说明：网桥</a>）</figcaption>
</figure>

## 安全等级（Security Level）

Tor Browser 提供三段安全等级，点地址栏右侧的盾牌图标 >「Settings…」，再点「Change」选择等级。按下「Save and restart」并重新启动之后才会生效，重新启动会关闭所有窗口与标签页[^security-levels]，所以要在打开可疑的链接之前先调整：

- **Standard**（默认）：JavaScript 全开，网站运作如常
- **Safer**：HTTPS 站点 JS 开、HTTP 站点关闭 JS，禁用部分字体与符号，媒体不自动播放
- **Safest**：JS 全关，媒体默认不播，部分网站表单可能无法送出

何时调到 Safer 或 Safest：陌生 onion 站点、来路不明的钓鱼链接、不熟悉的域名。日常浏览与需要互动的网站可以保留 Standard。NoScript 仍存在于 Tor Browser 内，但 Tor Project 建议透过 Security Level slider 统一控制，不要直接动 NoScript 设定。

<figure markdown="span">
    <a href="https://assets.anoni.net/docs/tb-security-level.png" target="_blank">
        <img src="https://assets.anoni.net/docs/tb-security-level.png"
            alt="Tor Browser Security Level slider 的三段选项"
            title="Tor Browser Security Level slider 的三段选项"
            class="brand-frame">
    </a>
    <figcaption>Tor Browser Security Level slider 的三段选项（详见 <a href="https://support.torproject.org/zh-CN/security-settings/" target="_blank">Tor 官方说明：安全性等级</a>）</figcaption>
</figure>

## 身份隔离：New Identity 与 New Tor Circuit

Tor Browser 提供两种身份切换，效果不同：

- **New Identity**（汉堡选单 → 「New Identity」）：清空 cookies、history、开启页面，重启所有 Tor 连线。等于开一个全新身份。
- **New Tor Circuit for this Site**（地址栏左侧的线路图标，或汉堡菜单）：保留登录与标签页，只更换中间节点与出口节点，不会切断前后活动的关联。

何时用哪个：

- 跨身份操作之前用 **New Identity**。刚逛完 A 账号要切去 B 账号时，必须完整切换，否则 cookies 与浏览器状态会把两个身份连起来。浏览器以外还要顾的分层设定见 [怎么维持多个网络身分](../basics/multiple-identities.md)。
- 单一网站连不上、CAPTCHA 不停跳的时候用 **New Circuit**。保留登录，只换中间与出口节点。

Tor Browser 默认启用 First Party Isolation，cookies、cache 与 storage 依地址栏上的网站隔离，跨站追踪的难度提高。隔离的单位是网站，同一个网站开两个标签页会共用同一条线路与登录状态[^identities]。要在同一个网站使用两个账号，先用 New Identity 切换，不要同时开两个标签页。

<figure markdown="span">
    <a href="https://assets.anoni.net/docs/tb-new-identity.png" target="_blank">
        <img src="https://assets.anoni.net/docs/tb-new-identity.png"
            alt="Tor Browser 汉堡选单显示 New Identity 与 New Tor Circuit for this Site"
            title="Tor Browser 汉堡选单显示 New Identity 与 New Tor Circuit for this Site"
            class="brand-frame">
    </a>
    <figcaption>Tor Browser 汉堡选单显示 New Identity 与 New Tor Circuit for this Site（详见 <a href="https://support.torproject.org/zh-CN/managing-identities/" target="_blank">Tor 官方说明：管理身份</a>）</figcaption>
</figure>

## Tor Circuit 检视

点地址栏左侧的线路图标，会显示这个网站目前走的三个 hop（Guard、Middle、Exit）与各自的所在国家。

实际用途：

- 确认出口国家。某些网站根据 IP 提供不同地区内容，影片可能有地区锁
- 发现连线异常。有些网站会封锁特定国家或整批 Tor 出口的连接，换一条线路就可能恢复
- 排解 CAPTCHA 无限循环。看到出口国家后，用 New Circuit 换一条线路试试，出口由 Tor 随机挑选，不能指定国家

<figure markdown="span">
    <a href="https://assets.anoni.net/docs/tb-circuit-display.png" target="_blank">
        <img src="https://assets.anoni.net/docs/tb-circuit-display.png"
            alt="Tor Browser 显示当前 Tor Circuit 的三层中继节点与所在国家"
            title="Tor Browser 显示当前 Tor Circuit 的三层中继节点与所在国家"
            class="brand-frame">
    </a>
    <figcaption>Tor Browser 显示当前 Tor Circuit 的三层中继节点与所在国家（详见 <a href="https://support.torproject.org/zh-CN/managing-identities/" target="_blank">Tor 官方说明：管理身份</a>）</figcaption>
</figure>

## Onion 站点偏好

许多媒体与服务提供 onion 对应版本，例如 DuckDuckGo。网站透过 `Onion-Location` HTTP header 宣告自己的 onion 地址，Tor Browser 会在地址栏显示紫色的「.onion available」，点了才会跳到 onion 版本[^onion]。旧版可以设成自动跳转，这个选项因为容易被识别出来，已经移除[^onion-auto]。

地址栏出现洋葱图标，只代表连到某个 onion 网站，不代表是正确的那一个[^onion]。onion 字串长且不易辨识（v3 onion 是 56 字元 base32），人眼难以逐字验证。从不可信来源拿 onion 链接，社交工程风险高，建议：

- 从官方网站、官方社交账号的链接进入，加进书签
- 第一次造访后即建立书签，之后永远从书签点
- 不要相信第三方文件、论坛贴文里列出的 onion 链接

<figure markdown="span">
    <a href="https://assets.anoni.net/docs/tb-onion-location.png" target="_blank">
        <img src="https://assets.anoni.net/docs/tb-onion-location.png"
            alt="Tor Browser 对 Onion-Location 的提示"
            title="Tor Browser 对 Onion-Location 的提示"
            class="brand-frame">
    </a>
    <figcaption>Tor Browser 对 Onion-Location 的提示（详见 <a href="https://support.torproject.org/zh-CN/onion-services/" target="_blank">Tor 官方说明：洋葱服务</a>）</figcaption>
</figure>

## 指纹抗性与视窗大小

Tor Browser 的匿名性靠「全球用户长得一样」维持。几个基本动作都会破坏这个前提：

- **窗口大小**：不要最大化窗口。Tor Browser 内建 letterboxing[^2]，调整大小或最大化时会自动加灰边，让网站取得的是分组之后的尺寸。最大化之后可能落在比较少人使用的尺寸，保持默认窗口较稳妥
- **扩展**：不要安装其他浏览器扩展。NoScript 已经内置，另外安装的扩展会让你的 Tor Browser 跟全世界其他人不一样，反而更容易被指纹追踪
- **不要登录会绑真实身份的账号**。Gmail 个人账号、Facebook 真实姓名、银行账号这类，登录瞬间匿名性失效，后面所有 Tor 流量都跟你的真实身份连起来
- HTTPS-only 模式默认开启，无需手动设定

## 移动版

Android 的官方版、iOS 的 Onion Browser、两者跟桌面版的差距，以及 2026 年 8 月公开的 iOS IP 泄漏问题，整理在 [手机上的 Tor](./tor-browser-mobile.md)。

## 台湾常见错误排解

| 消息 | 可能原因 | 处理 |
|---|---|---|
| 「Connection」页显示 Tor network 为 Not connected 或 Potentially blocked | ISP 短暂干扰、防火墙阻挡 | 重试。仍失败则启用网桥 |
| 一直无法连接，换了网桥也一样 | 电脑的系统时间不正确 | 把系统时间改成自动校正，再重新连接[^troubleshooting] |
| 选用的网桥连不上 | 该网桥被封锁或停止运作 | 换网桥类型，例如 obfs4 换 WebTunnel 或 Snowflake |
| Cloudflare CAPTCHA 无限循环 | 出口节点被该站封锁 | 用 New Tor Circuit for this Site 换出口 |
| 校园或企业网络阻挡 Tor | 网络管理员封锁 entry 节点 | 先让 Connection Assist 自动尝试，仍失败再用 WebTunnel 或 Snowflake |

## :material-chat-question: 一同了解

<div class="grid cards" markdown>

- [:material-chat-question: 什么是 Tor](./what-is-tor.md)
- [:material-chat-question: 威胁模型如何建立](../basics/threat-model.md)
- [:material-chat-question: 什么是匿名网络](https://anoni.net/zh-cn/about/anonymity-network/){target="_blank"}

</div>

## :fontawesome-solid-diagram-project: 下一步可参与的项目

<div class="grid cards" markdown>

- [:material-snowflake: Tor Snowflake 网桥](https://anoni.net/zh-cn/join/tor-snowflake/){target="_blank"}
- [:material-server-network: Tor Relay 架设指南](https://anoni.net/zh-cn/join/setup-tor-relay/){target="_blank"}
- [:material-translate-variant: 中文化与文件翻译](https://anoni.net/zh-cn/join/i18n/){target="_blank"}

</div>

[^1]: [New Release: Tor Browser 11.5](https://blog.torproject.org/new-release-tor-browser-115/){target="_blank"} - The Tor Project Blog
[^2]: [Anti-Fingerprinting / Letterboxing](https://support.torproject.org/tor-browser/features/fingerprinting-protections/){target="_blank"} - Tor Project Support
[^hide-tor]: [Using Tor Browser safely](https://support.torproject.org/tor-browser/security/using-tb-safely/){target="_blank"} - Tor Project Support。
[^censored]: [Connecting from censored regions](https://support.torproject.org/tor-browser/circumvention/connecting-from-censored-regions/){target="_blank"} - Tor Project Support，查证日 2026-12。
[^getting-bridges]: [Getting bridges](https://support.torproject.org/tor-browser/circumvention/getting-bridges/){target="_blank"} - Tor Project Support，查证日 2026-12。
[^security-levels]: [Security levels](https://support.torproject.org/tor-browser/features/security-levels/){target="_blank"} - Tor Project Support。
[^identities]: [Managing identities](https://support.torproject.org/tor-browser/features/managing-identities/){target="_blank"} - Tor Project Support。
[^onion]: [Onion services](https://support.torproject.org/tor-browser/features/onion-services/){target="_blank"} - Tor Project Support。
[^onion-auto]: [Remove the "Prioritize .onion sites when known" option](https://gitlab.torproject.org/tpo/applications/tor-browser/-/work_items/42444){target="_blank"} - Tor Project GitLab，2024-03-25 结案。
[^troubleshooting]: [Troubleshooting](https://support.torproject.org/tor-browser/encountering-issues/troubleshooting/){target="_blank"} - Tor Project Support。

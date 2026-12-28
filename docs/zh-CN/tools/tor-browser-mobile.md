---
title: 手机上的 Tor
description: Android 有 Tor Project 官方的 Tor Browser，iOS 没有官方版本，只能用社区维护的 Onion Browser。这一页说明两边各自的安装方式、第一次启动要处理什么、如何确认自己真的走在 Tor 上，以及什么时候应该放下手机改用电脑。
icon: material/cellphone-lock
---

# :material-cellphone-lock: 手机上的 Tor

看到一个 `.onion` 地址，用平常的浏览器打不开，需要的是 Tor。手机上要装什么，Android 与 iOS 的答案不一样，两边能做到的事也不一样。

先读过 [什么是 Tor](./what-is-tor.md) 会比较好理解底下的取舍。网桥与安全等级的细节在 [Tor Browser 进阶设置](./tor-browser-advanced.md)，这一页只说明手机上不同的部分。

## 两个平台的差别

Android 上有 Tor Project 自己发布的 Tor Browser，跟桌面版同一个 Tor 引擎，多数设置齐备。

iOS 上没有官方版本。Apple 要求 iOS 上所有浏览器都用 WebKit 渲染，而 Tor Browser 的指纹抗性建立在对浏览器引擎的修改上，那些修改在 WebKit 上做不出来。限制来自 Apple 的平台政策，跟版本新旧无关。Tor Project 因此把 iOS 读者指向 Onion Browser。[^1]

| | Android | iOS |
|---|---|---|
| 官方版本 | 有，Tor Project 发布 | 没有 |
| App 名称 | Tor Browser for Android | Onion Browser |
| 流量走 Tor | 是 | 多数是，影音与部分连接例外 |
| 指纹抗性 | 接近桌面版 | 做不到，受 WebKit 限制 |
| 系统需求 | Android 8.0 以上 | 依 App Store 标示 |

要打开一个 `.onion` 地址，Android 与 iOS 都可以。差别是 iOS 无法抵抗指纹追踪（网站用浏览器特征辨认你的做法），部分连接还可能露出你的真实 IP（见 [iOS 只有 Onion Browser](#iOS-只有-Onion-Browser)）。

## Android 有四个获取渠道

Tor Project 列出的渠道是 Google Play、F-Droid、官方网站与 GetTor。[^2]

**Google Play** 最直接，更新由系统处理。需要 Google 账号，而且下载记录会留在账号上。

**F-Droid** 不需要 Google 账号。步骤是先装 F-Droid，在 **My Apps** 底下的 **Repositories** 加入 Guardian Project 的官方仓库，再搜索 Tor Browser for Android 安装。[^3]

**官方网站**直接给 APK 文件，前面两个渠道连不上时用它。

**GetTor** 是连官网都被封锁时的最后手段，透过电子邮件或其他渠道取得下载链接。

选哪一个取决于你的处境。想避开 Google 账号就用 F-Droid。所在地封锁较严重时，Google Play 与 F-Droid 可能都连不上，往官方网站与 GetTor 找。

Tor Project 的签名验证说明只涵盖 Windows、macOS 与 Linux，没有 Android 的步骤[^4]。官方下载目录替每个 APK 附了签名文件（`.apk.asc`），熟悉桌面版验证步骤的人可以在电脑上验证。不熟悉的话，只从官方网站或 GetTor 给的链接下载，不要安装别人转传的 APK。能用 F-Droid 或 Google Play 就用，那两个渠道的完整性由商店负责，直接下载 APK 是它们都连不上时的备案。

## 第一次启动要处理的事

打开 Tor Browser for Android 之后会先连线。连不上的话，通常是网络端挡掉了 Tor。App 里有 Connection Assist，也可以手动选网桥。哪一种网桥适合哪一种封锁，写在 [Tor Browser 进阶设置](./tor-browser-advanced.md#连线Connection-Assist-与桥接)。

安全等级预设是 **Standard**。要提高到 **Safer** 或 **Safest** 之前，先看 [安全等级的说明](./tor-browser-advanced.md#安全等级Security-Level)，等级愈高，愈多网站会显示不正常，值不值得取决于你在抗谁。

## iOS 只有 Onion Browser

!!! warning "iOS 上可能露出真实 IP 的情况"

    iOS 的浏览器都建立在 Apple 的 WebKit 上，部分连接会绕过 Tor，让网站取得你的真实 IP 地址。敏感的浏览改用电脑，手边没有电脑时用 Android 版。EFF 也建议不要在 iOS 上用 Onion Browser 做高度敏感的浏览[^ssd-mobile]。

    - **使用 App 内置的 Tor 时**：网站可以通过 WebRTC（网页视频通话用的技术）取得你的真实 IP，影音也不会走 Tor。这是 WebKit 本身的限制，更新 App 不会消失。Onion Browser 的说明写明搭配 Orbot 比较安全[^ob-faq]
    - **2026 年 8 月公开的 WebKit 漏洞**：网站可以绕过 Tor 取得你的 IP。Onion Browser 3.4.1 修正了其中一项，其余依开发者的说明，在 Silver 与 Gold 安全等级会挡下[^ob-341][^webkit-leak]

    一定要用 iOS 时，照下面的顺序设置：

    1. 把 iOS 与 Onion Browser 更新到最新版
    2. 安装 Orbot（让整支手机的连接都走 Tor 的 App），先在 Orbot 连上 Tor
    3. 第一次打开 Onion Browser 时选择使用 Orbot。之前选过内置的 Tor，到 App 的设置里切换回 Orbot
    4. App 内的安全等级维持 Silver 或改成 Gold，不要用 Bronze。调高等级不能取代 Orbot
    5. Orbot 可能被 iOS 中止，每次开始浏览前先确认它仍在连接

    已遭利用的 iOS 漏洞整理在[操作系统与浏览器的已遭利用漏洞](../changelog/os-browsers.md)。

Onion Browser 在 App Store 上架，开源，贡献者包含 Mike Tigas、Benjamin Erhart 与 Guardian Project。它不是 Tor Project 的官方产品。

- 一般网页的流量走 Tor，可以打开 `.onion` 地址，WebRTC 与影音例外（见上方）
- 指纹抗性做不到桌面版的程度。同一个网站在不同时间把你的浏览器指纹比对成同一人的概率，比在桌面版 Tor Browser 上高
- 更新节奏跟 Tor Project 的桌面版与 Android 版各自独立

在 iOS 上只想读一个 `.onion` 页面，照上方的步骤设置好之后，Onion Browser 够用。想在手机上维持一个不被关联的身份，iOS 无法提供那个保证。

## 怎么确认真的走在 Tor 上

装好之后开 [check.torproject.org](https://check.torproject.org/){target="_blank"}。不是走 Tor 的时候，那一页会直接写着 Sorry. You are not using Tor.，并列出你的 IP。在 iOS 上，检查通过只代表网页本身走 Tor，不包含 WebRTC 与影音。

`.onion` 地址没有证书颁发机构背书，已经有人用相似的地址架设钓鱼网站。读本站的 onion 版本时，在 Tor Browser（iOS 用 Onion Browser）的地址栏自行输入 `anoni.net/docs/zh-cn`，从这个 HTTPS 版页脚「Tor：」后面取得地址，跟 onion 版的地址栏逐字比对之后加入书签，之后都从书签进入。不要用 onion 版页脚印的地址核对，因为仿冒的网站也可以印上自己的地址。三种阅读方式的差别写在 [你正在用哪一种方式阅读](../about/how-you-are-reading.md)。

## 什么时候该换成电脑

手机上的 Tor 适合临时查阅与日常浏览。威胁模型落在记者或行动者那一端的时候，指纹抗性与操作系统层级的隔离都重要，需要桌面版的 Tor Browser 或 [Tails](./what-is-tails.md)。

## 用手机帮别人连上 Tor 是另一回事

自己读 Tor 跟帮审查地区的人连上 Tor 是两件事，后者用手机就能做。浏览器标签页版的 [Snowflake](https://anoni.net/zh-cn/join/tor-snowflake/){target="_blank"} 在手机上效果有限，标签页进到后台之后 Android 经常直接中断 WebRTC 连线。另有独立的 Snowflake Volunteer App，由葡萄牙的开发团队 Bloco 制作，Tor Project 的博客有介绍[^snowflake-app]。它用的是后台服务，可以设置只在 Wi-Fi 或只在充电时运作，那才是手机长期贡献的做法。

## 接下来

装好之后，设置的细节看 [Tor Browser 进阶设置](./tor-browser-advanced.md)。想知道自己需要调到什么程度，先回头建立 [威胁模型](../basics/threat-model.md)。

## :material-chat-question: 一同了解

<div class="grid cards" markdown>

- [:material-chat-question: 什么是 Tor](./what-is-tor.md)
- [:material-cog-outline: Tor Browser 进阶设置](./tor-browser-advanced.md)
- [:material-routes: 你正在用哪一种方式阅读](../about/how-you-are-reading.md)

</div>

## :fontawesome-solid-diagram-project: 下一步可参与的项目

<div class="grid cards" markdown>

- [:material-snowflake: Tor Snowflake 网桥](https://anoni.net/zh-cn/join/tor-snowflake/){target="_blank"}
- [:material-server-network: Tor Relay 架设指南](https://anoni.net/zh-cn/join/setup-tor-relay/){target="_blank"}
- [:material-translate-variant: 中文化与文件翻译](https://anoni.net/zh-cn/join/i18n/){target="_blank"}

</div>

[^1]: [Can I run Tor Browser on an iOS device?](https://support.torproject.org/tormobile/tormobile-3/){target="_blank"} - Tor Project Support。原文写着 Apple requires browsers on iOS to use something called Webkit, which prevents Onion Browser from having the same privacy protections as Tor Browser。
[^2]: [Tor Browser for Android](https://support.torproject.org/mobile-tor/){target="_blank"} - Tor Project Support。原文列出 the Play Store, F-Droid, the Tor Project website and GetTor，系统需求是 Android 8.0 以上。
[^3]: [How do I install Tor Browser for Android from F-Droid?](https://support.torproject.org/tormobile/tormobile-7/){target="_blank"} - Tor Project Support，含加入 Guardian Project 仓库的完整流程。
[^4]: [How can I verify Tor Browser's signature?](https://support.torproject.org/tbb/how-to-verify-signature/){target="_blank"} - Tor Project Support，该页只涵盖 Windows、macOS 与 GNU/Linux。
[^ob-faq]: [FAQs](https://onionbrowser.com/faqs){target="_blank"} - Onion Browser，2026-12-28 查看，页面没有标示日期。
[^ob-341]: [Onion Browser 3.4.1](https://github.com/OnionBrowser/OnionBrowser/releases/tag/v3.4.1){target="_blank"} - Onion Browser，2026-08-11。
[^snowflake-app]: [Snowflake Volunteer](https://blog.torproject.org/snowflake-volunteer-standalone-app-to-help-people-bypass-censorship/){target="_blank"} - Tor Project Blog。
[^webkit-leak]: [Apple WebKit privacy leaks impact Tor, Psylo, and iCloud Private Relay](https://cyberinsider.com/apple-webkit-privacy-leaks-impact-tor-psylo-and-icloud-private-relay/){target="_blank"} - CyberInsider，2026-08-05。
[^ssd-mobile]: [How to: Use Tor on Android and iPhone](https://ssd.eff.org/module/how-to-use-tor-on-android-and-iphone){target="_blank"} - EFF Surveillance Self-Defense，页首的提醒。

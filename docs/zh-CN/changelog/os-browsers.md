---
title: 操作系统与浏览器的已遭利用漏洞
description: iOS、macOS、Windows、Android、Chrome 与 Firefox 已遭实际利用的漏洞整理，只收上游标注已被利用或进了 CISA 已知遭利用漏洞目录的项目，写明影响哪些版本、要更新到哪一版。
icon: material/shield-alert-outline
digest:
  name: 操作系统与浏览器
  devices: [iphone, mac, windows, linux, android]
  tracks:
    - name: iOS
      devices: [iphone]
    - name: macOS
      devices: [mac]
    - name: Windows
      devices: [windows]
    - name: Android
      devices: [android]
    - name: Chrome
      devices: [windows, mac, linux, android]
    - name: Firefox
      devices: [windows, mac, linux, android]
  basis: 上游标注已被利用或已收入 CISA 的目录
---

# :material-shield-alert-outline: 操作系统与浏览器的已遭利用漏洞

手机、电脑与浏览器每个月都有上百个安全修补，绝大多数跟着自动更新装上即可，逐版追踪对一般读者帮助不大。本页只收已经有人在利用的漏洞，也就是上游在公告里标注已被实际利用，或被美国 CISA 收入已知遭利用漏洞目录（KEV）的项目，每一条都是<span class="urg-tag urg-tag--now">立刻</span>，看到就当天更新。Windows 只收影响桌面版的月份，被利用的漏洞只在 SharePoint、Exchange 这类服务器产品，或在 Microsoft Defender 这种自动更新的组件上，那个月就不收。新的条目永远在最上面。

读者要做的是打开自动更新，看到更新提示就尽快安装，装完重新启动。各设备的设置方式整理在[一般人平常该做到什么](../scenarios/everyday-baseline.md)。Tor Browser 的版本另外整理在 [Tor 更新日志](./tor.md)。

想自己追上游公告的话，要看的官方来源如下：

- Apple：[安全更新发布页](https://support.apple.com/en-us/100100){target="_blank"}，公告里写到 exploited 的项目就是已被利用
- Microsoft：[MSRC 安全更新指南](https://msrc.microsoft.com/update-guide){target="_blank"}，看 Exploited 字段
- Android：[Android 安全公告](https://source.android.com/docs/security/bulletin){target="_blank"}与 [Pixel 更新公告](https://source.android.com/docs/security/bulletin/pixel){target="_blank"}，利用状态有时只写在后者
- Chrome：[Chrome Releases](https://chromereleases.googleblog.com/){target="_blank"}，已被利用的会写明 exists in the wild
- Firefox：Mozilla 的[安全公告](https://www.mozilla.org/security/advisories/){target="_blank"}，看有没有写到 attacks in the wild
- 跨厂商：CISA 的[已知遭利用漏洞目录](https://www.cisa.gov/known-exploited-vulnerabilities-catalog){target="_blank"}，上游事后才补上的利用证据常先出现在这里

## 先查自己的版本

### iPhone 与 iPad

Apple 同一天常常发好几条更新线，版本号差很多，内容也不一样。以 2026 年 9 月 14 日 iOS 27 推出之后的状况来说：

| 机型 | 目前的更新线 |
|---|---|
| iPhone 11 以后、iPad Pro 12.9 英寸四代以后、iPad Pro 11 英寸二代以后、iPad Air 4 以后、iPad 9 以后、iPad mini 6 以后 | 27.x |
| iPad Pro 12.9 英寸三代、iPad Pro 11 英寸一代、iPad Air 3、iPad 8、iPad mini 5 | 26.x，硬件升不上 27 |
| iPhone XS、XS Max、XR、iPad 7 | 18.x |
| iPad Pro 12.9 英寸二代、iPad Pro 10.5 英寸、iPad 6 | 17.x |
| iPhone 8、8 Plus、X、iPad 5、iPad Pro 9.7 英寸、iPad Pro 12.9 英寸一代 | 16.x |
| iPhone 6s、7、SE 一代、iPad Air 2、iPad mini 4、iPod touch 7 | 15.x |

越旧的线收到的修补越少也越慢。完全收不到更新的机型代表已知漏洞不再有人修，处理敏感数据的话该考虑换机。

长期可能被锁定的人（记者、律师、人权工作者、社运参与者）另外开启锁定模式（Lockdown Mode），位置在设置、隐私与安全性、锁定模式。它会关掉多项常被用来递送攻击的功能，代价是部分网页与附件无法正常显示。

### Mac

Apple 同时维护最新版与前两代，安全修补三条线都发，但只有最新线拿得到新功能与完整的修补集。

| 线 | 版本号 | 状态 |
|---|---|---|
| Golden Gate | 27.x | 最新，修补最完整 |
| Tahoe | 26.x | 前一代，安全修补跟上 |
| Sequoia | 15.x | 再前一代，收到的修补数量最少 |

2026 年 9 月 14 日 Golden Gate 27 推出，三条线整个往后推一格。Sonoma 14.x 系统本身最后一次收到修补是 8 月 6 日的 14.8.9，Apple 的安全更新页没有列出停止维护的日期，还在 Sonoma 的 Mac 不能指望再收到系统修补。硬件太旧升不上最新线的话，留在 Tahoe 或 Sequoia 仍然收得到安全修补。

### Android

Android 设备的实际补丁级别由手机厂决定，跟 Google 公告的日期不是同一件事。位置在设置、关于手机、Android 安全更新，各家界面名称略有差异，显示的是一个像 `2026-08-05` 的日期。

- 落后一个月以内属于正常，各厂都需要时间整合与测试。
- 落后三个月以上，代表这段期间公开的漏洞在你的设备上都还没补。
- 完全停止更新的设备，已知漏洞不会再有修补。处理敏感联络或采访工作的话，该考虑换机或改装仍在维护的系统。

### Chrome 与 Firefox

两个浏览器都会在后台下载更新，但要重新启动浏览器才会生效。长时间不关浏览器的人，可能早就下载了新版却一直在运行旧版。Chrome 在地址栏输入 `chrome://settings/help` 可以查看版本，Firefox 在菜单的「帮助」里点「关于 Firefox」。

iPhone 与 iPad 上的 Chrome 与 Firefox 用的是 Apple 的 WebKit 引擎，修补跟着系统更新走。Edge、Brave 这类以 Chromium 为基础的浏览器要等各自的更新。

## Windows 2026 年 12 月

> 2026-12-08 · [MSRC](https://msrc.microsoft.com/update-guide){target="_blank"} · [IIS 紧急更新的说明](https://www.microsoft.com/en-us/msrc/blog/2026/12/customer-guidance-for-the-out-of-band-iis-security-update-cve-2026-105519){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>两个影响桌面版的漏洞先后进了 CISA 的已知遭利用漏洞目录（KEV），一个在 12 月 8 日的例行更新修复，另一个在 12 月 10 日以额外的紧急更新（out-of-band）修补。两个都要装完更新、重新启动才生效。
- CVE-2026-145705：HTTP.sys 的越界读取。HTTP.sys 是 Windows 内置、替各种服务接收 HTTP 请求的核心组件，攻击者不需要登录，发送特制的 HTTP 请求就能读到高权限进程的内存内容，CVSS 7.5。12 月 8 日发布时微软标为没有被利用，12 月 16 日修订数据，写明已经掌握可靠的利用证据，CISA 同一天收进 KEV。数据里的 Exploited 字段到 12 月 19 日仍是 No，只看那个字段会漏掉它。
- HTTP.sys 那一项影响 Windows 10 的 1809、21H2、22H2，Windows 11 的 24H2、25H2、26H1、26H2，以及 Windows Server 2019 以后，装了 12 月例行更新就已经涵盖。
- CVE-2026-105519：IIS（Internet Information Services，Windows 内置的网页服务器）的路径解析错误。攻击者不需要登录、也不需要用户操作，发送特制的请求就可能绕过网站的访问限制，最严重可以远程执行代码，CVSS 8.1。成立的条件是网站用了 ASP.NET 的表单验证（Forms authentication）或按网址设置的授权。微软在 12 月 10 日发布时就标为已被利用、已公开披露，CISA 同一天收进 KEV。
- Windows 10 与 11 都在 IIS 那一项的范围内，但 IIS 默认没有安装，一般个人电脑多半没有开启。在自己电脑上搭建网站或做 ASP.NET 开发的人要优先处理，Visual Studio 2017 以后的几个版本也列在受影响产品里。紧急更新是累积更新，还没装 12 月例行更新的人装这一个就同时涵盖两者，只需重新启动一次。
- 同月另有三项标为已被利用，但都在服务器或云端，按本页判断标准不另外列出。ASP.NET 动态编译的 .NET Framework 漏洞（CVE-2026-142748）从 12 月 9 日起有攻击证据，CISA 注明已被用在勒索软件攻击。另外两项是 Exchange Server 的 Outlook 网页版跨站脚本（CVE-2026-145693）与 Azure API Management（CVE-2026-139934）。管理 ASP.NET 网站或 Exchange 的人要另外处理。
- 以微软 12 月 19 日修订的数据计算，12 月有 3763 个 CVE，385 个被评为 Critical（以不同 CVE 计），受影响产品列了 Windows 的有 811 个。总数里 Azure Linux 占 1752 个、Edge 占 666 个，12 月 9 日以后首次登记的 1255 个也几乎都在这两条产品线。
- 不需要登录、从网络就能触发的 CVSS 9.8 有四个打得到桌面版，Kerberos（CVE-2026-132566）、QUIC（CVE-2026-135352）、OLE（CVE-2026-135353）与 OpenSSH for Windows（CVE-2026-125570）。OLE 那一个被微软评为较可能被利用，应用程序处理特制的文件就会触发。OpenSSH 那一个只影响开了 OpenSSH 服务器的电脑。四个都没有标为已被利用，跟着平常的更新节奏装上即可。
- 公开披露、还没有被利用的有 Narrator（Windows 内置的屏幕朗读程序）的提权（CVE-2026-135312）。实际接触到电脑的人可以在锁定屏幕用 Narrator 绕过登录限制，前提是设备提供 Microsoft 账户登录的选项。

## Chrome 2026 年 11 月

> 2026-11-23 · [Chrome Releases](https://chromereleases.googleblog.com/2026/11/){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>11 月 9 日的 157.0.8103.50/.51（Linux 是 157.0.8103.50）修复了 9 个安全问题，其中 CVE-2026-125350 已被利用。Google 在公告里写明知道这个漏洞的利用程序在外流传（exists in the wild），严重程度评为 High。之后的 157.0.8103.78、11 月 17 日的 158 与 11 月 23 日的 158.0.8127.88 都涵盖这一项，12 月 1 日另有 158.0.8127.107，更新到最新的稳定版即可。
- CVE-2026-125350 是 XML 处理组件的 use-after-free（程序把内存还回去之后又拿来用），11 月 6 日报告，三天后修复。CISA 在 11 月 10 日把它收进已知遭利用漏洞目录（KEV）。
- 同一版其余 6 个 High 分布在 WebGL、FileSystem、Compositing、GPU、V8 与 XML 各一个，另有 2 个 Medium 在 GPU。
- 扩展稳定版（Extended Stable，只有 Windows 与 Mac）同日更新到 156.0.8078.96，修补清单里也有 CVE-2026-125350。Android 版同日发布 157.0.8103.50，公告写明修补内容跟桌面版相同。Edge、Brave 这类基于 Chromium 的浏览器要等各自的更新，Tor Browser 基于 Firefox，不受这一项影响。
- 11 月 23 日的 158.0.8127.88/.89（Linux 是 158.0.8127.88）只修 1 个安全问题，是 Critical 等级的 Variations（Chrome 用来分批推出实验功能的配置机制）输入验证不当（CVE-2026-134401），由 Google 在 8 月 28 日报告。Google 没有标注它已被实际利用，单看这一版是尽快。扩展稳定版同日更新到 156.0.8078.114，修的是同一项。Android 版同日发布 158.0.8127.92，公告写明修补内容跟桌面版相同。
- 11 月 17 日的大版本 158.0.8127.36/.37（Linux 是 158.0.8127.36）修复了 204 个安全问题，Critical 6 个、High 62 个、Medium 82 个、Low 54 个。Google 没有标注其中任何一项已被实际利用。6 个 Critical 落在 WebView、GPU、Media、垃圾回收（GarbageCollection）、ANGLE 与 WebAudio（CVE-2026-130963、CVE-2026-131031、CVE-2026-131060、CVE-2026-131008、CVE-2026-131054、CVE-2026-130975），High 里 GPU 有 7 个、ANGLE 有 6 个。
- 扩展稳定版同日更新到 156.0.8078.108/.109，修复了 79 个，Critical 3 个。Android 版同日发布 158.0.8127.42。159 在 11 月 18 日以抢先稳定版推给一小部分 Windows 与 Mac 用户，Android 版同日跟进，两份公告都没有列出安全修补。11 月 24 日抢先稳定版更新到 159.0.8154.33/.34，Android 版同日跟进，同样没有列出安全修补。
- 11 月 11 日的 157.0.8103.78/.79（Linux 是 157.0.8103.78）修复了 83 个安全问题，Critical 5 个、High 78 个。Google 没有标注其中任何一项已被实际利用，单看这一版是尽快。5 个 Critical 都是 use-after-free，落在 ServiceWorker、CSS、Layout、Skia 与无障碍组件（CVE-2026-126885、CVE-2026-126895、CVE-2026-126879、CVE-2026-126846、CVE-2026-126911）。High 里 V8（Chrome 的 JavaScript 引擎）有 17 个、它的编译器 Turbolev 另有 2 个，图形库 Skia 有 16 个。
- 扩展稳定版同日更新到 156.0.8078.100，修复了 72 个，Critical 4 个。Android 版同日发布 157.0.8103.78，公告写明修补内容跟桌面版相同。
- 11 月 3 日的大版本 157.0.8103.38/.39 修复了 213 个安全问题，Critical 7 个、High 77 个、Medium 75 个、Low 54 个。Google 没有标注其中任何一项已被实际利用。
- 157 的 7 个 Critical 里，Dawn（Chrome 的 WebGPU 实现）有 2 个缓冲区溢出（CVE-2026-121156、CVE-2026-121247），ANGLE 有 1 个内存损坏（CVE-2026-121229），另外 4 个是 use-after-free，落在 WebGL、预渲染（Prerender）、Geometry 与 Core（CVE-2026-121246、CVE-2026-121035、CVE-2026-121203、CVE-2026-121126）。High 里 V8 有 10 个、Skia 有 5 个，PDF 引擎 PDFium 有 3 个。
- 扩展稳定版在 11 月 3 日先更新到 156.0.8078.88，修复了 55 个安全问题，Critical 3 个。Android 版同日发布 157.0.8103.38，公告写明修补内容跟桌面版相同。
- 158 已经在 11 月 4 日以抢先稳定版（Early Stable）推给一小部分 Windows 用户，Android 版在 11 月 5 日跟进，11 月 12 日两边各更新到 158.0.8127.36。iOS 版在 11 月 10 日直接以稳定版发布 158。这几份公告都没有列出安全修补。

## Windows 2026 年 11 月

> 2026-11-10 · [MSRC](https://msrc.microsoft.com/update-guide){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>截至 11 月 11 日有 1342 个 CVE（Windows 本体 745 个），68 个被评为 Critical（按不同的 CVE 计），一个标为已被实际利用。被利用的那一个在 Outlook，Windows 本体没有，但它打的是桌面上的 Office，按本页判断标准列为立刻。
- CVE-2026-124194：Outlook 的仿冒漏洞。攻击者发送特制的邮件文件，用户在 Outlook 打开之后，Outlook 会连接到攻击者控制的网络位置，平常的外部内容警告不会出现。用户的 NTLMv2 哈希（Windows 用来证明登录身份的凭据摘要）因此泄露，攻击者可以拿它冒用用户的身份。需要用户亲手打开文件，预览窗格不会触发。微软在数据里标的是已检测到利用行为，CVSS 6.5。
- 受影响的是 Microsoft 365 Apps 企业版与 Office LTSC 2021、2024。Office 的更新走自己的渠道，通常会在后台自动安装，企业环境常会推迟。用 Outlook 收信的人可以从「文件」、「账户」、「更新选项」手动执行一次「立即更新」。
- CISA 的已知遭利用漏洞目录（KEV）已经收录这一项，收录日期记为 11 月 10 日，11 月 11 日写稿时还查不到。
- Windows 本体这个月没有标为已被实际利用的项目，整份数据也没有标为公开披露的项目。Windows 本体的 Critical 有 37 个，Hyper-V 的 8 个提权最集中，Message Queuing（MSMQ）另有 5 个远程执行代码。
- 不需要登录、从网络就能触发的 Critical 里，LDAP 的 CVE-2026-119958 与 Xbox Live 网络服务的 CVE-2026-112967 都是 CVSS 9.8。LDAP 那一个从 Windows 10 1607 到 Windows 11 26H2、Windows Server 2016 以后都在范围内，Xbox Live 那一个只影响桌面版，攻击者需要在同一个网络里。NAT 的 CVE-2026-113862 被微软评为较可能被利用（Exploitation More Likely），攻击者需要赢得竞争条件才能成功。三个都没有标为已被实际利用，跟着平常的更新节奏装上即可。
- Windows Search 的 CVE-2026-116928 同样是 CVSS 9.8，攻击路径在 Exchange Server。Exchange 会自动为附件建立索引，收件人不必打开邮件就会触发，管理 Exchange 的人要优先处理。
- Windows 本体的 745 个里，最多的四个组件是 Windows Advanced Rasterization Platform（WARP，在 CPU 上运行的软件绘图）37 个、Windows Installer 36 个、Graphics Kernel 35 个与 Windows Kernel 28 个。类型以提权最多，有 475 个，远程执行代码与信息泄露各 104 个。
- 总数 1342 个里，Azure Linux 占 84 个、Edge 占 166 个，其余 347 个分散在 Office、开发工具与其他产品。这两条产品线的数字通常会在发布后几周持续增加，10 月那一轮就从发布当天的 1758 个增加到 11 月 7 日的 3491 个。
- 11 月 14 日以微软当天修订的数据再数一次，总数 1644 个、Critical 76 个（以不同 CVE 计）。增加的项目几乎都在 Azure Linux 与 Edge，11 月 11 日以后首次登记的就有 Azure Linux 174 个、Edge 121 个，另有 1 个是 Office 的 OneNote。其中 Edge 的 4 个 Critical 就是 Chrome 11 月 11 日修复的 Chromium 漏洞，Azure Linux 另有 3 个。Windows 本体没有新增项目，11 月 13 日只更新了几项的致谢名单，另有两项补上受影响的 Office 版本，已被利用的仍只有 CVE-2026-124194。
- 11 月 21 日以微软 11 月 20 日修订的数据再数一次，总数 1918 个、Critical 109 个（以不同 CVE 计）。11 月 14 日以后首次登记的项目，Azure Linux 有 221 个（Critical 14 个），另有 15 个云服务在 11 月 19 日一起登记，包括 Azure 的多项服务、Entra ID、SharePoint Online 与 Microsoft 365 Copilot，15 个都评为 Critical。云服务由微软在服务器端修好，公告写明用户不需要做任何事。
- 微软另外补登 SharePoint 的两项（CVE-2026-124222、CVE-2026-124223），说明这两项已经由 11 月的更新修好，只是发布时漏列，装过 11 月更新的人不必再做什么。Windows 本体没有新增项目，已被利用的仍只有 CVE-2026-124194。

## iOS 27.2.1、26.7.3、18.7.12

> 2026-11-09 · [27.2.1 公告](https://support.apple.com/en-us/149715){target="_blank"} · [26.7.3 公告](https://support.apple.com/en-us/149716){target="_blank"} · [18.7.12 公告](https://support.apple.com/en-us/149717){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>27.x 与 26.x 线今天就更新。27.2.1 补 9 个 CVE、26.7.3 补 8 个，其中 Brotli 的越界写入（CVE-2026-111497）在 10 月 27 日被 CISA 收入 KEV。Brotli 是 Google 开发的压缩格式，网页服务器常用它压缩传给浏览器的内容，许多软件都内置它的解码器。Apple 的公告写的是处理恶意制作的输入可能导致内存损坏，没有标注任何一项已被实际利用，也没有说明系统里哪些组件会用到 Brotli。
- KEV 收录的对象是 Brotli 库本身，条目没有写明攻击发生在哪一种产品上。按本页判断标准，漏洞进了 CISA 的目录就列为立刻。从 CISA 收录到 Apple 发布修补，中间隔了 13 天。
- 18.7.12 的清单里没有 Brotli 的修补，Apple 没有说明 18.x 线是否受影响。18.7.12 的 6 个修补全部要靠近设备才能触发，包含在蓝牙范围内、在同一个网络上，或实际取得手机。Apple 没有标注任何一项已被实际利用。
- 三条线都有的是蓝牙配对相关的问题。CoreUtils 有一个恶意的蓝牙设备不需要用户操作就能完成配对（CVE-2026-113965），另一个让蓝牙范围内的攻击者绕过配对码的尝试次数上限、同样不需要用户操作就能配对（CVE-2026-113964）。AirPlay 与 rapportd 各有一个配对码次数上限的绕过，前者在蓝牙范围内、后者在同一个网络上。次数上限被绕过之后，附近的人可以反复猜配对码，直到把自己的设备配对上去。
- Bluetooth 另有一个释放后使用（use-after-free，程序继续使用已经归还的内存）的问题，蓝牙范围内就能损坏进程内存（CVE-2026-113970），三条线也都有。
- iMessage 群组有两个问题，27.x 与 26.x 线都修复了，18.7.12 的清单里没有。远程攻击者可能加入 iMessage 群组并收到群组里的信息（CVE-2026-113961），新加入群组的人可能读到加入之前的信息（CVE-2026-113960）。用 iMessage 群组讨论敏感事情的人，更新之前先别在群组里传重要的内容。
- 只在 27.2.1 的是 App Intents 一个应用可以访问敏感的用户数据（CVE-2026-113963）。只在 18.7.12 的是 MediaRemote，实际取得手机的人可以在锁定屏幕把设备配对到 AirPlay 接收器（CVE-2026-113971）。
- 26.7.3 的 8 个都在 27.2.1 的清单里，27.2.1 多出来的只有 App Intents 那一个。同日的 macOS 更新修复了同一批，见下一条。

## macOS Golden Gate 27.2.1、Tahoe 26.7.3、Sequoia 15.8.3

> 2026-11-09 · [Golden Gate 27.2.1 公告](https://support.apple.com/en-us/149718){target="_blank"} · [Tahoe 26.7.3 公告](https://support.apple.com/en-us/149719){target="_blank"} · [Sequoia 15.8.3 公告](https://support.apple.com/en-us/149720){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>三条线同日发布，各补 8 个 CVE，三份清单完全相同。其中 Brotli 的越界写入（CVE-2026-111497）在 10 月 27 日被 CISA 收入 KEV。Brotli 是 Google 开发的压缩格式，网页服务器常用它压缩传给浏览器的内容，许多软件都内置它的解码器。Apple 的公告写的是处理恶意制作的输入可能导致内存损坏，没有标注任何一项已被实际利用，也没有说明系统里哪些组件会用到 Brotli。
- KEV 收录的对象是 Brotli 库本身，条目没有写明攻击发生在哪一种产品上。按本页判断标准，漏洞进了 CISA 的目录就列为立刻，三条线今天都要更新。从 CISA 收录到 Apple 发布修补，中间隔了 13 天。
- 其余 7 个里有 5 个跟蓝牙与 AirPlay 有关，要在蓝牙范围内或同一个网络上才能触发。CoreUtils 有一个恶意的蓝牙设备不需要用户操作就能完成配对（CVE-2026-113965），另一个让蓝牙范围内的攻击者绕过配对码的尝试次数上限、同样不需要用户操作就能配对（CVE-2026-113964）。AirPlay 与 rapportd 各有一个配对码次数上限的绕过，Bluetooth 有一个蓝牙范围内就能损坏进程内存的问题（CVE-2026-113970）。
- iMessage 群组有两个问题，远程攻击者可能加入群组并收到群组里的信息（CVE-2026-113961），新加入群组的人可能读到加入之前的信息（CVE-2026-113960）。在 Mac 上用信息应用参与 iMessage 群组的人，iPhone 与 Mac 都要更新。
- 11 月 9 日的安全更新发布页没有 Safari 的项目。Sonoma 14.x 这一轮仍然没有对应版本。iPhone 与 iPad 的对应版本见上一条，iOS 27.2.1 比 Golden Gate 27.2.1 多一个 App Intents 的项目。

## iOS 27.2、26.7.2、18.7.11

> 2026-10-26 · [27.2 公告](https://support.apple.com/en-us/149230){target="_blank"} · [26.7.2 公告](https://support.apple.com/en-us/149227){target="_blank"} · [18.7.11 公告](https://support.apple.com/en-us/149225){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>还在 18.x 线的机型今天就更新。iPhone XS、XS Max、XR 与 iPad 7 收到 18.7.11，补上 9 月 28 日 26.7.1 修复的 CoreGraphics 越界写入（CVE-2026-86950）。Apple 在公告里附上同一段说明，这个问题可能已被用于针对特定人士、极为精密的攻击，对象是 iOS 27 之前的版本。CISA 也已在 9 月 29 日收入 KEV。
- 18.7.11 跟 26.7.1 隔了 28 天，旧机上的同一个漏洞在这段期间没有修补。另外两项是 CoreMedia 让恶意应用未经允许使用摄像头（CVE-2026-86990），以及 Audio 让应用泄露敏感的用户信息（CVE-2026-65339），Apple 没有标注这两项已被实际利用。
- 27.x 与 26.x 线没有已被利用的项目，27.2 补 163 个 CVE、26.7.2 补 134 个，Apple 没有标注任何一项已被实际利用。
- WebKit 是最需要留意的一组，27.2 有 30 个 WebKit 相关的 CVE，其中 8 个处理恶意网页内容可能导致任意代码执行，26.7.2 有 24 个、其中 7 个。27.2 另有一个 WebKit Process Model 的问题，远程攻击者可能逃出网页内容的沙箱（CVE-2026-113897）。两条线都修复了一个网站可以使用锁定模式应该拦下的媒体格式（CVE-2026-113952），开了锁定模式的人更新之后才能拦下。
- App Store 有一个两条线都有的问题，远程攻击者可能逃出网页内容的沙箱（CVE-2026-112690）。Kernel 在 27.2 有 15 个、26.7.2 有 14 个，多数是应用造成系统异常终止或内核内存损坏，这一轮没有以内核权限执行代码的项目。
- 追踪类的修补两条线相同，MobileGestalt 与 Power Management 各有一个应用可以对用户做指纹识别，Maps 有一个应用可以查出你装了哪些其他应用。绕过隐私偏好的项目 27.2 有 4 个、26.7.2 有 3 个，落在 Accounts、Kernel、Photos Storage 与 Spotlight，Spotlight 那一个只在 27.2。
- 需要靠近设备的攻击也有几项，Wi-Fi 一个在无线电范围内就能损坏进程内存（CVE-2026-113909），AccessorySetupKit 一个让恶意应用未经同意使用蓝牙，Accounts 一个让取得信任配对设备的攻击者读写任意文件（CVE-2026-112612）。27.2 另有 Thread（智能家居设备用的网络协议）一个邻近的攻击者可以制造恶意流量、加入 Thread 网络的问题。
- 两份清单仍然不是包含关系，26.7.2 有 15 个没有出现在 27.2 的清单里，其中 13 个 Apple 在同一天补进 9 月的 27 公告，代表 27 推出时就已经修好。
- 上面的数字是初版的。Apple 在 11 月 20 日修订这两份公告，27.2 从 163 个增加到 172 个、26.7.2 从 134 个增加到 138 个。两条线都补进了 Storage 一个 app 可以取得 root 权限的问题（CVE-2026-112487），以及 AVEVideoEncoder 一个用户可以造成任意代码执行的问题（CVE-2026-114025）。修订后 26.7.2 没有出现在 27.2 清单里的变成 16 个，其中 13 个在 27 的公告里。修订后的公告仍然没有标注任何一项已被实际利用，已经装了 27.2 或 26.7.2 以后版本的人不需要再做什么。
- Apple 在 12 月 14 日再修订一次，27.2 增加到 206 个、26.7.2 增加到 155 个。补进的项目以 ImageIO 最多，处理恶意图片可能损坏或泄露进程内存，27.2 补了 8 个、26.7.2 补了 3 个。27.2 另补进 Kernel 两个应用可能损坏或写入内核内存的问题（CVE-2026-112549、CVE-2026-112694）。这次修订同样没有标注任何一项已被实际利用，已经装了 27.2 或 26.7.2 以后版本的人不需要再做什么。
- 10 月 23 日另有只给 iPhone Duo 的 27.1，Apple 注明那一版没有公布任何 CVE 项目。

## Windows 2026 年 10 月

> 2026-10-13 · [MSRC](https://msrc.microsoft.com/update-guide){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>截至 10 月 21 日有 2575 个 CVE（Windows 本体 1171 个），206 个被评为 Critical，一个标为已被实际利用，打得到桌面版。CISA 在发布当天就把它收入 KEV。
- CVE-2026-96951：Windows Shell 的安全功能绕过，可以绕过网络标记（Mark of the Web）。从网上下载或从邮件、即时消息收到的文件，Windows 会加上这个标记，打开时弹出警告或改用受保护的视图。攻击者通过邮件或即时消息发送特制的文件，用户点开链接或附件就会触发，那一层警告不会出现。微软在数据里标的是已检测到利用行为，CVSS 8.8。
- 影响范围从 Windows 10 的 1607、1809、21H2、22H2 到 Windows 11 的 23H2、24H2、25H2、26H1、26H2，以及 Windows Server 2012 R2 以后。它拿掉的是打开文件前的那一层警告，9 月那两个则是取得权限之后的提权。收到不明来源的文件就点开，是这类攻击最常见的起点。
- Windows 本体的 1171 个比 9 月的 729 个又多了一截，几乎都在 10 月 13 日发布当天就登记，之后只多了 3 个。最多的四个组件是 DNS Server 52 个、Windows Kernel 46 个、Windows Installer 38 个与 Win32k 36 个。Windows 本体的 Critical 有 42 个，DHCP Server 的 5 个远程执行代码与 VBS Enclave 的 5 个提权最集中。
- 另外两个是公开披露、还没有被利用的。.NET Framework 的 CVE-2026-108398 可以绕过 Windows Defender 应用程序控制（WDAC），需要已经登录的本地攻击者。CVE-2026-92707 是 .NET 的 SignalR 用的 MessagePack 包拒绝服务，跟一般桌面用户关系不大。
- 总数 2575 个里，Azure Linux 占 868 个、Edge 占 255 个。发布当天的总数是 1758 个，之后增加的几乎都落在这两条产品线。
- 10 月 29 日再查一次，总数增加到 3327 个、Critical 231 个。10 月 21 日之后补进的 742 个里，Edge 占 451 个、Azure Linux 占 284 个，其余 7 个分散在其他产品，Windows 本体没有增加。已被利用的仍只有 CVE-2026-96951。
- 11 月 11 日以微软 11 月 7 日修订的数据再数一次，总数 3491 个、Critical 238 个。新增的 7 个 Critical 都在 10 月 31 日登记，Azure Linux 3 个、Edge 4 个。Windows 本体没有新增项目，只有 14 个项目更新了致谢名单，已被利用的仍只有 CVE-2026-96951。

## Chrome 2026 年 9 月

> 2026-09-29 · [Chrome Releases](https://chromereleases.googleblog.com/2026/09/){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>两个已被利用的漏洞都在 V8（Chrome 执行 JavaScript 的引擎），Google 在公告里标注已有利用程序在外流传，CISA 也在次日收入 KEV。更新到 153.0.8010.36 以上两个都覆盖，目前最新的是 9 月 29 日的 154.0.8037.92。
- CVE-2026-85046：V8 的类型混淆（type confusion），Google 评为 High，9 月 3 日的 152.0.7977.82 修复。
- CVE-2026-87491：V8 的越界写入（out of bounds write），Google 评为 Medium，9 月 8 日的 153.0.8010.36 修复。
- Edge、Brave 这类基于 Chromium 的浏览器用的也是 V8，要等各自的更新。Tor Browser 基于 Firefox，没有 V8，不受这两个影响。
- 9 月 29 日的 154.0.8037.92 修复了 32 个安全问题，Critical 1 个，是 ANGLE（把网页的图形指令转成各平台绘图接口的转译层）的缓冲区溢出（CVE-2026-102331）。Google 没有标注这一版有已被利用的漏洞。
- 这个月七次稳定版更新共修复了 466 个安全问题，Critical 24 个。9 月 8 日的 153 与 22 日的 154 两个大版本就占了 338 个。

## iOS 26.7.1、iPadOS 26.7.1（同日另有 27.0.1）

> 2026-09-28 · [26.7.1 公告](https://support.apple.com/en-us/149226){target="_blank"} · [安全更新发布页](https://support.apple.com/en-us/100100){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>只修复一个漏洞，CoreGraphics 的越界写入（CVE-2026-86950），处理恶意制作的文件可能导致任意代码执行。Apple 的公告写明，他们收到报告，这个问题可能已被用于针对特定人士、极为精密的攻击，对象是 iOS 27 之前的版本。CISA 在 9 月 29 日把它收入 KEV。
- CoreGraphics 是系统绘制图形与处理 PDF 的组件，许多应用打开图片与文档时都会经过它。触发条件是处理一个恶意制作的文件，Apple 没有说明文件如何送到设备上。
- 还在 26.x 的人今天就更新到 26.7.1。iPad Pro 12.9 英寸三代、11 英寸一代、Air 3、iPad 8 与 mini 5 升不上 27，只能装这一版。
- 已经在 27 的人照常更新到 27.0.1。Apple 在发布页注明 27.0.1 没有公布任何 CVE 条目，9 月 14 日的 27 公告里也没有这个 CVE，26.7.1 公告对 27 的说法只有攻击发生在 27 之前的版本。
- Apple 描述的对象是特定人士。长期可能被锁定的人更新之外，也开启锁定模式（见本页开头的「iPhone 与 iPad」），公告没有说明锁定模式能否挡下这个漏洞。
- 18.x 线这一轮没有更新。公告写的范围是 iOS 27 之前的版本，字面上涵盖 18.x，Apple 却没有为那条线发布修补，也没有说明它是否受影响。还在 18.x 的机型最新仍是 8 月 17 日的 18.7.10。10 月 26 日的 18.7.11 补上了这个修补（见 iOS 27.2 那一条）。
- 同日另有 macOS Tahoe 26.7.1 与 Sequoia 15.8.1 修复同一个漏洞，见下一条。

## macOS Tahoe 26.7.1、Sequoia 15.8.1（同日另有 Golden Gate 27.0.1）

> 2026-09-28 · [Tahoe 26.7.1 公告](https://support.apple.com/en-us/149228){target="_blank"} · [Sequoia 15.8.1 公告](https://support.apple.com/en-us/149229){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>两条旧线各修复一个漏洞，都是 CoreGraphics 的越界写入（CVE-2026-86950），处理恶意制作的文件可能导致任意代码执行。CISA 在 9 月 29 日把它收入 KEV，收录范围写明包含 macOS。
- 两份 macOS 公告附的利用说明跟 iOS 那份相同，写的是 iOS 27 之前的版本可能已被用于针对特定人士、极为精密的攻击。Mac 上有没有出现攻击，公告没有交代。同一个组件、同一个 CVE，又进了 CISA 的目录，依本页判准列为立刻。
- 还在 Tahoe 或 Sequoia 的人今天就更新。Golden Gate 27.0.1 同日发布，Apple 注明那一版没有公布任何 CVE 条目，9 月 14 日的 Golden Gate 27 公告里也没有这个 CVE。
- Sonoma 14.x 这一轮同样没有对应版本，系统本身最后一次修补仍是 8 月 6 日的 14.8.9（见本页开头的「Mac」）。
- iPhone 与 iPad 的对应版本见上一条。

## Windows 2026 年 9 月

> 2026-09-08 · [MSRC](https://msrc.microsoft.com/update-guide){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>截至 9 月 23 日有 2001 个 CVE（Windows 本体 729 个），159 个被评为 Critical，两个标为已被实际利用，两个都打得到桌面版。
- 9 月 11 日初次整理时是 1206 个、Critical 119 个，9 月 17 日是 1713 个、137 个。十二天内微软补进 795 个，Windows 本体只多了 3 个，17 日之后就没有再变，增加的几乎都落在其他产品线（Azure Linux 现在占 718 个）。已被利用的仍是下面两个，影响范围与 CVSS 分数也没有变。
- CVE-2026-81963：Windows Update Stack 提权，影响 Windows 11 的 23H2、24H2、25H2、26H1 与 Windows Server 2025。微软在数据里标的是已检测到利用行为。
- CVE-2026-85880：Windows ALPC（高级本地过程调用，系统组件之间互相调用的机制）提权，影响 Windows 10 的 1607、1809、21H2、22H2 与 Windows Server 2012 以后。
- 两个合起来，从 Windows 10 1607 到 Windows 11 26H1 的桌面版都在范围内。两个都是提权，CVSS 都是 7.8，都需要先在机器上取得执行机会，配合浏览器或文档的漏洞就构成完整的接管。
- Windows 本体的 729 个是这半年最高的一次，同样以 9 月 23 日的数据重数，8 月是 253 个、7 月是 439 个。数量集中在少数组件上：Windows Biometric Service 64 个、DHCP Server 36 个、NTFS 29 个、Win32k 23 个。
- 对用 Tor Browser 的人来说，这个月两个被利用的都是提权，操作系统被取得权限之后，上面运行的匿名工具保护不了你。
- 9 月 25 日 CISA 另外把 8 月修复的 CVE-2026-65660 收入 KEV。这是 SharePoint 的代码注入，影响 SharePoint Enterprise Server 2016、2019 与 Subscription Edition，CVSS 8.8，只打得到服务器，桌面用户不受影响。微软在 8 月那份数据的修订记录里补了一句「As of 9/25/2026, Microsoft had reliable evidence of observed attacks」，已被利用的字段却仍是 No，只看那个字段的话会漏掉。管理 SharePoint 的人要确认 8 月的更新已经装上。
- 10 月 28 日微软又修订一次，总数增加到 2988 个、Critical 183 个。9 月 23 日之后补进的 977 个里，Azure Linux 占 640 个、Edge 占 145 个，另有 192 个没有列出受影响的产品，Windows 本体没有增加。标为已被实际利用的仍是本则开头那两个。

## Android 2026 年 9 月

> 补丁级别 2026-09-05 · [Google 公告](https://source.android.com/docs/security/bulletin/2026/2026-09-01){target="_blank"} · [Pixel 更新公告](https://source.android.com/docs/security/bulletin/pixel/2026/2026-09-01){target="_blank"} · [GrapheneOS 发布页](https://grapheneos.org/releases){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>Android 安全公告本身没有提到任何项目正在被实际利用。9 月 15 日另外发布的 Pixel 更新公告写明 CVE-2026-58704 有迹象可能正遭到有限的、针对性的利用，CISA 次日将其收入已知遭利用漏洞目录（KEV）。
- CVE-2026-58704 位于 Pixel 的移动基带（Modem），是权限检查的逻辑错误，可以用来提权，Google 评为 High。攻击者需要在物理上靠近目标，但不需要用户做任何操作。Pixel 更新到 2026-09-05 补丁级别才覆盖，还停在 2026-09-01 的 Pixel 要尽快更新。Pixel 更新公告只覆盖 Google 自己的手机，其他品牌的情况要看各自的公告。
- 公告在 9 月 8 日发布，漏洞明细回来了，所以这一则的数字直接来自 Google 的公告。
- 180 个 CVE，32 个评为 Critical、148 个 High。分成 2026-09-01 与 2026-09-05 两个补丁级别，设备显示 2026-09-05 或更新才代表两批都涵盖。
- 最严重的一组在 System 组件，8 个 Critical 的远程代码执行，不需要额外的执行权限，也不需要用户做任何动作。影响范围从 Android 14 到 17（CVE-2026-28604、CVE-2026-28618、CVE-2026-28639、CVE-2026-28662、CVE-2026-49882、CVE-2026-49884、CVE-2026-49919、CVE-2026-49921）。
- System 另外有 12 个 Critical 提权与 3 个 Critical 拒绝服务，Framework 有 3 个 Critical。内核那一组的 4 个 Critical 提权里有 3 个落在受保护的 KVM（Protected KVM）上。
- 芯片厂那一侧集中在 Imagination Technologies 25 个与 MediaTek 21 个，都评为 High。
- GrapheneOS 这一侧，到 9 月 10 日那版为止提前修好的 CVE 已经涵盖 Google 排定在 2026 年 10 月到 2027 年 3 月公告的内容。显示的补丁级别在 10 月 2 日那版提高到 2026-09-05。

## Windows 2026 年 8 月

> 2026-08-11 · [MSRC](https://msrc.microsoft.com/update-guide){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>1506 个 CVE（Windows 本体 248 个），134 个被评为 Critical，一个标为已被实际利用。
- CVE-2026-68820：WinSock 的辅助功能驱动程序（Ancillary Function Driver）提权。影响 Windows 10 1607 以后的桌面版与 Windows Server 2012 以后，范围一路涵盖到现行版本，还在用旧机的人不要以为与自己无关。
- 提权类漏洞的典型用法是接在别的漏洞后面，先从浏览器或文档取得执行机会，再用它取得系统权限。单独看它需要本机执行条件，串起来就是完整的接管。
- 8 月 18 日 CISA 另外把 4 月修复的 CVE-2026-33824 收入 KEV，代表它已被实际利用。这是 Windows IKE 服务扩展组件（处理 IPsec 密钥交换的系统服务）的重复释放漏洞，未经身份验证的攻击者可以通过网络远程执行代码，CVSS 9.8，影响 Windows 10 1607 到 Windows 11 26H1 的桌面版与 Windows Server 2016 以后。4 月之后装过任何一次每月更新的电脑都已覆盖，还停在 3 月以前的要立刻更新。
- 这个月修复的 SharePoint 漏洞 CVE-2026-65660 在 9 月 25 日被收入 KEV，写在 Windows 2026 年 9 月那一条。

## macOS Tahoe 26.6.1、Sequoia 15.7.9、Sonoma 14.8.9

> 2026-08-06 · [26.6.1 公告](https://support.apple.com/en-us/148170){target="_blank"} · [15.7.9 公告](https://support.apple.com/en-us/148171){target="_blank"} · [14.8.9 公告](https://support.apple.com/en-us/148172){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>三条线同时发，各自只修一个问题。单一修补动用三条线，代表 Apple 认为不能等到下次排程。Apple 没有标注任何一项已被实际利用。
- CVE-2026-65400：同一网络上的攻击者可以在没有有效凭证的情况下通过屏幕共享（Screen Sharing）的验证。成因是验证流程的状态管理问题。
- CISA 在 8 月 18 日把 CVE-2026-65400 收入 KEV，代表它已被实际利用，按本页判断标准列为立刻。
- 有开启屏幕共享的人优先处理。系统设置里的「通用」、「共享」可以确认自己有没有开，平常用不到就关掉，那是最直接的处理方式。

## Android 2026 年 6 月

> 补丁级别 2026-06-01 与 2026-06-05 · [Google 公告](https://source.android.com/docs/security/bulletin/2026/2026-06-01){target="_blank"} · [GrapheneOS 发布页](https://grapheneos.org/releases){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>CVE-2025-48595 被标为可能正在被有限、针对性地利用。它在 Framework 组件，类型是提权（让程序取得比原本更高的系统权限），严重度 High，影响 Android 14、15、16 与 16-qpr2。Google 用「有限、针对性」这个说法时，背后通常是商业间谍软件对特定对象发动的攻击，记者与人权工作者是常见的目标。工作性质属于这一类的人，确认自己的设备补丁级别已经到 2026-06-05 或更新，没到就先别用它处理敏感联络。
- 这是最后一个公开明细完整的月份，Google 公告列出 119 个 CVE。
- 组件分布的前五大类：System 37 个、Framework 30 个、Qualcomm 闭源组件 19 个、Unisoc 16 个、MediaTek 11 个。其余散在 Kernel、Imagination 与 Qualcomm 非闭源组件。
- 类型分布：提权 40 个、拒绝服务 21 个、信息泄露 6 个、远程执行代码 1 个。提权占最多是 Android 的常态，攻击链通常先取得执行机会，再靠提权升到系统权限。
- 6 月 18 日的 2026-06-05 级别随 Android 17 一起发布。

## Windows 2026 年 4 月

> 2026-04-14 · [MSRC](https://msrc.microsoft.com/update-guide){target="_blank"}

- <span class="urg-tag urg-tag--now">立刻</span>682 个 CVE（Windows 本体 139 个），32 个被评为 Critical，两个标为已被实际利用。
- CVE-2026-32202：Windows Shell 的伪冒漏洞，影响 Windows 10 1607 以后的桌面版与 Windows Server 2012 以后。Shell 是文件资源管理器与快捷方式处理的那一层，伪冒类问题让恶意文件在界面上看起来像正常的东西。
- 另一个是 SharePoint Server 的伪冒漏洞，只影响服务器。
- 同月修复的 CVE-2026-33824（Windows IKE 服务扩展组件的远程代码执行）当时没有标为已被利用，8 月 18 日被 CISA 收入 KEV，细节见 Windows 2026 年 8 月那一条。
- 另外，4 月 13 日 CISA 把 2025 年 11 月就修复的 CVE-2025-60710 收入 KEV，并标注已知被用于勒索软件攻击。这是 Windows 任务宿主进程（Host Process for Windows Tasks）的链接跟随漏洞，已经能在电脑上执行程序的攻击者可以借此提权，影响 Windows 11 24H2、25H2 与 Windows Server 2025，微软当时评为 Important。2025 年 11 月之后装过任何一次每月更新的电脑都已覆盖。

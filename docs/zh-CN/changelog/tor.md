---
title: Tor 更新日志
description: Tor Browser 稳定版与 Alpha 测试通道各版本的中文重点整理，从上游 release notes 摘译，写明每一版带进的 Firefox 安全修补与内置 tor 的变更。
icon: simple/torbrowser
digest:
  name: Tor Browser
  devices: [windows, mac, linux, android]
---

# :simple-torbrowser: Tor 更新日志

[Tor Browser](../tools/what-is-tor.md) 的版本发布整理，从上游 release notes 条列摘译。新版本永远在最上面。本页同时收录稳定版与 Alpha 测试通道，Alpha 条目会在标题标注。

## 两个发布通道

- <span class="chan-tag chan-tag--stable">稳定版</span>一般用户用这个，版本号形如 16.0、15.0.26。
- <span class="chan-tag chan-tag--alpha">Alpha</span>仅供测试，可能含影响可用性、安全与隐私的错误，版本号带 a（例如 16.0a10）。需要强匿名保护的人不要用。

Alpha 从 16.0a6（2026 年 5 月）起改以 Firefox beta 为基底，逐版小步 rebase。追的那条 beta 线在 7 月成为新的 Firefox ESR 153，所以 16.0a9 之后的版号标示又回到 esr，那是同一条线的延续，不是换回旧基底。稳定版几乎每次发布都带 Firefox 或 tor daemon 的安全修补，看到新版就更新即可。12 月起的 17.0 系列 Alpha 改以 Firefox 开发中的版本为基底，17.0a1 是 156.0a1，17.0a2 换到 158.0a1。Firefox 从 2026 年 9 月起改为两周发布一次，Tor Browser 跟着改，稳定版的更新会比过去更密。

## Tor Browser 17.0a2（Alpha 测试通道）

> 2026-12-16 · [上游公告](https://blog.torproject.org/new-alpha-release-tor-browser-170a2/){target="_blank"}

- <span class="chan-tag chan-tag--alpha">Alpha</span>Alpha 通道仅供测试，一般用户请继续使用稳定版（16.x）。
- Firefox 基底换到 158.0a1，Android 版的 GeckoView 同步（公告开头的提醒沿用上一版的文字写成 156.0a1，变更清单与正文写的是 158.0a1）。公告同样提醒，这个基底不是 Firefox 最新的版本，含有上游已经修复的安全问题。
- Android 版第一次有电路显示，而且已经能画出多路径（conflux）电路（tor-browser#44637），设计还没定案。为了控制安装包的大小，Android 版没有内置 GeoIP 数据库，暂时显示不出中继所在的地区，Tor Project 正在规划连上 Tor 网络之后再通过 Tor 下载。
- 安装包大小也影响了功能取舍。换到 158.0a1 之后 Android 版大了 2 MB 以上，超过 Google Play 的 100 MB 上限（tor-browser-build#41968），Tor Project 在构建时直接关掉 WebGPU（tor-browser#45581），光这一项就让主程序库小了 3.4 MB。WebGPU 容易被用来做浏览器指纹，16.0 稳定版已经停用，公告写明之后也不太可能开启。Android 版的构建另外关掉了中继功能（tor-browser-build#41970）。
- 内置的 tor 升到 0.4.9.18，OpenSSL 升至 3.5.10，NoScript 升至 13.6.40.90201984，Go 工具链升到 1.27.5。发布文件的签名子密钥维持 `022DA248432D2A0E0F54E65E316C1FACD62D07D9`，已用 17.0a2 的 `sha256sums-signed-build.txt.asc` 核对。

## Tor Browser 16.0.4

> 2026-12-08 · [上游公告](https://blog.torproject.org/new-release-tor-browser-1604/){target="_blank"}

- <span class="chan-tag chan-tag--stable">稳定版</span>主要带进 Firefox 的安全修补，桌面版与 Android 版都更新到这一版。基础换到 153.9.0esr（tor-browser#45542），Android 版的 GeckoView 同步，另外从 Firefox 162 backport 安全修补（tor-browser#45549）。Mozilla 12 月 8 日的 ESR 153.9 公告列了 103 个 CVE，High 68 个、Moderate 24 个、Low 11 个。Mozilla 没有标注任何一项已被实际利用，Tor Project 的公告也没有提到。
- 内置的 tor 升到 12 月 2 日的 0.4.9.18，带两个 TROVE 编号，都在构建与加密设置这一层。TROVE-2026-074 是 tor 搭配 OpenSSL 4.x 时，指定的密钥交换组会整组被舍弃、改用 OpenSSL 的默认列表，这个问题只发生在 OpenSSL 4.x，Tor Browser 内置的是 OpenSSL 3.5。TROVE-2026-076 是用旧版 autoconf 生成的构建脚本可能误判，编译时没有套用 `-fPIE` 这类加固选项，Linux 版的构建环境跟着改用 autoconf 2.70（tor-browser-build#41951）。
- 同一版 tor 对客户端另有一项 onion 地址的修正。v3 地址里标示的版本现在一定要是 3，否则有人可以发出同一个地址的多个变体，日后用来分辨是哪一位用户访问（bug 41497）。
- OpenSSL 升至 3.5.10，NoScript 升至 13.6.40.1984，Android 版的 Zstandard 升到 1.6.0。发布文件的签名子密钥维持 `022DA248432D2A0E0F54E65E316C1FACD62D07D9`，已用 16.0.4 的 `sha256sums-signed-build.txt.asc` 核对。

## Tor Browser 17.0a1（Alpha 测试通道）

> 2026-12-02 · [上游公告](https://blog.torproject.org/new-alpha-release-tor-browser-170a1/){target="_blank"}

- <span class="chan-tag chan-tag--alpha">Alpha</span>Alpha 通道仅供测试，一般用户请继续使用稳定版（16.x）。17.0 系列的第一个 Alpha，距离上一个 Alpha 16.0a14 隔了一个半月。
- Firefox 基底换到 156.0a1，Android 版的 GeckoView 同步。公告写明 156.0a1 不是 Firefox 最新的版本，含有上游已经修复的已知错误，其中也有安全问题。Tor Project 选择先发布这个过渡版本，及早找出功能退化，同时让新的开发进度可以开始测试。
- 桌面版有三项跟隐私相关的调整。16.0 新增的「窗口标题一律显示 Tor Browser」在这个 Alpha 改成默认开启（tor-browser#45213），tor 控制端口的 cookie 验证不再默认开启（tor-browser-build#40999），网页提供 onion 版本时，地址栏的提示不必等整页加载完才出现（tor-browser#40100）。
- 内置的网桥列表改从 Tor Project 的网桥分发系统 rdsys 获取（tor-browser-build#41895）。Android 版关掉 Firefox 内置的 IP 保护功能（tor-browser#45365），并启用新的整合式网站信息面板（tor-browser#45181）。
- 内置的 tor 是 0.4.9.17，NoScript 升至 13.6.38.91001984，zlib 升到 1.4，Go 工具链升到 1.27.4。发布文件的签名子密钥维持 `022DA248432D2A0E0F54E65E316C1FACD62D07D9`，已用 17.0a1 的 `sha256sums-signed-build.txt.asc` 核对。

## Tor Browser 16.0.3

> 2026-11-24 · [上游公告](https://blog.torproject.org/new-release-tor-browser-1603/){target="_blank"}

- <span class="chan-tag chan-tag--stable">稳定版</span>主要带进 Firefox 的安全修补，桌面版与 Android 版都更新到这一版。基础换到 153.8.0esr（tor-browser#45494），Android 版的 GeckoView 同步，另外从 Firefox 161 backport 安全修补（tor-browser#45499）。Mozilla 11 月 24 日的 ESR 153.8 公告列了 85 个 CVE，High 54 个、Moderate 19 个、Low 12 个。Mozilla 没有标注任何一项已被实际利用，Tor Project 的公告也没有提到。
- 公告的变更清单另列了四项 Tor Browser 自己的修补，公告没有说明影响范围。两项标了 (H1)，都跟网页的后台线程（worker）有关。一项是 SharedWorker 加载时的重定向没有被追踪（tor-browser#45429），另一项是从 `blob:` 上层页面创建的嵌套 worker 有传递上的问题（tor-browser#45432）。另外两项是防范 xray 包装层以外的执行环境篡改（tor-browser#45472），以及 worker 在静态导入之前就要套用修补（tor-browser#45428）。
- Windows 版另修一项，特定写法的 Windows 路径可以绕过防止网页借事件探测本机文件的保护（tor-browser#45473）。
- 内置的 tor 升到 11 月 13 日的 0.4.9.17，那是主要影响中继的紧急发布，客户端这一侧有 RESOLVED 信元与流隔离两项修正。NoScript 升至 13.6.39.1984，构建环境的 apt 套用安全更新（tor-browser-build#41910），Go 升到 1.26.11。
- 用 Android 版的人会从 16.0.2 升上来，桌面版从 16.0.1 升上来，两边在这一版重新同步。签名子密钥维持 `022DA248432D2A0E0F54E65E316C1FACD62D07D9`，已用 16.0.3 的 `sha256sums-signed-build.txt.asc` 核对。截至 11 月 25 日，Alpha 通道仍停在 10 月 15 日的 16.0a14。

## Tor Browser 16.0.1

> 2026-11-10 · [上游公告](https://blog.torproject.org/new-release-tor-browser-1601/){target="_blank"}

- <span class="chan-tag chan-tag--stable">稳定版</span>16.0 之后的第一个维护版，主要带进 Firefox 的安全修补。桌面版的基础换到 153.7.0esr（tor-browser#45439），Android 版的 GeckoView 同步，另外从 Firefox 160 backport 安全修补（tor-browser#45442）。Mozilla 11 月 10 日的 ESR 153.7 公告列了 81 个 CVE，High 51 个、Moderate 21 个、Low 9 个。Mozilla 没有标注任何一项已被实际利用，Tor Project 的公告也没有提到。
- Mozilla 在 11 月 24 日把其中一项（WebRender 的 use-after-free，CVE-2026-124906）从 High 调降为 Moderate，修订后是 High 50 个、Moderate 22 个，总数不变。
- 内置的 tor 升到 11 月 4 日的 0.4.9.16。那是只影响目录权威的紧急发布，处理 0.4.9.15 新规定的协议版本让旧版客户端直接退出运行的问题。浏览器这一侧多的是重新生成的备用目录列表。
- NoScript 升至 13.6.38.1984，zlib 升到 1.4。Android 的签名流程改用新版的 apksigner（tor-browser-build#41814、tor-browser-build#41912），没有界面与行为上的变更。
- 内置的 lyrebird 也升到 0.10.0（tor-browser-build#41911），Snowflake 客户端跟着换到 2.15.3，公告与变更清单都没有列出这项升级。
- 发布文件的签名子密钥维持 `022DA248432D2A0E0F54E65E316C1FACD62D07D9`，已用 16.0.1 的 `sha256sums-signed-build.txt.asc` 核对。16.0 公告预告的新电路显示要先在 Alpha 推出，截至 11 月 14 日 Alpha 通道仍停在 10 月 15 日的 16.0a14。
- Android 版在同一天另发 [16.0.2](https://blog.torproject.org/new-release-tor-browser-1602/){target="_blank"}，只有 Android。16.0.1 的 Android 版内置的 tor 在构建时链接到动态的 zlib 库，运行时会异常退出（tor-browser-build#41919），16.0.2 只修这一项，没有其他变更。用 Android 版的人要确认版本是 16.0.2，桌面版维持 16.0.1。16.0.2 的签名子密钥同样是上面那一把，已用 `sha256sums-signed-build.txt.asc` 核对。

## Tor Browser 16.0

> 2026-10-29 · [上游公告](https://blog.torproject.org/new-release-tor-browser-160/){target="_blank"}

- <span class="chan-tag chan-tag--stable">稳定版</span>新的大版本，也是第一个以 Firefox ESR 153 为基础的稳定版。桌面版换到 153.6.0esr，Android 版的 GeckoView 同步。ESR 153.6 在 10 月 27 日修复了 145 个问题，内置的 tor 也升到 10 月 28 日的安全发布 0.4.9.15。公告没有提到已被实际利用的问题。
- 换基础版本时 Tor Project 照例做了年度的 ESR 转换审计，检查 Firefox 这一年的变更有没有影响隐私与安全，处理了超过 270 张 Bugzilla 工单。结果之一是停用还没审计的 WebGPU（tor-browser#44763）、隐藏或关闭 AI 相关的设置与功能，并移除或关闭几项可能被用来做浏览器指纹的功能。
- 桌面版的设置页跟着 Firefox 6 月的改版全面重整。原本的「常规」页拆成外观、下载、标签页与浏览、无障碍、语言几页，连接与安全级别两页用新组件重做。启用后可能损害隐私或让浏览器更容易被识别的设置，有的被隐藏，有的加上明确的警告。已有的偏好设置都会保留，找不到的项目可以用设置页顶端的搜索。
- 设置的隐私与安全下面新增一个选项，开启后所有窗口标题一律显示「Tor Browser」。电脑上的其他程序不需要特别权限就能读取窗口标题，也就是你正在看的网页标题。选项目前默认关闭，Tor Project 还没评估完它对读屏软件等辅助工具的影响，欢迎试用并反馈问题。要更完整地防范同一台电脑上的其他程序，公告建议改用 Tails。
- 内置的使用手册（about:manual）换成新版支持网站的内容，桌面版一样可以离线阅读，无法连上 Tor 网络时查问题特别有用。
- 平台支持有几项变动。Linux 新增 64 位 ARM（AArch64）的正式版，例如树莓派或装了 Linux 的 Apple Silicon Mac，原本为此改用 Alpha 的人可以换回稳定版。32 位 x86 的 Linux 跟着 Firefox 停止支持，公告写明这个平台现在每天大约只有 200 次更新检查。Android 也移除了 32 位 x86 的版本（tor-browser-build#41573），Windows 的 32 位版仍有提供。
- Android 版有大片界面换成 Material Design 3，密码管理、导入书签等功能被移除，NoScript 改为一律启用。
- onion 网站相关的调整有两项。使用自签名证书的 onion 网站会显示安全例外的警告与按钮（tor-browser#42065），Location.ancestorOrigins 也不再返回 onion 网站的来源（tor-browser#44801）。
- NoScript 升至 13.6.37.1984，Go 工具链升到 1.26.10。发布文件的签名子密钥维持 `022DA248432D2A0E0F54E65E316C1FACD62D07D9`，已用 16.0 的 `sha256sums-signed-build.txt.asc` 核对。
- 公告预告之后会在 Alpha 推出新的电路显示，可以画出多路径（conflux）电路，Android 版也会第一次有电路显示。

## Tor Browser 15.0.26

> 2026-10-21 · [上游公告](https://blog.torproject.org/new-release-tor-browser-15026/){target="_blank"}

- <span class="chan-tag chan-tag--stable">稳定版</span>这一版只有一项变更，更新内置的 CA 中间证书列表与其他设置数据（tor-browser#45397），拦下 eMudhra 遭到盗用的中间证书。Firefox 158.0.1 修复的是同一个问题（CVE-2026-113470），上游没有提到已被实际利用。
- Firefox ESR 140 没有对应的新版，这一项由 Tor Project 自己带进来。工单把它标为高影响的安全问题，也评估过直接改发 16.0 稳定版。
- 公告提醒，更新后第一次启动时，更新过的证书吊销数据库可能要几分钟才建好。
- 其余组件跟 15.0.25 相同，发布文件的签名子密钥仍是 `022DA248432D2A0E0F54E65E316C1FACD62D07D9`。

## Tor Browser 16.0a14（Alpha 测试通道）

> 2026-10-15 · [上游公告](https://blog.torproject.org/new-alpha-release-tor-browser-160a14/){target="_blank"}

- <span class="chan-tag chan-tag--alpha">Alpha</span>Alpha 通道仅供测试，一般用户请继续使用稳定版（15.x）。
- Firefox 基底 rebase 至 153.5.0esr（tor-browser#45380），并从 Firefox 158 backport 安全修补（tor-browser#45382），Android 版 GeckoView 同步。内置的 tor daemon 升到 0.4.9.14，NoScript 升至 13.6.36.90201984。
- 内置的 lyrebird 升到 0.9.0（tor-browser-build#41896），在 Tor Browser 连接设置里开了代理的人，Snowflake 会改走那个代理。Go 工具链升到 1.26.9。
- 这一版其余的项目都在构建流程，没有界面与行为上的变更。发布文件的签名子密钥维持 `022DA248432D2A0E0F54E65E316C1FACD62D07D9`。

## Tor Browser 15.0.25

> 2026-10-12 · [上游公告](https://blog.torproject.org/new-release-tor-browser-15025/){target="_blank"}

- <span class="chan-tag chan-tag--stable">稳定版</span>内置的 tor daemon 升到 0.4.9.14。那是 10 月 7 日的安全释出，修复了三个 TROVE 编号与一个让中继崩溃的 conflux 错误。上游没有提到已被实际利用。
- 从 Firefox 158 backport 安全修补（tor-browser#45382），Firefox 基底维持 140.17.0esr。Firefox ESR 140 在 9 月 29 日的 140.17 之后就没有新版，Mozilla 10 月 13 日那一轮只发布了 153.5 与 115.43，所以这一版的 Firefox 修补全部靠 Tor Project 自己 backport，要等 16.0 稳定版才会换到 153 的基底。
- 内置的 OpenSSL 升至 3.5.9，Alpha 16.0a13 先带进的那一批修补，稳定版到这一版才跟上。NoScript 升至 13.6.36.1984。
- Windows 的签名问题解决了。构建流程改用新的签名证书（tor-browser-build#41890），实测 15.0.25 的 Windows 安装包由 DigiCert 签发给 The Tor Project 的 EV 证书签名，有效期从 2026 年 9 月 30 日到 2028 年 1 月 1 日。下载页的 Windows 版本也从 15.0.20 跟上到 15.0.25，全新安装不必再经过证书过期的警告。
- 发布文件的 GPG 签名子密钥跟 15.0.24 相同，是 `022DA248432D2A0E0F54E65E316C1FACD62D07D9`。

## Tor Browser 16.0a13（Alpha 测试通道）

> 2026-10-01 · [上游公告](https://blog.torproject.org/new-alpha-release-tor-browser-160a13/){target="_blank"}

- <span class="chan-tag chan-tag--alpha">Alpha</span>Alpha 通道仅供测试，一般用户请继续使用稳定版（15.x）。
- Firefox 基底 rebase 至 153.4.0esr（tor-browser#45359），并从 Firefox 157 backport 安全修补（tor-browser#45366），Android 版 GeckoView 同步。内置的 tor daemon 升到 0.4.9.13，NoScript 升至 13.6.34.90101984。
- 内置的 OpenSSL 升至 3.5.9，覆盖 OpenSSL 9 月 29 日公告里影响 3.5 系列的 13 个问题（公告共 14 个，另一个只影响 4.0），评为 High 的那一项在 DTLS。稳定版 15.0.24 的更新记录里没有这一项。
- 停用跳过 proxy 解析的捷径（tor-browser#45333），Reporting API 维持停用（tor-browser#45080），并停用 Firefox 拦截有害扩展网址的机制（tor-browser#44815）。更新记录没有说明这几项的理由。
- 跟稳定版 15.0.24 同一批的两项：NoScript 解析网站时把 onion 别名算进去（tor-browser#45368），以及内容修补的 CharacterData 与 Range 拦截点（tor-browser#45371）。
- 桌面版连到自签证书的 onion 服务时，错误页隐藏验证器与相关错误（tor-browser#45343）。onion 网站错误页点「Learn more…」会崩溃的问题修掉了（tor-browser#45346），语言偏好的自定义移植到新版设置界面（tor-browser#45360）。
- Android 版在功能稳定之前停用导入书签（tor-browser#45363），分享选取文字只能用一次的问题也修好了（Bug 40627）。
- Alpha 从这一版起实际改用新的 GPG 子密钥签名（tor-browser-build#41847），实测发布文件的签名是 `022DA248432D2A0E0F54E65E316C1FACD62D07D9`，跟稳定版 15.0.24 相同。
- Windows 版的构建流程改用新的签名证书（tor-browser-build#41890）。公告没有说明 Windows 安装包的签名警告是否已经解决。

## Tor Browser 15.0.24

> 2026-09-29 · [上游公告](https://blog.torproject.org/new-release-tor-browser-15024/){target="_blank"}

- <span class="chan-tag chan-tag--stable">稳定版</span>内置的 tor daemon 升到 0.4.9.13。那是 9 月 23 日的安全释出，一次修复了十个 TROVE 编号，其中 TROVE-2026-053 让恶意的 onion 服务或 HSDir 有机会打破第一方隔离。用浏览器上 Tor 的人装这一版就覆盖了。
- Firefox 基底升至 140.17.0esr，并从 Firefox 157 backport 安全修补（tor-browser#45358、tor-browser#45366），Android 版 GeckoView 同步。NoScript 升至 13.6.35.1984。
- NoScript 解析网站时改为把 onion 别名算进去（tor-browser#45368）。onion 别名是 Tor Browser 内置的 `.tor.onion` 好记名称，目前收录的是新闻网站的 SecureDrop 地址（形如 `*.securedrop.tor.onion`），对应到真正的 .onion 地址。另一项为内容修补补上 CharacterData 与 Range 插入的拦截点（tor-browser#45371）。
- 发布文件从这一版起改用新的 GPG 子密钥签名（tor-browser-build#41847），子密钥指纹是 `022DA248432D2A0E0F54E65E316C1FACD62D07D9`。用 gpg 自行验证下载的人，本地旧的 keyring 里没有这把子密钥，可能需要先更新 Tor Browser 开发者的公钥（主密钥 `EF6E286DDA85EA2A4BA7DE684E2C6E8793298290`）。
- Windows 的签名问题维持原状，下载页的 Windows 版本仍停在 15.0.20，靠自动更新把人带到新版。要直接安装新版的人可以从[发布目录](https://dist.torproject.org/torbrowser/15.0.24/){target="_blank"}获取，过程中会看到证书过期的警告。
- 32 位 Linux 的版本过期提示这一版仍列在更新记录里（tor-browser#44996）。那个项目针对的是 15.0 系列的最后一版，哪一版真的收尾要等 16.0 稳定版接手才知道。

## Tor Browser 16.0a12（Alpha 测试通道）

> 2026-09-22 · [上游公告](https://blog.torproject.org/new-alpha-release-tor-browser-160a12/){target="_blank"}

- <span class="chan-tag chan-tag--alpha">Alpha</span>Alpha 通道仅供测试，一般用户请继续用稳定版（15.x）。
- Firefox 基底 rebase 至 153.3.0esr（tor-browser#45304），Android 版 GeckoView 同步，并从 Firefox 156 backport 安全修补（tor-browser#45299），与稳定版 15.0.23 是同一批。
- 内置的 tor daemon 更新到 0.4.9.12，NoScript 升至 13.6.33.90101984。隔天发布的 tor 0.4.9.13 还没有包进来。
- 桌面版连到使用自签证书的 onion 服务时，改成显示安全例外的警告与按钮（tor-browser#42065）。WebXR 明确停用（tor-browser#45278），工具栏的分享按钮也关掉（tor-browser#45133）。
- 构建设置加上 `--disable-proxy-direct-failover`（tor-browser#45336），拿掉代理失效时改走直连的后备路径。
- Android 版移除「密码」相关界面（tor-browser#44548），完全停用搜索建议（tor-browser#45269），并修好 `about:config` 无法打开的问题（tor-browser#45280）。
- 更新记录列了 Alpha 改用新 GPG 子密钥签名的项目（tor-browser-build#41846），不过 16.0a12 的发布文件实际上仍是旧子密钥（`CAAE408AEBE2288E96FC5D5E157432CF78A65729`）签的。新子密钥从稳定版 15.0.24 开始使用。
- Windows 的安装包签名问题还没解决，DigiCert EV 证书仍在换发。全新安装 16.0a11 或 16.0a12 会跳出 bad signature 警告，上游建议先装 16.0a10，再让自动更新带到最新版。

## Tor Browser 15.0.23

> 2026-09-15 · [上游公告](https://blog.torproject.org/new-release-tor-browser-15023/){target="_blank"}

- <span class="chan-tag chan-tag--stable">稳定版</span>两个重点修补都打在安全等级上，调到 Safer 的浏览器仍然执行得了 WebAssembly。靠安全等级挡掉脚本与 WebAssembly 的人优先更新。
- 一个出在 SharedWorker 的身份比对（tor-browser#45296），一个出在缺少 `setHTMLUnsafe` 的拦截点，留下一个永久带有 WebAssembly 能力的子环境（child realm）（tor-browser#45297）。Safer 等级原本会关掉 WebAssembly，这两项让关掉的效果被绕过。
- 上游在那两项前面标了 `(H1)`。同样的标记出现在 15.0.4 修掉的「Safest 模式下经 data URI 执行脚本」，两次都是安全等级本身被绕过。
- Firefox 基底升至 140.16.0esr，并从 Firefox 156 backport 安全修补（tor-browser#45299、tor-browser#45303），Android 版 GeckoView 同步。NoScript 升至 13.6.33.1984。
- Windows 用户另有一个签名问题要知道。签安装包用的 DigiCert EV 证书 9 月 1 日到期，换发还没完成，全新安装 15.0.21 与 15.0.22 会跳出 bad signature 的警告。下载页的 Windows 版本因此暂时停在 15.0.20，靠自动更新把人带到新版，自动更新用的是另一把密钥，不受这件事影响。要直接安装新版的人可以从[发布目录](https://dist.torproject.org/torbrowser/15.0.23/){target="_blank"}取得，过程中会看到证书过期的警告。
- 32 位 Linux 的提示再次改成版本过期消息，跟踪项目标的是 15.0 系列的最后一版（tor-browser#44996）。15.0.21 那则引过同一个项目，后来仍然发了 15.0.22 与 15.0.23，哪一版真的收尾要等 16.0 稳定版接手才算数。

## Tor Browser 15.0.22

> 2026-09-09 · [上游公告](https://blog.torproject.org/new-release-tor-browser-15022/){target="_blank"}

- <span class="chan-tag chan-tag--stable">稳定版</span>整版只有一项变更，把内置的 tor daemon 更新到 0.4.9.12。那是一次带七个 TROVE 编号的安全释出，上游用的字是强烈建议尽快升级，看到更新提示就装。
- 0.4.9.12 修掉的问题有几个从客户端这一侧就构成风险：恶意的目录缓存可以让浏览器误判某些中继不可用，设了 `AutomapHostsOnResolve` 时有 use-after-free，共识差异文件原本没有大小上限而可以被用来耗尽内存。逐条列在上游的 [ChangeLog](https://gitlab.torproject.org/tpo/core/tor/-/blob/tor-0.4.9.12/ChangeLog){target="_blank"}。
- 上一则 15.0.21 引的上游跟踪项目写那是 15.0 系列的最后一版，实际上 15.0.22 仍以 15.0.x 发出，带的就是这个 tor 安全修补。

## Tor Browser 16.0a11（Alpha 测试通道）

> 2026-09-02 · [上游公告](https://blog.torproject.org/new-alpha-release-tor-browser-160a11/){target="_blank"}

- <span class="chan-tag chan-tag--alpha">Alpha</span>Alpha 通道仅供测试，一般用户请继续用稳定版（15.x）。
- Firefox 基底 rebase 至 153.2.0esr（tor-browser#45254），Android 版 GeckoView 同步，并从 Firefox 155 backport 安全修补（tor-browser#45259）。
- Android 版一律启用本地网络访问（Local Network Access，LNA）限制，作为纵深防御（tor-browser#44155）。开启后网页不能直接连向局域网或本机地址，少掉一条探测同一个网络内其他设备的路。
- TorConnect 的重定向改由父进程处理（tor-browser#45264），与稳定版 15.0.21 是同一项修正。
- 构建流程改从 gcc.gnu.org 取得 GCC 源码（tor-browser-build#41860），构建工具链的 Go 升至 1.26.8。

## Tor Browser 15.0.21

> 2026-09-01 · [上游公告](https://blog.torproject.org/new-release-tor-browser-15021/){target="_blank"}

- <span class="chan-tag chan-tag--stable">稳定版</span>以 Firefox 安全修补为主的小版本。
- Firefox 基底 rebase 至 140.15.0esr（tor-browser#45253），Android 版 GeckoView 同步，并从 Firefox 155 backport 安全修补（tor-browser#45259）。
- 修好在非隐私浏览模式启动浏览器时 `about:torconnect` 不显示的问题（tor-browser#45223）。TorConnect 的重定向改由父进程处理（tor-browser#45264）。
- NoScript 升至 13.6.32.1984，OpenSSL 升至 3.5.8，构建工具链的 Go 升至 1.25.14。
- 上游把 32 位 Linux 的提示改成版本过期消息，跟踪项目写明这是 15.0 系列的最后一版（tor-browser#44996）。16.0 稳定版依 16.0a9 公告的规划在 9 月接手，还在 15.x 的人可以准备换过去。

## Tor Browser 16.0a10（Alpha 测试通道）

> 2026-08-27 · [上游公告](https://blog.torproject.org/new-alpha-release-tor-browser-160a10/){target="_blank"}

- <span class="chan-tag chan-tag--alpha">Alpha</span>Alpha 通道仅供测试，一般用户请继续用稳定版（15.x）。
- 新增「使用通用窗口标题」选项，在设置的隐私与安全、高级设置、防范第三方应用程序那一组，开启后所有窗口标题一律显示 Tor Browser Alpha。窗口标题默认跟着网页的 title 变动，操作系统与其他程序不需特殊权限就读得到，可以当成侧录浏览记录的旁路通道。此功能已上游进 Firefox，一般 Firefox 用户可在 `about:config` 把 `privacy.exposeContentTitleInWindow` 与 `privacy.exposeContentTitleInWindow.pbm` 设为 false。官方原本希望 16.0 稳定版就默认开启，顾虑无障碍软件与非标准桌面环境的兼容性，改为先开放测试。
- 桌面版内置手册改版，把更新过的官方说明内容打包进浏览器取代旧版手册，地址栏输入 `about:manual` 可直接打开，界面上的「Learn more」也都指向新版。
- 设置页改用 Mozilla 的新版 `about:preferences` 设计并默认启用，连接、letterboxing、安全等级等自定义项目都已搬到新版面。
- Firefox 基底 rebase 至 153.1.0esr（tor-browser#45205），并从 Firefox 154 backport 安全修补（tor-browser#45219）。
- 停用以语系为基础的字体规则，作为浏览器指纹的纵深防御（tor-browser#44257）。
- NoScript 升至 13.6.31.90301984，OpenSSL 升至 3.5.8。
- tor daemon 崩溃时，`about:torconnect` 会显示错误信息（tor-browser#43570）。网桥连接失败时也会更新网桥设置的显示（tor-browser#43939）。

## Tor Browser 15.0.20

> 2026-08-18 · [上游公告](https://blog.torproject.org/new-release-tor-browser-15020/){target="_blank"}

- <span class="chan-tag chan-tag--stable">稳定版</span>以 Firefox 安全修补为主的小版本。
- Firefox 基底 rebase 至 140.14.0esr（tor-browser#45204），桌面版与 Android 版 GeckoView 同步升至 140.14.0esr。
- 从 Firefox 154 backport 安全修补（tor-browser#45219）。
- libevent 升至 2.1.13（tor-browser-build#41839）。
- 构建工具链的 Go 升至 1.25.13（Windows、Linux、Android）。
- 更新构建流程的 torbrowser.gpg keyring，加入新子密钥并调整主密钥到期日（tor-browser-build#41850）。

## Tor Browser 16.0a9（Alpha 测试通道）

> 2026-07-23 · [上游公告](https://blog.torproject.org/new-alpha-release-tor-browser-160a9/){target="_blank"}

- <span class="chan-tag chan-tag--alpha">Alpha</span>Alpha 通道仅供测试，一般用户请继续用稳定版（15.x）。
- Firefox 基底大幅 rebase 至 153.0esr（前一版为 140.0esr），Android 版 GeckoView 同步升至 153.0esr（tor-browser#45101）。
- 官方宣布 Alpha 通道日后改为持续追踪 Firefox beta 版本、逐步小步 rebase，取代过去一次跳过整年版本的做法，目标让 16.0 稳定版于 9 月提前发布。
- NoScript 升至 13.6.30.90201984，构建工具链的 Go 升至 1.26.5，libevent 升至 2.1.13。
- 追踪用途的依赖仅剩 Mozilla Telemetry（默认停用）。
- 已知问题：部分画面仍残留 Firefox 品牌图示。Android 版网址栏图示目前一律显示「不安全」，需手动点击查验证书。

## Tor Browser 15.0.19

> 2026-07-21 · [上游公告](https://blog.torproject.org/new-release-tor-browser-15019/){target="_blank"}

- <span class="chan-tag chan-tag--stable">稳定版</span>以 Firefox 安全修补为主的小版本，带入来自 Firefox 的重要安全更新。
- Firefox 基底 rebase 至 140.13.0esr（tor-browser#45117），桌面版与 Android 版 GeckoView 同步升至 140.13.0esr。
- 从 Firefox 153 backport 安全修补（tor-browser#45124）。
- NoScript 升至 13.6.31.1984。
- 还原先前 Funding the Commons 相关的实现变更（tor-browser#44748）。

## Tor Browser 15.0.18

> 2026-07-14 · [上游公告](https://blog.torproject.org/new-release-tor-browser-15018/){target="_blank"}

- <span class="chan-tag chan-tag--stable">稳定版</span>以 Firefox 安全修补为主的小版本。
- Firefox 基底维持 140.12.0esr，改以 cherry-pick 带入 firefox/esr140 分支的后续修补（tor-browser#45111），未做 rebase。
- NoScript 升至 13.6.30.1984，构建工具链的 Go 升至 1.25.12（Windows、Linux、Android）。
- 构建流程更新 boklm 的 GPG 子密钥（tor-browser-build#41821）。

## Tor Browser 16.0a8（Alpha 测试通道）

> 2026-07-02 · [上游公告](https://blog.torproject.org/new-alpha-release-tor-browser-160a8/){target="_blank"}

- <span class="chan-tag chan-tag--alpha">Alpha</span>Alpha 通道仅供测试，可能含影响可用性、安全与隐私的错误，一般用户请继续用稳定版（15.x）。
- 重要的 Firefox 安全更新，rebase 至 Firefox 152.0a1（前一个 Alpha 16.0a7 为 151.0a1），Android 版 GeckoView 同步升至 152.0a1。
- tor 客户端升至 0.4.9.11、NoScript 升至 13.6.25.90301984、OpenSSL 升至 3.5.7、构建工具链的 Go 升至 1.26.4。
- 修补跨站 oracle 漏洞，Safer Mode 下拒绝 worklet。16.0 系列停用 XSLT。
- 桌面版停用 IP Protection，并修正 letterboxing 背景显示与 Firefox 152 rebase 后的多项 regression。Android 版在 Tor connection assist 加入常用区域、移除默认浏览器功能，omni.ja 改用 xz 压缩。

## Tor Browser 15.0.17

> 2026-06-28 · [上游公告](https://blog.torproject.org/new-release-tor-browser-15017/){target="_blank"}

- <span class="chan-tag chan-tag--stable">稳定版</span>以 tor 安全更新为主的小版本，未变动 Firefox 基底。
- tor 客户端升至 0.4.9.11，NoScript 升至 13.6.25.1984。
- 构建流程更新 boklm 的 GPG 子密钥与 morgan 的续期密钥（tor-browser-build#41821、#41827）。

## Tor Browser 15.0.16

> 2026-06-17 · [上游公告](https://blog.torproject.org/new-release-tor-browser-15016/){target="_blank"}

- <span class="chan-tag chan-tag--stable">稳定版</span>重要的 Firefox 安全更新。
- rebase 至 Firefox 140.12.0esr（tor-browser#45046），backport 自 Firefox 152 的安全修补（tor-browser#45054），Android 版 GeckoView 同步升至 140.12.0esr。
- NoScript 升至 13.6.24.1984，修正前一版 13.6.19.902 在 DocStartInjection 上的 regression（tor-browser#45044），OpenSSL 升至 3.5.7。
- 签章流程移除对 tor daemon 的依赖（tor-browser-build#41802），构建工具链的 Go 升至 1.25.11。

## Tor Browser 15.0.15

> 2026-06-03 · [上游公告](https://blog.torproject.org/new-release-tor-browser-15015/){target="_blank"}

- <span class="chan-tag chan-tag--stable">稳定版</span>tor daemon 重要安全更新，修正部分审查规避问题。
- tor 客户端升至 0.4.9.9，NoScript 升至 13.6.20.1984。
- Moat 模块支持设置多组 (front, reflector) domain fronting 配对（tor-browser#42436）。
- 修正桌面版 Captcha 无法运行的问题（tor-browser#44997），并通知 Linux i686 用户不再提供更新（tor-browser#44886）。

## Tor Browser 16.0a7（Alpha 测试通道）

> 2026-06-03 · [dist 目录](https://dist.torproject.org/torbrowser/16.0a7/){target="_blank"}

- <span class="chan-tag chan-tag--alpha">Alpha</span>Alpha 通道仅供测试，一般用户请继续用稳定版（15.x）。已在 dist 提供二进制文件，官方博客尚未发布对应公告。改以 Firefox 151.0a1 为基础（前一个 Alpha 16.0a6 为 150.0a1）。

!!! info "更早的 Tor Browser 版本"

    Tor Browser 15.0.14、15.0.13、16.0a6（Alpha 测试通道）、15.0.12、15.0.11 等条目目前仅在 [正体中文版](https://anoni.net/docs/changelog/tor/){target="_blank"} 提供，简体中文版会随社区翻译滚动补上。

    oniux 的介绍搬到了社区首页的[技术文章](https://anoni.net/zh-cn/articles/oniux/){target="_blank"}。更多 Tor 相关翻译也收在[技术文章](https://anoni.net/zh-cn/articles/){target="_blank"}。Cure53 对 Tor VPN 的安全审计摘要见 [VPN 的风险与选择](../tools/vpn-guide.md)。

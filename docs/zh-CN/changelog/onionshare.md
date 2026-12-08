---
title: OnionShare 更新日志
description: OnionShare 各版本更新的中文重点整理，从上游 changelog 与安全公告翻译而成，方便华语读者掌握安全修补与新功能。
icon: material/share-variant
digest:
  name: OnionShare
  devices: [windows, mac, linux]
  basis: 有安全修补就标为尽快
---

# :material-share-variant: OnionShare 更新日志

[OnionShare](../tools/onionshare.md) 的版本发布整理，从上游 changelog 与安全公告条列摘译。新版本永远在最上面。

OnionShare 的发版节奏比 Tor Browser 与 Tails 慢很多，2.6.3 到 2.6.4 之间隔了十五个月。长时间没有新版属于正常状态，重点放在每次发布的安全修补有没有打到自己的用法。

## 紧急程度怎么判断

- <span class="urg-tag urg-tag--soon">尽快</span>该版含安全修补。OnionShare 的服务在运行期间是对外可触及的，修补通常关系到谁读得到你分享的内容。
- <span class="urg-tag urg-tag--routine">一般</span>功能、依赖包与打包更新。

这一页的「尽快」涵盖所有安全修补，不分类别与严重度，筛选比[操作系统与浏览器](os-browsers.md)那一页宽。看到尽快时要自己读一下条目内容判断轻重。

发版节奏慢，目前没有出现过需要当天更新的等级，所以这一页还没有「立刻」。

## OnionShare 2.7.3

> 2026-11-23 · [上游发布页](https://github.com/onionshare/onionshare/releases/tag/v2.7.3){target="_blank"} · [GHSA-c2xx-7wjr-f25x](https://github.com/onionshare/onionshare/security/advisories/GHSA-c2xx-7wjr-f25x){target="_blank"}

- <span class="urg-tag urg-tag--soon">尽快</span>修补一个接收模式的安全问题，影响 2.6.4 到 2.7.2。安全公告 GHSA-c2xx-7wjr-f25x 没有 CVE 编号，严重程度评为中等。公告附了在实际运行的服务上验证过的重现步骤，没有提到已被实际利用。
- 接收模式设成只收文本消息、不收文件时，OnionShare 拒收文件之前会先把整个请求内容读进内存，上传大小上限的默认值又是不限制，取得接收网址的发送者可以让开着接收模式的电脑占用大量内存。发布说明写明单次请求的影响上限是 1 GB。这一版改成不必读完请求内容就直接拒收。公告附的测试里，设了上传大小上限（2.7 新增）的服务会直接返回错误（HTTP 413），不会把整个请求内容读进内存。
- 其余的错误修正包括接收模式收到含非 ASCII 字符的文件名时改用转写保留可读的文件名，以及自动改用其他 Tor 控制端口时陷入循环的问题。另外更新了 Tails 的网址、波斯文、阿尔巴尼亚文、法文与简体中文的翻译，以及依赖包。
- Tails 内置 Debian 打包的 2.6.3，不在这则公告的影响范围。11 月 24 日的 Tails 7.18 另外修好了聊天功能在 Tails 上无法使用的问题（见 [Tails 更新日志](./tails.md)）。

## OnionShare 2.7.2

> 2026-11-07 · [上游发布页](https://github.com/onionshare/onionshare/releases/tag/v2.7.2){target="_blank"} · [GHSA-vc3q-8pwp-9hw6](https://github.com/onionshare/onionshare/security/advisories/GHSA-vc3q-8pwp-9hw6){target="_blank"}

- <span class="urg-tag urg-tag--soon">尽快</span>修补两个安全问题，收在同一则安全公告 GHSA-vc3q-8pwp-9hw6，没有 CVE 编号，严重度评为低。公告写明问题是用自动化代码分析与 AI 审查找到、再人工阅读代码确认，概念验证没有实际执行过，也没有提到已被实际利用。
- 第一个只影响命令行版 `onionshare-cli`，2.6.1 到 2.7.1 都有，桌面版不受影响。分享模式默认会在文件第一次下载完成后自动停止分享，命令行版会打印「Stopped because transfer is complete」，服务器与 onion 服务却没有关闭，持有网址（与私钥）的人仍然可以再下载。依赖自动停止来结束分享的人，以为分享已经结束，实际上还开着。
- 第二个在聊天模式，影响 2.6.2 到 2.7.1。用户名的检查用的是清理过的版本，存储与广播出去的却是原始输入。夹带非 ASCII 的相似字母或双向文本控制字符（用来切换文字左右方向的隐形字符）的名称，因此可以让一个参与者以另一个人的名称出现在聊天室里，2022 年 CVE-2022-21696 的修补原本就是要防这件事。显示时有做转义处理，没有 HTML 注入的问题。公告只排除了桌面版受第一个问题影响，聊天模式的代码在桌面版与命令行版共用的 web 模块里。
- 其余是构建相关的错误修正（打包时从 Tor 压缩包取出 GeoIP 数据、可重现构建的计时器测试）、改用有范围的 PySide6 枚举、新增匈牙利语翻译与依赖包更新。

## OnionShare 2.7.1

> 2026-10-29 · [上游发布页](https://github.com/onionshare/onionshare/releases/tag/v2.7.1){target="_blank"}

- <span class="urg-tag urg-tag--routine">一般</span>错误修正与依赖包更新，这一版本身没有安全修补，也就没有利用与否的问题。还停在 2.6.5 或更早的人请视同「尽快」，升上来会一并带进 2.7 的安全修补（GHSA-2pj7-hh2q-hjrh），直接装 2.7.1 即可。
- 修正 tor 的输出塞满子进程的管道、让程序冻结的问题，Windows 上特别常见。分享单个文件时不再压缩，下载中断之后也可以续传（range request 的问题）。
- 另外修正三个崩溃或错误：报告没有消息的异常时不再因 KeyError 崩溃、`is_authenticated()` 改成正确地作为方法调用、Flatpak 版拖放文件弹出警告后不再崩溃，重新启动也不会被锁文件挡住。

## OnionShare 2.7

> 2026-10-16 · [上游发布页](https://github.com/onionshare/onionshare/releases/tag/v2.7){target="_blank"} · [GHSA-2pj7-hh2q-hjrh](https://github.com/onionshare/onionshare/security/advisories/GHSA-2pj7-hh2q-hjrh){target="_blank"}

- <span class="urg-tag urg-tag--soon">尽快</span>补完 2.6.4 那个符号链接（symlink）修补漏掉的一条路径，影响 2.6.4 与 2.6.5，桌面版与 `onionshare-cli` 都受影响。安全公告只附了概念验证，没有提到已被实际利用。
- GHSA-2pj7-hh2q-hjrh 没有 CVE 编号，严重度评为中等（CVSS 4.8）。2.6.4 的 CVE-2026-54706 挡住了文件夹里的符号链接，分享内容只有单个文件时走的是另一条下载路径，那里没有检查。分享的那个文件本身是指向别处的符号链接时，获得 onion 地址的对方就能读到 OnionShare 进程读得到的任何本地文件。开发者附注，这需要用户分享错文件，或电脑已经遭到入侵才会发生。
- 新增下载模式，可以直接在 OnionShare 里下载别人用 OnionShare 分享的文件，不必另外打开 Tor Browser。
- 连接设置支持 WebTunnel 网桥（各种传输的差别见 [Tor Browser 进阶设定](../tools/tor-browser-advanced.md)）。内置的 meek-azure 按上游改名为 meek。
- 接收模式可以设置上传大小的上限，分成单次上传与整段服务期间两种。开着接收模式等陌生人投递文件时，可以避免磁盘被塞满。
- Linux 与 macOS 上的本地网页服务器改用 UNIX socket，不再开 TCP 端口。发布说明没有交代改动的理由。内置 Tor 与 OnionShare 的缓存从 `~/.config` 搬到 `XDG_CACHE_HOME`。
- 内置的 tor 升到 0.4.9.14，验证 Tor 下载文件用的签名公钥也一并更新。修掉接收模式在自动停止的时间到了、大文件还在上传时抛出异常，以及大文件的压缩进度条数值溢出等问题。
- 支持的平台没有变动，仍是 Windows、macOS、Flatpak 与 Snap。

## OnionShare 2.6.5

> 2026-07-28 · [上游发布页](https://github.com/onionshare/onionshare/releases/tag/v2.6.5){target="_blank"}

- <span class="urg-tag urg-tag--routine">一般</span>依赖包更新，涵盖内置的 tor、Python 包与网页端依赖。这一级是给已经装了 2.6.4 的人看的。安全公告没有提到已被实际利用。
- 没有新功能与行为变更。还停在 2.6.3 或更早的人请视同「尽快」，因为升上来会一并带进 2.6.4 的两个安全修补，直接装 2.6.5 即可。

## OnionShare 2.6.4

> 2026-06-09 · [上游发布页](https://github.com/onionshare/onionshare/releases/tag/v2.6.4){target="_blank"}

- <span class="urg-tag urg-tag--soon">尽快</span>修补两个安全问题，影响 2.6.3 与更早的版本，桌面版与 `onionshare-cli` 都受影响，两者共用同一份 web 模块。安全公告没有提到已被实际利用。
- CVE-2026-54706（[GHSA-22p9-r2f5-22mf](https://github.com/onionshare/onionshare/security/advisories/GHSA-22p9-r2f5-22mf){target="_blank"}）：分享模式与网站模式会跟着文件夹里的符号链接（symlink）走，把链接指向的文件一并提供出去。分享的文件夹里若有他人放进来或来源不明的符号链接，获得 onion 地址的对方就能读到 OnionShare 进程权限范围内的其他本地文件。严重度评为中等，利用前提是对方要先有办法把符号链接放进你分享的文件夹。
- CVE-2026-54707（[GHSA-v833-3823-cmhp](https://github.com/onionshare/onionshare/security/advisories/GHSA-v833-3823-cmhp){target="_blank"}）：接收模式勾选「停用文件上传」之后，限制没有落实到实际写文件那一段。发出特制的 multipart 请求仍会把文件写进磁盘，路由处理只是不把它计入上传记录。设置成纯文本消息端点的服务因此可能被写入非预期的文件。同一版顺手修掉空的 POST 请求会创建空文件夹的问题。
- 依赖包更新，包含内置的 tor 与 flatpak runtime。
- 连接 Tor 的等待期间改为显示不确定进度并提示用户，避免以为程序没有反应。

## OnionShare 2.6.3

> 2025-02-25 · [上游发布页](https://github.com/onionshare/onionshare/releases/tag/v2.6.3){target="_blank"}

- <span class="urg-tag urg-tag--routine">一般</span>CLI 新增 `--log-filenames`，分享模式与网站模式可以看到哪些网址被访问过。这一版没有安全修补。
- 保存下来的持久 onion 标签页，可在 OnionShare 启动并连上 Tor 之后自动开始服务。
- 修好无法获取网桥、无法使用 meek 传输的问题，以及网桥查询没有返回结果时的致命错误。
- 修好 CLI 关闭时线程竞争造成的 segfault，以及分享模式在有人访问过之后自动停止计时器失效的问题。
- 界面新增爱尔兰语、斯洛伐克语与泰米尔语，其他语言的翻译也有增补。
- 文档补齐配置文件各字段的说明，并加入用 systemd unit 维持持久 onion 的示例。
- 打包：snap 支持 Ubuntu 24.04 以上，修正 ARM64 的 flatpak 打包，armhf 因为取不到 PySide6 包暂停支持。

## OnionShare 2.6.2

> 2024-03-21 · [上游发布页](https://github.com/onionshare/onionshare/releases/tag/v2.6.2){target="_blank"} · [上游的安全公告列表](https://github.com/onionshare/onionshare/security/advisories){target="_blank"}

- <span class="urg-tag urg-tag--soon">尽快</span>全部是安全修补，集中在接收模式与聊天模式的输入处理。安全公告没有提到已被实际利用。
- 历史记录项目的路径移除换行字符。
- 接收模式的文本消息长度上限设为 524288 字符。
- 用户名只允许特定 ASCII 字符并移除控制字符，另补上名称验证的异常处理，避免无声加入聊天室。
- 收到 `disconnect` 事件时强制断开该用户的连接。
- 上游在 2026 年 11 月 23 日为这一版的安全修正补发了五则安全公告，来源是 Cure53 的安全审计（报告编号 TTP-03），都没有 CVE 编号。两项评为高，聊天室的参与者可以伪造断线事件、继续用原本的名称收发消息（GHSA-wh24-f3hg-r3h2），以及不出现在用户清单、也不广播加入消息就进入聊天室旁听（GHSA-r78w-rpvr-g57q）。一项评为中等，用户名夹带控制字符冒充他人（GHSA-9mxm-qp84-xgx6）。两项评为低，是接收模式的文本消息不限长度造成的拒绝服务，以及历史记录的换行处理。还在用 2.6.1 以前版本开聊天室的人，参与者名单可能不完整。
